/**
 * Minimal type definitions for the parts of the Home Assistant frontend
 * `hass` object that this card uses. Kept intentionally small so the card
 * does not depend on the (unpublished) frontend type packages.
 */

export interface HassEntityAttributes {
  friendly_name?: string;
  device_class?: string;
  unit_of_measurement?: string;
  current_temperature?: number | string | null;
  hvac_action?: string;
  temperature?: number | string | null;
  target_temp_low?: number | string | null;
  target_temp_high?: number | string | null;
  supported_features?: number;
  icon?: string;
  [key: string]: unknown;
}

export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: HassEntityAttributes;
  last_changed: string;
  last_updated: string;
}

/** Entry of `hass.entities` (entity registry display entry). */
export interface EntityRegistryDisplayEntry {
  entity_id: string;
  name?: string | null;
  device_id?: string | null;
  area_id?: string | null;
  labels?: string[];
  hidden?: boolean;
  /** Not part of the display entry today; checked defensively. */
  hidden_by?: string | null;
  disabled_by?: string | null;
  entity_category?: "config" | "diagnostic" | null;
  icon?: string | null;
}

/** Entry of `hass.devices`. */
export interface DeviceRegistryEntry {
  id: string;
  area_id?: string | null;
  name?: string | null;
  name_by_user?: string | null;
  disabled_by?: string | null;
}

/** Entry of `hass.areas`. */
export interface AreaRegistryEntry {
  area_id: string;
  name: string;
  icon?: string | null;
  labels?: string[];
  /** Temperature sensor selected in the area settings. */
  temperature_entity_id?: string | null;
  /** Humidity sensor selected in the area settings. */
  humidity_entity_id?: string | null;
}

export interface HomeAssistant {
  states: Record<string, HassEntity>;
  entities: Record<string, EntityRegistryDisplayEntry>;
  devices: Record<string, DeviceRegistryEntry>;
  areas: Record<string, AreaRegistryEntry>;
  language: string;
  locale?: { language: string };
  config: {
    unit_system: { temperature: string };
  };
  callService(
    domain: string,
    service: string,
    serviceData?: Record<string, unknown>,
    target?: Record<string, unknown>,
  ): Promise<unknown>;
  formatEntityState?(stateObj: HassEntity, state?: string): string;
}

export type TapMode = "toggle" | "list";

/** Element groups that can be shown/hidden and overridden manually. */
export type GroupKey =
  | "light"
  | "temperature"
  | "humidity"
  | "power"
  | "climate"
  | "window"
  | "cover"
  | "scene"
  | "plant";

/**
 * Colour value from the `ui_color` selector (theme colour name such as
 * "red" or "primary") or any CSS colour (e.g. "#ff8800"). An RGB array from
 * a `color_rgb` selector is accepted as well.
 */
export type ColorValue = string | [number, number, number];

/**
 * Home Assistant action config (same schema as `tap_action` of the built-in
 * cards). Used for the header actions (SPEC.md "Kopfbereich").
 */
export interface ActionConfig {
  action: "none" | "navigate" | "more-info" | "toggle" | "perform-action" | "call-service" | "url" | string;
  /** navigate */
  navigation_path?: string;
  navigation_replace?: boolean;
  /** url (YAML only) */
  url_path?: string;
  /** more-info / toggle: freely chosen entity */
  entity?: string;
  /** perform-action ("domain.service"); `service` = legacy call-service */
  perform_action?: string;
  service?: string;
  target?: Record<string, unknown>;
  data?: Record<string, unknown>;
  service_data?: Record<string, unknown>;
  /** Ask before running the action (true or { text }). */
  confirmation?: boolean | { text?: string };
}

export interface AdvancedRoomCardConfig {
  type: string;
  area: string;
  label?: string;
  name?: string;
  icon?: string;
  icon_color?: ColorValue;
  background_color?: ColorValue;
  light_tap_action?: TapMode;
  cover_tap_action?: TapMode;
  /** Status line below icon + label in the large tiles (default true). */
  show_tile_status?: boolean;
  /** binary_sensor "Heizbetrieb": while "off" the thermostat tile is hidden. */
  heating_sensor?: string;
  /** Header icon + title share one tap / double-tap / hold action each. */
  header_tap_action?: ActionConfig;
  header_double_tap_action?: ActionConfig;
  header_hold_action?: ActionConfig;

  show_light?: boolean;
  show_temperature?: boolean;
  show_humidity?: boolean;
  show_power?: boolean;
  show_climate?: boolean;
  show_window?: boolean;
  show_cover?: boolean;
  show_scenes?: boolean;
  show_plants?: boolean;

  light_entities?: string[];
  climate_entities?: string[];
  temperature_entities?: string[];
  humidity_entities?: string[];
  power_entities?: string[];
  window_entities?: string[];
  cover_entities?: string[];
  scene_entities?: string[];
  plant_entities?: string[];

  light_color?: ColorValue;
  climate_color?: ColorValue;
  window_color?: ColorValue;
  cover_color?: ColorValue;
  plant_color?: ColorValue;
  /** Background of the plant tile while all plants are OK. */
  plant_background_color?: ColorValue;
  /** Background of the plant tile while a plant reports a problem. */
  plant_problem_color?: ColorValue;

  extra_button_entities?: string[];
  extra_button_name?: string;
  extra_button_icon?: string;
}

export interface LovelaceCardEditor extends HTMLElement {
  hass?: HomeAssistant;
  setConfig(config: AdvancedRoomCardConfig): void;
}

declare global {
  interface Window {
    customCards?: Array<{
      type: string;
      name: string;
      description?: string;
      preview?: boolean;
      documentationURL?: string;
    }>;
    loadCardHelpers?: () => Promise<{
      createCardElement(config: Record<string, unknown>): Promise<HTMLElement>;
    }>;
  }
}
