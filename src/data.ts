import type { HassEntity, HomeAssistant } from "./types";

/** States that mean "no usable value". */
export const UNAVAILABLE_STATES = new Set(["unavailable", "unknown"]);

export const isAvailable = (stateObj: HassEntity | undefined): stateObj is HassEntity =>
  !!stateObj && !UNAVAILABLE_STATES.has(stateObj.state);

/** Entity IDs of one area, already grouped for the card elements. */
export interface RoomEntities {
  lights: string[];
  climates: string[];
  windows: string[];
  covers: string[];
  scenes: string[];
  plants: string[];
}

export const emptyRoom = (): RoomEntities => ({
  lights: [],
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

const toNumber = (value: unknown): number | undefined => {
  if (value === null || value === undefined || value === "") return undefined;
  const num = typeof value === "number" ? value : Number(value);
  return Number.isFinite(num) ? num : undefined;
};

/** Value of a sensor that is configured directly in the area settings. */
export interface AreaSensorValue {
  entityId: string;
  /** Numeric value, `undefined` while unavailable / not numeric. */
  value?: number;
  unit?: string;
}

/**
 * Reads the temperature or humidity sensor that the user selected in the
 * Home Assistant area settings (`area.temperature_entity_id` /
 * `area.humidity_entity_id`). Returns `undefined` when none is configured –
 * the element is then omitted. These sensors are deliberately not subject to
 * the label filter (SPEC.md).
 */
export function readAreaSensor(
  hass: HomeAssistant,
  areaId: string,
  field: "temperature_entity_id" | "humidity_entity_id",
): AreaSensorValue | undefined {
  const entityId = hass.areas?.[areaId]?.[field];
  if (!entityId) return undefined;
  const stateObj = hass.states[entityId];
  if (!isAvailable(stateObj)) return { entityId };
  return {
    entityId,
    value: toNumber(stateObj.state),
    unit: stateObj.attributes.unit_of_measurement,
  };
}

/** True as soon as one thermostat of the area reports `hvac_action: heating`. */
export const anyClimateHeating = (hass: HomeAssistant, ids: string[]): boolean =>
  ids.some((id) => hass.states[id]?.attributes.hvac_action === "heating");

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
