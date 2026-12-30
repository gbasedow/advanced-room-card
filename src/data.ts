import type { AdvancedRoomCardConfig, GroupKey, HassEntity, HomeAssistant } from "./types";

/** States that mean "no usable value". */
export const UNAVAILABLE_STATES = new Set(["unavailable", "unknown"]);

export const isAvailable = (stateObj: HassEntity | undefined): stateObj is HassEntity =>
  !!stateObj && !UNAVAILABLE_STATES.has(stateObj.state);

/**
 * Scene buttons only (SPEC.md "Szenen"): a scene's state is the timestamp of
 * its last activation, so `unknown` is its normal state before the first
 * activation. Only a missing entity or `unavailable` disables the button.
 * Every other element keeps using isAvailable().
 */
export const isSceneAvailable = (stateObj: HassEntity | undefined): stateObj is HassEntity =>
  !!stateObj && stateObj.state !== "unavailable";

/** Entity IDs per card element, after automatic detection and overrides. */
export interface RoomEntities {
  lights: string[];
  temperature: string[];
  humidity: string[];
  power: string[];
  climates: string[];
  windows: string[];
  covers: string[];
  scenes: string[];
  plants: string[];
  extra: string[];
}

export const emptyRoom = (): RoomEntities => ({
  lights: [],
  temperature: [],
  humidity: [],
  power: [],
  climates: [],
  windows: [],
  covers: [],
  scenes: [],
  plants: [],
  extra: [],
});

/** Config key of the manual entity list of every group. */
export const OVERRIDE_KEYS = {
  light: "light_entities",
  temperature: "temperature_entities",
  humidity: "humidity_entities",
  power: "power_entities",
  climate: "climate_entities",
  window: "window_entities",
  cover: "cover_entities",
  scene: "scene_entities",
  plant: "plant_entities",
} as const satisfies Record<GroupKey, keyof AdvancedRoomCardConfig>;

/** Normalised manual list: strings only, trimmed, de-duplicated. */
export function manualList(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  for (const v of value) {
    if (typeof v === "string" && v.trim()) seen.add(v.trim());
  }
  return [...seen];
}

/**
 * Returns all entity IDs that belong to `areaId` according to SPEC.md:
 * - `entity.area_id === area`, or – if the entity has no own area –
 *   the area of its device.
 * - Disabled and hidden entities are skipped.
 * - Entities with an entity category (config/diagnostic) are skipped, so
 *   e.g. the internal chip temperature of a smart plug does not end up in
 *   the room temperature (same behaviour as the built-in area card).
 * - Entities carrying `labelId` are skipped (label filter, all domains).
 *   The label filter only applies to these automatically found entities,
 *   never to manually configured ones.
 */
export function computeAreaEntityIds(
  hass: HomeAssistant,
  areaId: string,
  labelId?: string,
): string[] {
  const result: string[] = [];
  const entities = hass.entities ?? {};
  const devices = hass.devices ?? {};

  for (const entry of Object.values(entities)) {
    if (!entry) continue;
    if (entry.hidden || entry.hidden_by || entry.disabled_by) continue;
    if (entry.entity_category) continue;

    let entityArea = entry.area_id;
    if (!entityArea && entry.device_id) {
      const device = devices[entry.device_id];
      if (!device || device.disabled_by) continue;
      entityArea = device.area_id;
    }
    if (entityArea !== areaId) continue;

    if (labelId && entry.labels?.includes(labelId)) continue;

    result.push(entry.entity_id);
  }
  return result;
}

export const entityName = (hass: HomeAssistant, entityId: string): string => {
  const stateObj = hass.states[entityId];
  const friendly = stateObj?.attributes.friendly_name;
  if (typeof friendly === "string" && friendly.trim()) return friendly;
  const regName = hass.entities?.[entityId]?.name;
  if (regName) return regName;
  return entityId;
};

const sortByName = (hass: HomeAssistant, list: string[]): string[] => {
  const language = hass.locale?.language ?? hass.language;
  return list.sort((a, b) =>
    entityName(hass, a).localeCompare(entityName(hass, b), language, {
      sensitivity: "base",
      numeric: true,
    }),
  );
};

/**
 * Groups the automatically found area entities by domain / device class.
 * Entities without a state object are ignored. Every group is sorted by
 * display name so lists and scene buttons have a stable order.
 */
export function groupAreaEntities(
  hass: HomeAssistant,
  entityIds: string[],
): Pick<RoomEntities, "lights" | "power" | "climates" | "windows" | "covers" | "scenes" | "plants"> {
  const groups = {
    lights: [] as string[],
    power: [] as string[],
    climates: [] as string[],
    windows: [] as string[],
    covers: [] as string[],
    scenes: [] as string[],
    plants: [] as string[],
  };

  for (const entityId of entityIds) {
    const stateObj = hass.states[entityId];
    if (!stateObj) continue;
    const domain = entityId.split(".", 1)[0];
    switch (domain) {
      case "light":
        groups.lights.push(entityId);
        break;
      case "climate":
        groups.climates.push(entityId);
        break;
      case "sensor":
        if (isPowerSensor(stateObj)) groups.power.push(entityId);
        break;
      case "binary_sensor":
        if (isWindowOrDoor(stateObj)) groups.windows.push(entityId);
        break;
      case "cover":
        groups.covers.push(entityId);
        break;
      case "scene":
        groups.scenes.push(entityId);
        break;
      case "plant":
        groups.plants.push(entityId);
        break;
      default:
        break;
    }
  }
  for (const list of Object.values(groups)) sortByName(hass, list);
  return groups;
}

