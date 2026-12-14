import type { HassEntity, HomeAssistant } from "./types";

/** States that mean "no usable value". */
export const UNAVAILABLE_STATES = new Set(["unavailable", "unknown"]);

export const isAvailable = (stateObj: HassEntity | undefined): stateObj is HassEntity =>
  !!stateObj && !UNAVAILABLE_STATES.has(stateObj.state);

/** Entity IDs of one area, already grouped for the card elements. */
export interface RoomEntities {
  lights: string[];
  temperatureSensors: string[];
  climates: string[];
  windows: string[];
  covers: string[];
  scenes: string[];
  plants: string[];
}

export const emptyRoom = (): RoomEntities => ({
  lights: [],
  temperatureSensors: [],
  climates: [],
  windows: [],
  covers: [],
  scenes: [],
  plants: [],
});

/**
 * Returns all entity IDs that belong to `areaId` according to SPEC.md:
 * - `entity.area_id === area`, or – if the entity has no own area –
 *   the area of its device.
 * - Disabled and hidden entities are skipped.
 * - Entities with an entity category (config/diagnostic) are skipped, so
 *   e.g. the internal chip temperature of a smart plug does not end up in
 *   the room temperature (same behaviour as the built-in area card).
 * - Entities carrying `labelId` are skipped (label filter, all domains).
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

/**
 * Groups area entities by domain / device class. Entities without a state
 * object (not yet loaded or orphaned) are ignored. Every group is sorted by
 * display name so lists and scene buttons have a stable order.
 */
export function groupRoomEntities(hass: HomeAssistant, entityIds: string[]): RoomEntities {
  const room = emptyRoom();

  for (const entityId of entityIds) {
    const stateObj = hass.states[entityId];
    if (!stateObj) continue;
    const domain = entityId.split(".", 1)[0];
    const deviceClass = stateObj.attributes.device_class;

    switch (domain) {
      case "light":
        room.lights.push(entityId);
        break;
      case "sensor":
        if (deviceClass === "temperature") room.temperatureSensors.push(entityId);
        break;
      case "climate":
        room.climates.push(entityId);
        break;
      case "binary_sensor":
        if (deviceClass === "window") room.windows.push(entityId);
        break;
      case "cover":
        room.covers.push(entityId);
        break;
      case "scene":
        room.scenes.push(entityId);
        break;
      case "plant":
        room.plants.push(entityId);
        break;
      default:
        break;
    }
  }

  const byName = (a: string, b: string) =>
    entityName(hass, a).localeCompare(entityName(hass, b), hass.locale?.language ?? hass.language, {
      sensitivity: "base",
      numeric: true,
    });
  for (const list of Object.values(room) as string[][]) list.sort(byName);
  return room;
}

/** Arithmetic mean of the valid numbers, or `undefined` if there are none. */
export function mean(values: number[]): number | undefined {
  if (!values.length) return undefined;
  return values.reduce((sum, v) => sum + v, 0) / values.length;
}

const toNumber = (value: unknown): number | undefined => {
  if (value === null || value === undefined || value === "") return undefined;
  const num = typeof value === "number" ? value : Number(value);
  return Number.isFinite(num) ? num : undefined;
};

export interface TemperatureSummary {
  value?: number;
  unit: string;
  heating: boolean;
}

/**
 * Room temperature per SPEC.md: mean of the temperature sensors; if no
 * sensor delivers a valid value, mean of the thermostats'
 * `current_temperature`. `heating` is true as soon as one thermostat reports
 * `hvac_action: heating`.
 */
export function computeTemperature(hass: HomeAssistant, room: RoomEntities): TemperatureSummary {
  const fallbackUnit = hass.config?.unit_system?.temperature ?? "°C";

  const sensorValues: number[] = [];
  let sensorUnit: string | undefined;
  for (const id of room.temperatureSensors) {
    const stateObj = hass.states[id];
    if (!isAvailable(stateObj)) continue;
    const num = toNumber(stateObj.state);
    if (num === undefined) continue;
    sensorValues.push(num);
    sensorUnit ??= stateObj.attributes.unit_of_measurement;
  }

  const heating = room.climates.some(
    (id) => hass.states[id]?.attributes.hvac_action === "heating",
  );

  if (sensorValues.length) {
    return { value: mean(sensorValues), unit: sensorUnit ?? fallbackUnit, heating };
  }

  const climateValues: number[] = [];
  for (const id of room.climates) {
    const stateObj = hass.states[id];
    if (!isAvailable(stateObj)) continue;
    const num = toNumber(stateObj.attributes.current_temperature);
    if (num !== undefined) climateValues.push(num);
  }
  return { value: mean(climateValues), unit: fallbackUnit, heating };
}

export const anyLightOn = (hass: HomeAssistant, ids: string[]): boolean =>
  ids.some((id) => hass.states[id]?.state === "on");

export const anyWindowOpen = (hass: HomeAssistant, ids: string[]): boolean =>
  ids.some((id) => hass.states[id]?.state === "on");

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

export const supportsFeature = (stateObj: HassEntity, feature: number): boolean =>
  ((stateObj.attributes.supported_features ?? 0) & feature) !== 0;
