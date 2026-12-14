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

export interface AdvancedRoomCardConfig {
  type: string;
  area: string;
  label?: string;
  name?: string;
  icon?: string;
  light_tap_action?: TapMode;
  cover_tap_action?: TapMode;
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