/**
 * Resolves the entities of every card element (SPEC.md "Manuelle
 * Entitäten-Overrides"):
 * - A non-empty `*_entities` list replaces the automatic detection of that
 *   one group completely. It is used in the configured order and filtered
 *   to entities that have a state; the label filter does not apply.
 * - Otherwise the automatically found area entities are used (label filter
 *   already applied in `autoIds`).
 * - Temperature / humidity fall back to the sensor configured in the area
 *   settings. That sensor is kept even without a state, so the element shows
 *   a placeholder value instead of disappearing.
 * - `extra_button_entities` is manual only.
 */
export function resolveRoom(
  hass: HomeAssistant,
  config: AdvancedRoomCardConfig,
  autoIds: string[],
): RoomEntities {
  const auto = groupAreaEntities(hass, autoIds);
  const manual = (group: GroupKey): string[] | undefined => {
    const list = manualList(config[OVERRIDE_KEYS[group]]);
    return list.length ? list.filter((id) => !!hass.states[id]) : undefined;
  };
  const areaSensor = (field: "temperature_entity_id" | "humidity_entity_id"): string[] => {
    const id = hass.areas?.[config.area]?.[field];
    return id ? [id] : [];
  };

  return {
    lights: manual("light") ?? auto.lights,
    temperature: manual("temperature") ?? areaSensor("temperature_entity_id"),
    humidity: manual("humidity") ?? areaSensor("humidity_entity_id"),
    power: manual("power") ?? auto.power,
    climates: manual("climate") ?? auto.climates,
    windows: manual("window") ?? auto.windows,
    covers: manual("cover") ?? auto.covers,
    scenes: manual("scene") ?? auto.scenes,
    plants: manual("plant") ?? auto.plants,
    extra: manualList(config.extra_button_entities).filter((id) => !!hass.states[id]),
  };
}

/**
 * Window / door sensor (SPEC.md "Fenster und Türen"): both types share the
 * `windows` group. The state attribute holds the effective device class,
 * i.e. including an override made via "Show as" in Home Assistant.
 */
const isWindowOrDoor = (stateObj: HassEntity): boolean =>
  stateObj.attributes.device_class === "window" || stateObj.attributes.device_class === "door";

/** Power units and their factor to watt. */
const POWER_UNITS: Record<string, number> = { mW: 0.001, W: 1, kW: 1000, MW: 1_000_000 };

/**
 * Power sensor per SPEC.md: `device_class: power`, or – as a fallback for
 * sensors without device class – unit "W".
 */
export const isPowerSensor = (stateObj: HassEntity): boolean =>
  stateObj.attributes.device_class === "power" || stateObj.attributes.unit_of_measurement === "W";

export interface PowerSummary {
  /** Sum in watt; `undefined` if no sensor has a usable value. */
  watts?: number;
}

/**
 * Sum of all available power sensors in watt. Unavailable / non-numeric
 * sensors are skipped. kW, MW and mW are converted; a sensor without a
 * known unit is taken as watt.
 */
export function sumPower(hass: HomeAssistant, ids: string[]): PowerSummary {
  let sum = 0;
  let count = 0;
  for (const id of ids) {
    const stateObj = hass.states[id];
    if (!isAvailable(stateObj)) continue;
    const num = toNumber(stateObj.state);
    if (num === undefined) continue;
    const unit = stateObj.attributes.unit_of_measurement;
    sum += num * (unit && unit in POWER_UNITS ? POWER_UNITS[unit] : 1);
    count += 1;
  }
  return count ? { watts: sum } : {};
}

/**
 * Thermostat visibility condition (SPEC.md): without `heating_sensor` the
 * tile may be shown; with one, only while its state is exactly "on".
 */
export const heatingSensorAllows = (hass: HomeAssistant, heatingSensor?: string): boolean => {
  const id = heatingSensor?.trim();
  if (!id) return true;
  return hass.states[id]?.state === "on";
};

export const toNumber = (value: unknown): number | undefined => {
  if (value === null || value === undefined || value === "") return undefined;
  const num = typeof value === "number" ? value : Number(value);
  return Number.isFinite(num) ? num : undefined;
};

export interface SensorSummary {
  /** Value (mean for several sensors); `undefined` if none is usable. */
  value?: number;
  /** Unit of the first usable sensor. */
  unit?: string;
}

/** Mean of the available, numeric sensor states (one sensor: its value). */
export function summarizeSensors(hass: HomeAssistant, ids: string[]): SensorSummary {
  let sum = 0;
  let count = 0;
  let unit: string | undefined;
  for (const id of ids) {
    const stateObj = hass.states[id];
    if (!isAvailable(stateObj)) continue;
    const num = toNumber(stateObj.state);
    if (num === undefined) continue;
    sum += num;
    count += 1;
    unit ??= stateObj.attributes.unit_of_measurement;
  }
  return count ? { value: sum / count, unit } : {};
}

export interface ClimateTarget {
  value?: number;
  low?: number;
  high?: number;
}

const targetOf = (stateObj: HassEntity): ClimateTarget | undefined => {
  const value = toNumber(stateObj.attributes.temperature);
  if (value !== undefined) return { value };
  const low = toNumber(stateObj.attributes.target_temp_low);
  const high = toNumber(stateObj.attributes.target_temp_high);
  if (low !== undefined && high !== undefined) return { low, high };
  return undefined;
};

/**
 * Target temperature of the thermostat group. One thermostat: its target.
 * Several: the common target if all available thermostats agree, otherwise
 * `undefined` (SPEC.md: ambiguous → icon only, no value).
 */
export function climateTarget(hass: HomeAssistant, ids: string[]): ClimateTarget | undefined {
  const targets: Array<ClimateTarget | undefined> = [];
  for (const id of ids) {
    const stateObj = hass.states[id];
    if (!isAvailable(stateObj)) continue;
    targets.push(targetOf(stateObj));
  }
  const first = targets[0];
  if (!first) return undefined;
  const same = targets.every(
    (t) => t && t.value === first.value && t.low === first.low && t.high === first.high,
  );
  return same ? first : undefined;
}

/**
 * True as soon as one available thermostat of the group is not switched off
 * (the state of a `climate.*` entity is its `hvac_mode`). Only used for the
 * accessible state text; the colour follows anyClimateHeating().
 */
export const anyClimateActive = (hass: HomeAssistant, ids: string[]): boolean =>
  ids.some((id) => {
    const stateObj = hass.states[id];
    return isAvailable(stateObj) && stateObj.state !== "off";
  });

/**
 * Thermostat tile highlight (SPEC.md "Thermostat – Kachel"): true as soon as
 * one thermostat of the group reports `hvac_action: heating`.
 */
export const anyClimateHeating = (hass: HomeAssistant, ids: string[]): boolean =>
  ids.some((id) => hass.states[id]?.attributes.hvac_action === "heating");

/** "on" for lights / switches / any toggle entity. */
export const anyLightOn = (hass: HomeAssistant, ids: string[]): boolean =>
  ids.some((id) => hass.states[id]?.state === "on");

/** Window / door sensors are open when "on" (a manually added cover: "open"). */
export const anyWindowOpen = (hass: HomeAssistant, ids: string[]): boolean =>
  ids.some((id) => {
    const state = hass.states[id]?.state;
    return state === "on" || state === "open";
  });

/**
 * A cover counts as "not fully closed" when it is available and its state is
 * anything other than `closed` (open, opening, closing, or a stopped
 * position in between).
 */
export const anyCoverOpen = (hass: HomeAssistant, ids: string[]): boolean =>
  ids.some((id) => {
    const stateObj = hass.states[id];
    return isAvailable(stateObj) && stateObj.state !== "closed";
  });

export const anyPlantProblem = (hass: HomeAssistant, ids: string[]): boolean =>
  ids.some((id) => hass.states[id]?.state === "problem");

/** cover supported_features bit flags */
export const COVER_SUPPORT_OPEN = 1;
export const COVER_SUPPORT_CLOSE = 2;

/**
 * Soil-moisture sensor of a plant (SPEC.md "Pflanzen"): resolved via the
 * device the `plant.*` entity belongs to – the plant integration creates the
 * plant entity and its meter sensors on one device per plant. Among the
 * `sensor.*` entities of that device (with a state), the one with
 * `device_class: moisture` wins; only if the device has none (or several)
 * the entity ID decides (`…_soil_moisture`, then `…moisture…`) – always
 * restricted to that device, never a guess across the whole installation.
 * Returns undefined when the plant has no device or no such sensor.
 */
export function plantMoistureSensor(hass: HomeAssistant, plantId: string): string | undefined {
  const deviceId = hass.entities?.[plantId]?.device_id;
  if (!deviceId) return undefined;
  const sensors = Object.values(hass.entities ?? {})
    .filter(
      (entry) =>
        entry.device_id === deviceId &&
        entry.entity_id.startsWith("sensor.") &&
        hass.states[entry.entity_id] !== undefined,
    )
    .map((entry) => entry.entity_id)
    .sort();
  if (!sensors.length) return undefined;
  const byClass = sensors.filter((id) => hass.states[id].attributes.device_class === "moisture");
  const pool = byClass.length ? byClass : sensors;
  if (byClass.length === 1) return byClass[0];
  return (
    pool.find((id) => id.endsWith("_soil_moisture")) ??
    pool.find((id) => id.includes("moisture")) ??
    (byClass.length ? byClass[0] : undefined)
  );
}
