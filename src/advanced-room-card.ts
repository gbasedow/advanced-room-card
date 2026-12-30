import { LitElement, html, nothing, type PropertyValues, type TemplateResult } from "lit";
import { cardStyles } from "./styles";
import { computeCssColor } from "./colors";
import {
  COVER_SUPPORT_CLOSE,
  COVER_SUPPORT_OPEN,
  OVERRIDE_KEYS,
  anyClimateActive,
  anyClimateHeating,
  anyCoverOpen,
  anyLightOn,
  anyPlantProblem,
  anyWindowOpen,
  climateTarget,
  computeAreaEntityIds,
  entityName,
  isAvailable,
  isSceneAvailable,
  manualList,
  resolveRoom,
  heatingSensorAllows,
  summarizeSensors,
  sumPower,
  type RoomEntities,
  plantMoistureSensor,
  toNumber,
} from "./data";
import { Gesture } from "./gesture";
import { languageOf, localize, type StringKey } from "./localize";
import type {
  ActionConfig,
  AdvancedRoomCardConfig,
  HassEntity,
  HomeAssistant,
  LovelaceCardEditor,
  TapMode,
} from "./types";
import "./editor";

const CARD_VERSION = "1.9.0";
const CARD_TYPE = "advanced-room-card";
const TAP_MODES: TapMode[] = ["toggle", "list"];
const DEFAULT_EXTRA_ICON = "mdi:dots-horizontal";

type ElementKey =
  | "light"
  | "temperature"
  | "humidity"
  | "power"
  | "climate"
  | "window"
  | "cover"
  | "plant"
  | "extra";

const SHOW_KEYS = [
  "show_light",
  "show_temperature",
  "show_humidity",
  "show_power",
  "show_climate",
  "show_window",
  "show_cover",
  "show_scenes",
  "show_plants",
] as const;

const LIST_KEYS = [...Object.values(OVERRIDE_KEYS), "extra_button_entities"] as const;

interface StatusItem {
  key: ElementKey;
  /** Small pill in the chip row or large tile in the tile row. */
  kind: "chip" | "tile";
  /** Status line of a tile (only shown with show_tile_status). */
  status?: string;
  /** Coloured tile background (plant problem). */
  background?: string;
  icon: string;
  /** CSS colour expression used for "tint" / "active". */
  color?: string;
  /** "active": coloured icon + tinted background, "tint": coloured icon only. */
  emphasis: "none" | "tint" | "active";
  label: string;
  stateText: string;
  value?: string;
  holdEnabled: boolean;
  onTap: () => void;
  onHold: () => void;
}

/** Groups that can be shown as in-card selection list. */
type ListGroup = Exclude<keyof RoomEntities, "scenes">;

/** Groups whose list rows switch the single entity (SPEC.md). */
const SWITCHABLE = new Set<ListGroup>(["lights", "covers"]);

/** Inset of the overlay panel and maximum card height while it is open. */
const OVERLAY_INSET = 8;
const OVERLAY_MAX_HEIGHT = 560;

interface ListState {
  group: ListGroup;
  title: string;
}

const HEADER_ACTION_KEYS = ["header_tap_action", "header_double_tap_action", "header_hold_action"] as const;

/** An action that actually does something (not missing / "none"). */
const isActive = (action: ActionConfig | undefined | null): action is ActionConfig =>
  !!action && typeof action === "object" && !!action.action && action.action !== "none";

const fireEvent = (node: EventTarget, type: string, detail?: unknown): void => {
  node.dispatchEvent(new CustomEvent(type, { detail, bubbles: true, composed: true }));
};

/*
 * Default colours: everything is derived from Home Assistant theme
 * variables. Every colour can additionally be overridden with an
 * `--advanced-room-card-*` variable in a theme, or per card with the
 * `*_color` options.
 */
const COLORS = {
  light: "var(--advanced-room-card-light-color, var(--state-light-active-color, var(--amber-color, #ffc107)))",
  heating:
    "var(--advanced-room-card-heating-color, var(--state-climate-heat-color, var(--deep-orange-color, #ff6f22)))",
  windowOpen: "var(--advanced-room-card-window-open-color, var(--warning-color, #ffa600))",
  coverOpen: "var(--advanced-room-card-cover-open-color, var(--info-color, #039be5))",
  plantProblem: "var(--advanced-room-card-plant-problem-color, var(--error-color, #db4437))",
  plantOk: "var(--advanced-room-card-plant-ok-color, var(--success-color, #43a047))",
  // Theme colours (light/dark aware), no hard-coded hex values.
  plantBackground: "var(--advanced-room-card-plant-background, var(--success-color, var(--green-color)))",
  plantProblemBackground:
    "var(--advanced-room-card-plant-problem-background, var(--error-color, var(--red-color)))",
  headerIcon: "var(--advanced-room-card-icon-color, var(--primary-color))",
};

export class AdvancedRoomCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _list: { state: true },
  };

  public hass?: HomeAssistant;
  private _config?: AdvancedRoomCardConfig;
  /** Currently opened in-card selection list. */
  private _list?: ListState;

  private _gestures = new Map<ElementKey, Gesture>();
  /** Shared gesture of header icon + title (header_*_action). */
  private _headerGesture = new Gesture({ onTap: () => undefined, onHold: () => undefined });
  private _idsMemo?: {
    entities: HomeAssistant["entities"];
    devices: HomeAssistant["devices"];
    area: string;
    label?: string;
    ids: string[];
  };
  private _roomMemo?: {
    ids: string[];
    states: HomeAssistant["states"];
    areas: HomeAssistant["areas"];
    config: AdvancedRoomCardConfig;
    language: string;
    room: RoomEntities;
  };
  /** Plant → soil-moisture sensor, valid for one `hass.entities` object. */
  private _moistureMemo?: { entities: HomeAssistant["entities"]; map: Map<string, string | undefined> };
  private _trackedMemo?: {
    ids: string[];
    areas: HomeAssistant["areas"];
    entities: HomeAssistant["entities"];
    config: AdvancedRoomCardConfig;
    tracked: string[];
  };

  static styles = cardStyles;

  // ---------------------------------------------------------------- Lovelace

  public static getConfigElement(): LovelaceCardEditor {
    return document.createElement("advanced-room-card-editor") as LovelaceCardEditor;
  }

  public static getStubConfig(hass?: HomeAssistant): Omit<AdvancedRoomCardConfig, "type"> {
    const areas = Object.values(hass?.areas ?? {}).sort((a, b) => a.name.localeCompare(b.name));
    return { area: areas[0]?.area_id ?? "" };
  }

  public setConfig(config: AdvancedRoomCardConfig): void {
    if (!config || typeof config !== "object") {
      throw new Error("Invalid configuration");
    }
    for (const key of ["light_tap_action", "cover_tap_action"] as const) {
      const value = config[key];
      if (value !== undefined && !TAP_MODES.includes(value)) {
        throw new Error(`${key} must be one of: ${TAP_MODES.join(", ")}`);
      }
    }
    if (config.area !== undefined && typeof config.area !== "string") {
      throw new Error("area must be an area ID (string)");
    }
    if (config.show_tile_status !== undefined && typeof config.show_tile_status !== "boolean") {
      throw new Error("show_tile_status must be true or false");
    }
    if (config.heating_sensor !== undefined && typeof config.heating_sensor !== "string") {
      throw new Error("heating_sensor must be an entity ID");
    }
    for (const key of HEADER_ACTION_KEYS) {
      const value = config[key];
      if (
        value !== undefined &&
        value !== null &&
        (typeof value !== "object" || Array.isArray(value) || typeof value.action !== "string")
      ) {
        throw new Error(`${key} must be an action, e.g. { action: navigate, navigation_path: /lovelace/0 }`);
      }
    }
    for (const key of SHOW_KEYS) {
      if (config[key] !== undefined && typeof config[key] !== "boolean") {
        throw new Error(`${key} must be true or false`);
      }
    }
    for (const key of LIST_KEYS) {
      const value = config[key];
      if (value !== undefined && value !== null && !Array.isArray(value)) {
        throw new Error(`${key} must be a list of entity IDs`);
      }
    }
    this._config = { ...config };
    this._idsMemo = undefined;
    this._roomMemo = undefined;
    this._trackedMemo = undefined;
    this._list = undefined;
  }

  public getCardSize(): number {
    if (!this.hass || !this._config?.area) return 3;
    const room = this._room();
    const hasChips = this._chips(room).length > 0;
    const hasTiles = this._tiles(room).length > 0;
    const hasScenes = this._shown("show_scenes") && room.scenes.length > 0;
    // Header and tiles take about two rows of 50 px, chips and scenes one.
    return 2 + (hasChips ? 1 : 0) + (hasTiles ? 2 : 0) + (hasScenes ? 1 : 0);
  }

  /**
   * Sizing in the sections view: full section width (12 columns) by default,
   * users can still shrink it via `grid_options`. Height grows with content.
   */
  public getGridOptions(): Record<string, unknown> {
    return { columns: 12, min_columns: 3 };
  }

  // ------------------------------------------------------------- lifecycle

  public disconnectedCallback(): void {
    super.disconnectedCallback();
    this._gestures.forEach((g) => g.dispose());
    this._gestures.clear();
    this._headerGesture.dispose();
  }

  protected shouldUpdate(changed: PropertyValues): boolean {
    if (!this._config) return false;
    if (changed.size !== 1 || !changed.has("hass")) return true;

    const oldHass = changed.get("hass") as HomeAssistant | undefined;
    const hass = this.hass;
    if (!oldHass || !hass) return true;
    if (
      oldHass.entities !== hass.entities ||
      oldHass.devices !== hass.devices ||
      oldHass.areas !== hass.areas ||
      oldHass.language !== hass.language ||
      oldHass.locale !== hass.locale
    ) {
      return true;
    }
    if (!this._config.area) return false;
    return this._trackedIds().some((id) => oldHass.states[id] !== hass.states[id]);
  }

  // ------------------------------------------------------------------ data

  private _shown(key: (typeof SHOW_KEYS)[number]): boolean {
    return this._config?.[key] !== false;
  }

  /**
   * Automatically found entity IDs of the area (after label / hidden /
   * disabled filtering). Recomputed only when the registries, area or label
   * change – this runs on every hass update inside shouldUpdate.
   */
  private _areaEntityIds(): string[] {
    const hass = this.hass!;
    const area = this._config!.area;
    const label = this._config!.label || undefined;
    const memo = this._idsMemo;
    if (
      memo &&
      memo.entities === hass.entities &&
      memo.devices === hass.devices &&
      memo.area === area &&
      memo.label === label
    ) {
      return memo.ids;
    }
    const ids = computeAreaEntityIds(hass, area, label);
    this._idsMemo = { entities: hass.entities, devices: hass.devices, area, label, ids };
    return ids;
  }

  /**
   * Every entity whose state can change what the card shows: automatic
   * area entities, manual lists (also entities without a state yet, so
   * their appearance triggers a render), area sensors and the extra button.
   */
  private _trackedIds(): string[] {
    const hass = this.hass!;
    const config = this._config!;
    const ids = this._areaEntityIds();
    const memo = this._trackedMemo;
    if (
      memo &&
      memo.ids === ids &&
      memo.areas === hass.areas &&
      memo.entities === hass.entities &&
      memo.config === config
    ) {
      return memo.tracked;
    }
    const tracked = new Set(ids);
    for (const key of LIST_KEYS) manualList(config[key]).forEach((id) => tracked.add(id));
    const area = hass.areas?.[config.area];
    if (area?.temperature_entity_id) tracked.add(area.temperature_entity_id);
    if (area?.humidity_entity_id) tracked.add(area.humidity_entity_id);
    if (config.heating_sensor?.trim()) tracked.add(config.heating_sensor.trim());
    // Soil-moisture sensors of the plants (list values), also for manual
    // plant_entities outside the area.
    for (const id of [...tracked]) {
      if (!id.startsWith("plant.")) continue;
      const sensor = plantMoistureSensor(hass, id);
      if (sensor) tracked.add(sensor);
    }
    const list = [...tracked];
    this._trackedMemo = { ids, areas: hass.areas, entities: hass.entities, config, tracked: list };
    return list;
  }

  /** Entities per element (automatic detection + manual overrides). */
  private _room(): RoomEntities {
    const hass = this.hass!;
    const config = this._config!;
    const ids = this._areaEntityIds();
    const language = languageOf(hass);
    const memo = this._roomMemo;
    if (
      memo &&
      memo.ids === ids &&
      memo.states === hass.states &&
      memo.areas === hass.areas &&
      memo.config === config &&
      memo.language === language
    ) {
      return memo.room;
    }
    const room = resolveRoom(hass, config, ids);
    this._roomMemo = { ids, states: hass.states, areas: hass.areas, config, language, room };
    return room;
  }

  // --------------------------------------------------------------- actions

  private _moreInfo(entityId: string): void {
    fireEvent(this, "hass-more-info", { entityId });
  }

  /**
   * Soil-moisture sensor of a plant (cached per `hass.entities`; a miss is
   * looked up again, so a sensor that appears later is found).
   */
  private _plantSensor(plantId: string): string | undefined {
    const hass = this.hass!;
    if (this._moistureMemo?.entities !== hass.entities) {
      this._moistureMemo = { entities: hass.entities, map: new Map() };
    }
    const map = this._moistureMemo.map;
    let sensor = map.get(plantId);
    if (sensor === undefined || !hass.states[sensor]) {
      sensor = plantMoistureSensor(hass, plantId);
      map.set(plantId, sensor);
    }
    return sensor;
  }

  /**
   * Entity whose more-info dialog belongs to a list entry:
   * for plants the soil-moisture sensor (SPEC.md "Pflanzen"), falling back
   * to the plant entity itself if no sensor can be resolved.
   */
  private _detailTarget(group: ListGroup, entityId: string): string {
    if (group === "plants") return this._plantSensor(entityId) ?? entityId;
    return entityId;
  }

  /** Opens the in-card selection overlay for a group (SPEC.md "Auswahllisten"). */
  private _openList(group: ListGroup, title: string): void {
    if (!this._room()[group].length) return;
    this._list = { group, title };
  }

  /**
   * General tap principle: one entity → more-info, several → in-card list.
   * Not used for plants, whose tile always opens the list.
   */
  private _detailOrList(group: ListGroup, titleKey: StringKey): void {
    const ids = this._room()[group];
    if (!ids.length) return;
    if (ids.length === 1) {
      this._moreInfo(ids[0]);
      return;
    }
    this._openList(group, localize(this.hass, titleKey));
  }

  private _haptic(): void {
    fireEvent(this, "haptic", "light");
  }

  /**
   * Switches all lights of the group on or off together. Manually added
   * non-light entities (e.g. a switch) are switched via the generic
   * homeassistant.turn_on / turn_off service.
   */
  private _setLights(on: boolean): void {
    const hass = this.hass!;
    const available = this._room().lights.filter((id) => isAvailable(hass.states[id]));
    if (!available.length) return;
    const domain = available.every((id) => id.startsWith("light.")) ? "light" : "homeassistant";
    this._haptic();
    void hass.callService(domain, on ? "turn_on" : "turn_off", {}, { entity_id: available });
  }

  /** Toggle tap on the light tile: any on → all off, else all on. */
  private _toggleLights(): void {
    const hass = this.hass!;
    const available = this._room().lights.filter((id) => isAvailable(hass.states[id]));
    this._setLights(!anyLightOn(hass, available));
  }

  /** Opens or closes all covers of the group that support the action. */
  private _setCovers(open: boolean): void {
    const hass = this.hass!;
    const feature = open ? COVER_SUPPORT_OPEN : COVER_SUPPORT_CLOSE;
    const targets = this._room()
      .covers.filter((id) => id.startsWith("cover."))
      .map((id) => hass.states[id])
      .filter((s): s is HassEntity => isAvailable(s))
      .filter((s) => {
        const features = s.attributes.supported_features;
        return features === undefined || (features & feature) !== 0;
      })
      .map((s) => s.entity_id);
    if (!targets.length) return;
    this._haptic();
    void hass.callService("cover", open ? "open_cover" : "close_cover", {}, { entity_id: targets });
  }

  /** Toggle tap on the cover tile: any not fully closed → all close, else all open. */
  private _toggleCovers(): void {
    const hass = this.hass!;
    const covers = this._room().covers.filter((id) => id.startsWith("cover."));
    this._setCovers(!anyCoverOpen(hass, covers));
  }

  /** Row tap in a switchable list: toggles this one entity. */
  private _toggleEntity(entityId: string): void {
    const hass = this.hass!;
    if (!isAvailable(hass.states[entityId])) return;
    const domain = entityId.split(".", 1)[0];
    const service = domain === "light" || domain === "cover" ? domain : "homeassistant";
    this._haptic();
    void hass.callService(service, "toggle", {}, { entity_id: entityId });
  }

  /**
   * Tap on the cover tile with exactly one cover: open / close depending on
   * its state (same rule as the group toggle). A manually added entity of
   * another domain is toggled via homeassistant.toggle.
   */
  private _toggleSingleCover(entityId: string): void {
    if (entityId.startsWith("cover.")) this._toggleCovers();
    else this._toggleEntity(entityId);
  }

  /**
   * Runs a header action (SPEC.md "Kopfbereich"): none, navigate,
   * more-info, toggle, perform-action (also legacy call-service) and url.
   */
  private _runAction(action: ActionConfig | undefined): void {
    if (!isActive(action)) return;
    const hass = this.hass;
    if (!hass) return;
    if (action.confirmation) {
      const text =
        typeof action.confirmation === "object" && action.confirmation.text
          ? action.confirmation.text
          : localize(hass, "confirm_action");
      if (!window.confirm(text)) return;
    }
    switch (action.action) {
      case "navigate": {
        const path = action.navigation_path?.trim();
        if (!path) return;
        if (action.navigation_replace) window.history.replaceState(window.history.state, "", path);
        else window.history.pushState(null, "", path);
        fireEvent(window, "location-changed", { replace: !!action.navigation_replace });
        return;
      }
      case "url": {
        const url = action.url_path?.trim();
        if (url) window.open(url);
        return;
      }
      case "more-info": {
        if (action.entity) this._moreInfo(action.entity);
        return;
      }
      case "toggle": {
        const entityId = action.entity;
        // Only a missing or unavailable entity is skipped: "unknown" is e.g.
        // the normal state of a scene that was never activated.
        const stateObj = entityId ? hass.states[entityId] : undefined;
        if (!entityId || !stateObj || stateObj.state === "unavailable") return;
        const domain = entityId.split(".", 1)[0];
        this._haptic();
        if (domain === "scene") {
          void hass.callService("scene", "turn_on", {}, { entity_id: entityId });
        } else if (domain === "button" || domain === "input_button") {
          void hass.callService(domain, "press", {}, { entity_id: entityId });
        } else {
          void hass.callService("homeassistant", "toggle", {}, { entity_id: entityId });
        }
        return;
      }
      case "perform-action":
      case "call-service": {
        const service = (action.perform_action ?? action.service ?? "").trim();
        const [domain, name] = service.split(".", 2);
        if (!domain || !name) return;
        this._haptic();
        void hass.callService(domain, name, action.data ?? action.service_data ?? {}, action.target);
        return;
      }
      default:
        return;
    }
  }

  private _activateScene(ev: Event, entityId: string): void {
    const button = ev.currentTarget as HTMLElement;
    button.classList.remove("pressed");
    // Restart the short tap feedback animation.
    void button.offsetWidth;
    button.classList.add("pressed");
    window.setTimeout(() => button.classList.remove("pressed"), 400);
    this._haptic();
    // Manually added scripts etc. are started via homeassistant.turn_on.
    const domain = entityId.startsWith("scene.") ? "scene" : "homeassistant";
    void this.hass!.callService(domain, "turn_on", {}, { entity_id: entityId });
  }

  // ---------------------------------------------------------------- render

  private _formatNumber(value: number, digits: number): string {
    try {
      return new Intl.NumberFormat(languageOf(this.hass), {
        maximumFractionDigits: digits,
        minimumFractionDigits: digits,
      }).format(value);
    } catch {
      return value.toFixed(digits);
    }
  }

  private _color(
    key:
      | "light_color"
      | "climate_color"
      | "window_color"
      | "cover_color"
      | "plant_color"
      | "plant_background_color"
      | "plant_problem_color",
  ) {
    return computeCssColor(this._config?.[key]);
  }

  /** Selection-list tap for sensor chips: one entity → details, several → list. */
  private _sensorTap(key: "temperature" | "humidity" | "power"): () => void {
    return () => this._detailOrList(key, key);
  }

  /** "2/3 an" for groups with several entities, else the single-state text. */
  private _countText(active: number, total: number, single: string, countKey: StringKey): string {
    if (total > 1 && active > 0) {
      return localize(this.hass, countKey)
        .replace("{n}", String(active))
        .replace("{total}", String(total));
    }
    return single;
  }

  /**
   * Chip row: pure measurement / status values in fixed order –
   * temperature, humidity, power, windows.
   */
  private _chips(room: RoomEntities): StatusItem[] {
    const hass = this.hass!;
    const items: StatusItem[] = [];
    const t = (key: StringKey) => localize(hass, key);

    // Temperature – area sensor or temperature_entities (mean).
    if (this._shown("show_temperature") && room.temperature.length) {
      // Always neutral: the heating highlight lives on the thermostat tile
      // only (SPEC.md "Temperatur", round 8).
      const summary = summarizeSensors(hass, room.temperature);
      const unit = summary.unit ?? hass.config?.unit_system?.temperature ?? "°C";
      const value = summary.value !== undefined ? `${this._formatNumber(summary.value, 1)} ${unit}` : "–";
      items.push({
        key: "temperature",
        kind: "chip",
        icon: "mdi:thermometer",
        emphasis: "none",
        label: t("temperature"),
        stateText: value,
        value,
        holdEnabled: false,
        onTap: this._sensorTap("temperature"),
        onHold: this._sensorTap("temperature"),
      });
    }

    // Humidity – area sensor or humidity_entities (mean), neutral.
    if (this._shown("show_humidity") && room.humidity.length) {
      const summary = summarizeSensors(hass, room.humidity);
      const value = summary.value !== undefined ? `${this._formatNumber(summary.value, 0)} %` : "–";
      items.push({
        key: "humidity",
        kind: "chip",
        icon: "mdi:water-percent",
        emphasis: "none",
        label: t("humidity"),
        stateText: value,
        value,
        holdEnabled: false,
        onTap: this._sensorTap("humidity"),
        onHold: this._sensorTap("humidity"),
      });
    }

    // Power – sum in watt of all power sensors (auto or power_entities), neutral.
    if (this._shown("show_power") && room.power.length) {
      const { watts } = sumPower(hass, room.power);
      const value = watts !== undefined ? `${this._formatNumber(watts, 0)} W` : "–";
      items.push({
        key: "power",
        kind: "chip",
        icon: "mdi:flash",
        emphasis: "none",
        label: t("power"),
        stateText: value,
        value,
        holdEnabled: false,
        onTap: this._sensorTap("power"),
        onHold: this._sensorTap("power"),
      });
    }

    // Windows and doors – overall status only.
    if (this._shown("show_window") && room.windows.length) {
      const openCount = room.windows.filter((id) => anyWindowOpen(hass, [id])).length;
      const open = openCount > 0;
      const custom = this._color("window_color");
      const value = this._countText(
        openCount,
        room.windows.length,
        t(open ? "state_open" : "state_closed"),
        "count_open",
      );
      items.push({
        key: "window",
        kind: "chip",
        icon: open ? "mdi:window-open-variant" : "mdi:window-closed-variant",
        // window_color only replaces the "open" colour; closed stays neutral.
        color: custom ?? COLORS.windowOpen,
        emphasis: open ? "active" : "none",
        label: t("window"),
        stateText: t(open ? "windows_open" : "windows_closed"),
        value,
        holdEnabled: false,
        onTap: () => this._detailOrList("windows", "window"),
        onHold: () => this._detailOrList("windows", "window"),
      });
    }

    return items;
  }

  /**
   * Tile row: everything that is operated or opens a list, fixed order –
   * light, thermostat, cover, plants, "more entities".
   */
  private _tiles(room: RoomEntities): StatusItem[] {
    const hass = this.hass!;
    const config = this._config!;
    const items: StatusItem[] = [];
    const t = (key: StringKey) => localize(hass, key);
    const tempUnit = hass.config?.unit_system?.temperature ?? "°C";

    // Light
    if (this._shown("show_light") && room.lights.length) {
      const onCount = room.lights.filter((id) => hass.states[id]?.state === "on").length;
      const on = onCount > 0;
      const toggle = (config.light_tap_action ?? "toggle") === "toggle";
      items.push({
        key: "light",
        kind: "tile",
        icon: on ? "mdi:lightbulb-on" : "mdi:lightbulb-outline",
        // light_color replaces the "on" colour; "off" stays neutral (SPEC.md).
        color: this._color("light_color") ?? COLORS.light,
        emphasis: on ? "active" : "none",
        label: t("light"),
        stateText: t(on ? "lights_on" : "lights_off"),
        status: this._countText(onCount, room.lights.length, t(on ? "state_on" : "state_off"), "count_on"),
        // SPEC.md "Licht": toggle – one light: tap toggles it, hold / double
        // click opens its more-info; several: tap, hold and double click open
        // the list. list – tap: detail / list; hold / double click toggles
        // all lights together (only in list mode).
        holdEnabled: true,
        onTap: () =>
          toggle && room.lights.length === 1
            ? this._toggleLights()
            : this._detailOrList("lights", "light"),
        onHold: () => (toggle ? this._detailOrList("lights", "light") : this._toggleLights()),
      });
    }

    // Thermostat – fixed radiator icon; visible only while heating_sensor
    // (if configured) is "on".
    if (
      this._shown("show_climate") &&
      heatingSensorAllows(hass, config.heating_sensor) &&
      room.climates.length
    ) {
      // Highlight only while one thermostat is actively heating
      // (hvac_action: heating); hvac_mode only refines the accessible
      // state text (on / off).
      const active = anyClimateActive(hass, room.climates);
      const heating = anyClimateHeating(hass, room.climates);
      const target = climateTarget(hass, room.climates);
      let value: string | undefined;
      if (target?.value !== undefined) {
        value = `${this._formatNumber(target.value, 1)} ${tempUnit}`;
      } else if (target?.low !== undefined && target.high !== undefined) {
        value = `${this._formatNumber(target.low, 1)}–${this._formatNumber(target.high, 1)} ${tempUnit}`;
      }
      const custom = this._color("climate_color");
      items.push({
        key: "climate",
        kind: "tile",
        icon: "mdi:radiator",
        // climate_color is a fixed colour and replaces the highlight colour.
        color: custom ?? COLORS.heating,
        emphasis: heating ? "active" : custom ? "tint" : "none",
        label: t("tile_climate"),
        stateText: [value, t(heating ? "heating" : active ? "state_on" : "state_off")]
          .filter(Boolean)
          .join(" · "),
        status: value,
        holdEnabled: false,
        onTap: () => this._detailOrList("climates", "climate"),
        onHold: () => this._detailOrList("climates", "climate"),
      });
    }

    // Covers
    if (this._shown("show_cover") && room.covers.length) {
      const openCount = room.covers.filter((id) => anyCoverOpen(hass, [id])).length;
      const open = openCount > 0;
      const toggle = (config.cover_tap_action ?? "toggle") === "toggle";
      items.push({
        key: "cover",
        kind: "tile",
        icon: open ? "mdi:window-shutter-open" : "mdi:window-shutter",
        // cover_color replaces the "open" blue; closed stays neutral like the light.
        color: this._color("cover_color") ?? COLORS.coverOpen,
        emphasis: open ? "active" : "none",
        label: t("tile_cover"),
        stateText: t(open ? "covers_open" : "covers_closed"),
        status: this._countText(
          openCount,
          room.covers.length,
          t(open ? "state_open" : "state_closed"),
          "count_open",
        ),
        // Same pattern as the light tile (SPEC.md "Rollladen").
        holdEnabled: true,
        onTap: () =>
          toggle && room.covers.length === 1
            ? this._toggleSingleCover(room.covers[0])
            : this._detailOrList("covers", "tile_cover"),
        onHold: () => (toggle ? this._detailOrList("covers", "tile_cover") : this._toggleCovers()),
      });
    }

    // Plants
    if (this._shown("show_plants") && room.plants.length) {
      const problemCount = room.plants.filter((id) => anyPlantProblem(hass, [id])).length;
      const problem = problemCount > 0;
      const custom = this._color("plant_color");
      // Always the list, even for a single plant (SPEC.md "Pflanzen").
      const openList = () => this._openList("plants", t("plant"));
      items.push({
        key: "plant",
        kind: "tile",
        icon: problem ? "mdi:flower-outline" : "mdi:flower",
        // plant_color replaces green and the warning colour (icon / text).
        color: custom ?? (problem ? COLORS.plantProblem : COLORS.plantOk),
        emphasis: "tint",
        // The plant tile – as the only tile – always has a coloured
        // background: plant_background_color (default: theme green) while
        // all plants are OK, replaced by plant_problem_color (default: theme
        // error colour) as soon as one plant reports a problem.
        background: problem
          ? (this._color("plant_problem_color") ?? COLORS.plantProblemBackground)
          : (this._color("plant_background_color") ?? COLORS.plantBackground),
        label: t("plant"),
        stateText: t(problem ? "plants_problem" : "plants_ok"),
        status: this._countText(
          problemCount,
          room.plants.length,
          t(problem ? "state_problem" : "state_ok"),
          "count_problem",
        ),
        holdEnabled: false,
        onTap: openList,
        onHold: openList,
      });
    }

    // "More entities" – always a selection list, no status line.
    if (room.extra.length) {
      const name = config.extra_button_name?.trim() || t("extra_default");
      const open = () => this._openList("extra", name);
      items.push({
        key: "extra",
        kind: "tile",
        icon: config.extra_button_icon?.trim() || DEFAULT_EXTRA_ICON,
        emphasis: "none",
        label: name,
        stateText: `${room.extra.length}`,
        holdEnabled: false,
        onTap: open,
        onHold: open,
      });
    }

    return items;
  }

  /**
   * Header icon + title. Both share one gesture area; it is only
   * interactive when at least one header_*_action is configured.
   */
  private _renderHeaderMain(icon: string | undefined, iconColor: string, title: string): TemplateResult {
    const config = this._config!;
    const tap = config.header_tap_action;
    const double = config.header_double_tap_action;
    const hold = config.header_hold_action;
    const content = html`
      ${icon
        ? html`<div class="header-icon" style=${`--arc-icon-color: ${iconColor}`}>
            <ha-icon .icon=${icon}></ha-icon>
          </div>`
        : nothing}
      <span class="name">${title}</span>
    `;
    if (!isActive(tap) && !isActive(double) && !isActive(hold)) {
      return html`<div class="header-main">${content}</div>`;
    }
    const g = this._headerGesture;
    g.callbacks = {
      onTap: () => this._runAction(tap),
      onHold: () => this._runAction(hold),
      onDoubleTap: () => this._runAction(double),
    };
    g.holdEnabled = isActive(hold);
    // Only wait for a second click when a double-tap action exists, so a
    // single tap stays instant otherwise.
    g.doubleTapEnabled = isActive(double);
    return html`
      <div
        class="header-main actionable"
        role="button"
        tabindex=${isActive(tap) ? "0" : "-1"}
        aria-label=${title}
        @click=${g.click}
        @pointerdown=${g.pointerDown}
        @pointermove=${g.pointerMove}
        @pointerup=${g.pointerEnd}
        @pointercancel=${g.pointerEnd}
        @pointerleave=${g.pointerEnd}
        @contextmenu=${g.contextMenu}
        @keydown=${g.keyDown}
      >
        ${content}
      </div>
    `;
  }

  private _gesture(item: StatusItem): Gesture {
    let gesture = this._gestures.get(item.key);
    if (!gesture) {
      gesture = new Gesture({ onTap: item.onTap, onHold: item.onHold });
      this._gestures.set(item.key, gesture);
    }
    gesture.callbacks = { onTap: item.onTap, onHold: item.onHold };
    gesture.holdEnabled = item.holdEnabled;
    return gesture;
  }

  private _renderItem(item: StatusItem, showStatus: boolean): TemplateResult {
    const g = this._gesture(item);
    const title = `${item.label}: ${item.stateText}`;
    const content =
      item.kind === "chip"
        ? html`
            <ha-icon .icon=${item.icon}></ha-icon>
            ${item.value ? html`<span class="value">${item.value}</span>` : nothing}
          `
        : html`
            <div class="tile-icon"><ha-icon .icon=${item.icon}></ha-icon></div>
            <div class="tile-text">
              <span class="tile-label">${item.label}</span>
              ${showStatus && item.status
                ? html`<span class="tile-status">${item.status}</span>`
                : nothing}
            </div>
          `;
    return html`
      <div
        class="${item.kind} ${item.emphasis} ${item.key} ${item.background ? "has-bg" : ""}"
        style=${[
          item.color ? `--item-color: ${item.color}` : "",
          item.background ? `--tile-bg-color: ${item.background}` : "",
        ]
          .filter(Boolean)
          .join("; ")}
        role="button"
        tabindex="0"
        title=${title}
        aria-label=${title}
        @pointerdown=${g.pointerDown}
        @pointermove=${g.pointerMove}
        @pointerup=${g.pointerEnd}
        @pointercancel=${g.pointerEnd}
        @pointerleave=${g.pointerEnd}
        @contextmenu=${g.contextMenu}
        @click=${g.click}
        @keydown=${g.keyDown}
      >
        ${content}
      </div>
    `;
  }

  private _renderScenes(scenes: string[]): TemplateResult | typeof nothing {
    if (!scenes.length) return nothing;
    const hass = this.hass!;
    return html`
      <div class="scenes" role="group" aria-label=${localize(hass, "scenes")}>
        ${scenes.map((id) => {
          const stateObj = hass.states[id];
          const name = entityName(hass, id);
          const icon =
            (stateObj?.attributes.icon as string | undefined) ||
            (id.startsWith("scene.") ? "mdi:palette" : "mdi:play-circle-outline");
          return html`
            <button
              class="scene"
              title=${name}
              ?disabled=${!isSceneAvailable(stateObj)}
              @click=${(ev: Event) => this._activateScene(ev, id)}
            >
              <ha-icon .icon=${icon}></ha-icon>
              <span class="scene-name">${name}</span>
            </button>
          `;
        })}
      </div>
    `;
  }

  // ------------------------------------------------------- in-card overlay

  /** Value shown at the end of a list row. */
  private _rowValue(group: ListGroup, stateObj: HassEntity | undefined): string {
    const hass = this.hass!;
    if (!stateObj) return "";
    if (group === "plants") {
      // Current value of the soil-moisture sensor instead of plain
      // OK / problem (SPEC.md "Pflanzen"); fallback: state of the plant.
      const sensorId = this._plantSensor(stateObj.entity_id);
      const sensor = sensorId ? hass.states[sensorId] : undefined;
      const moisture = Number(sensor?.state);
      if (isAvailable(sensor) && sensor.state.trim() !== "" && Number.isFinite(moisture)) {
        return `${this._formatNumber(moisture, 0)} %`;
      }
      return localize(hass, stateObj.state === "problem" ? "state_problem" : "state_ok");
    }
    if (group === "climates") {
      const target = climateTarget(hass, [stateObj.entity_id]);
      const unit = hass.config?.unit_system?.temperature ?? "°C";
      if (target?.value !== undefined) return `${this._formatNumber(target.value, 1)} ${unit}`;
      if (target?.low !== undefined && target.high !== undefined) {
        return `${this._formatNumber(target.low, 1)}–${this._formatNumber(target.high, 1)} ${unit}`;
      }
    }
    // Percentages only here in the list, not on the tiles. Without a usable
    // value (light off, on/off lamp, cover without position, unavailable)
    // the normal state text below is shown.
    if (group === "lights" && stateObj.state === "on") {
      const brightness = toNumber(stateObj.attributes.brightness);
      if (brightness !== undefined) return `${this._formatNumber((brightness / 255) * 100, 0)} %`;
    }
    if (group === "covers" && isAvailable(stateObj)) {
      const position = toNumber(stateObj.attributes.current_position);
      if (position !== undefined) return `${this._formatNumber(position, 0)} %`;
    }
    const unit = stateObj.attributes.unit_of_measurement;
    return (
      hass.formatEntityState?.(stateObj) ??
      (unit && isAvailable(stateObj) ? `${stateObj.state} ${unit}` : stateObj.state)
    );
  }

  /** Whether a row is highlighted (light on, cover open, window open, …). */
  private _rowActive(group: ListGroup, stateObj: HassEntity | undefined): boolean {
    if (!stateObj || !isAvailable(stateObj)) return false;
    switch (group) {
      case "lights":
        return stateObj.state === "on";
      case "covers":
        return stateObj.state !== "closed";
      case "windows":
        return stateObj.state === "on" || stateObj.state === "open";
      case "plants":
        return stateObj.state === "problem";
      case "climates":
        return stateObj.attributes.hvac_action === "heating";
      default:
        return false;
    }
  }

  private _rowColor(group: ListGroup): string | undefined {
    switch (group) {
      case "lights":
        return this._color("light_color") ?? COLORS.light;
      case "covers":
        return this._color("cover_color") ?? COLORS.coverOpen;
      case "windows":
        return this._color("window_color") ?? COLORS.windowOpen;
      case "plants":
        return this._color("plant_color") ?? COLORS.plantProblem;
      case "climates":
        return this._color("climate_color") ?? COLORS.heating;
      default:
        return undefined;
    }
  }

  private _renderOverlay(): TemplateResult | typeof nothing {
    if (!this._list) return nothing;
    const hass = this.hass!;
    const { group, title } = this._list;
    const ids = this._room()[group];
    if (!ids.length) return nothing;
    const switchable = SWITCHABLE.has(group);
    const t = (key: StringKey) => localize(hass, key);
    const color = this._rowColor(group);
    // Group buttons: run the action, then always close the list. Closing
    // happens only here because the tile taps share _setLights / _setCovers.
    const lightsAndClose = (on: boolean) => () => {
      this._setLights(on);
      this._closeList();
    };
    const coversAndClose = (open: boolean) => () => {
      this._setCovers(open);
      this._closeList();
    };

    return html`
      <div class="overlay" @click=${this._onBackdropClick} @keydown=${this._onOverlayKeydown}>
        <div class="panel" role="dialog" aria-modal="true" aria-label=${title} tabindex="-1">
          <div class="panel-header">
            <span class="panel-title">${title}</span>
            <button class="panel-close" title=${t("close")} aria-label=${t("close")} @click=${this._closeList}>
              <ha-icon icon="mdi:close"></ha-icon>
            </button>
          </div>
          <ul class="panel-list">
            ${ids.map((id) => {
              const stateObj = hass.states[id];
              const name = entityName(hass, id);
              const active = this._rowActive(group, stateObj);
              return html`
                <li class="row ${active ? "active" : ""}" style=${color ? `--item-color: ${color}` : ""}>
                  <button
                    class="row-main"
                    ?disabled=${switchable && !isAvailable(stateObj)}
                    @click=${() => (switchable ? this._toggleEntity(id) : this._moreInfo(this._detailTarget(group, id)))}
                  >
                    <ha-state-icon .hass=${hass} .stateObj=${stateObj} .state=${stateObj}></ha-state-icon>
                    <span class="row-name">${name}</span>
                    <span class="row-state">${this._rowValue(group, stateObj)}</span>
                  </button>
                  <button
                    class="row-info"
                    title=${t("details")}
                    aria-label=${`${t("details")}: ${name}`}
                    @click=${() => this._moreInfo(this._detailTarget(group, id))}
                  >
                    <ha-icon icon="mdi:information-outline"></ha-icon>
                  </button>
                </li>
              `;
            })}
          </ul>
          ${switchable
            ? html`
                <div class="panel-hint">${t("tap_toggles_single")}</div>
                <div class="panel-actions">
                  ${group === "lights"
                    ? html`
                        <button class="panel-action" @click=${lightsAndClose(true)}>${t("all_on")}</button>
                        <button class="panel-action" @click=${lightsAndClose(false)}>${t("all_off")}</button>
                      `
                    : html`
                        <button class="panel-action" @click=${coversAndClose(true)}>${t("all_open")}</button>
                        <button class="panel-action" @click=${coversAndClose(false)}>${t("all_close")}</button>
                      `}
                </div>
              `
            : nothing}
        </div>
      </div>
    `;
  }

  /**
   * The overlay lives inside the card. If the card is lower than the panel
   * needs, the card grows while the overlay is open (capped, then the list
   * scrolls) and returns to its natural height afterwards.
   */
  protected updated(changed: PropertyValues): void {
    super.updated(changed);
    const card = this.renderRoot.querySelector<HTMLElement>("ha-card");
    if (!card) return;
    const panel = this.renderRoot.querySelector<HTMLElement>(".panel");
    if (!panel) {
      if (card.style.minHeight) card.style.minHeight = "";
      return;
    }
    // Natural height of the panel: the list may be shrunk (it scrolls), so
    // its scrollHeight is used instead of its current height.
    const natural = Array.from(panel.children).reduce(
      (sum, el) =>
        sum + (el.classList.contains("panel-list") ? el.scrollHeight : (el as HTMLElement).offsetHeight),
      0,
    );
    const needed = Math.min(natural + 2 * OVERLAY_INSET, OVERLAY_MAX_HEIGHT);
    const target = `${Math.ceil(needed)}px`;
    if (card.style.minHeight !== target) card.style.minHeight = target;
    if (changed.has("_list") && !changed.get("_list")) {
      // Freshly opened: move focus into the panel so Escape works.
      panel.focus({ preventScroll: true });
    }
  }

  private _onBackdropClick = (ev: MouseEvent): void => {
    // Only a click on the dimmed area itself (not inside the panel) closes.
    if (ev.target === ev.currentTarget) this._closeList();
  };

  private _onOverlayKeydown = (ev: KeyboardEvent): void => {
    if (ev.key === "Escape") {
      ev.stopPropagation();
      this._closeList();
    }
  };

  private _closeList = (): void => {
    this._list = undefined;
  };

  protected render(): TemplateResult | typeof nothing {
    if (!this._config || !this.hass) return nothing;
    const hass = this.hass;
    const config = this._config;
    const background = computeCssColor(config.background_color);
    const cardStyle = background ? `--ha-card-background: ${background}; background: ${background};` : "";

    if (!config.area) {
      return html`<ha-card style=${cardStyle}><div class="warning">${localize(hass, "no_area")}</div></ha-card>`;
    }

    const area = hass.areas?.[config.area];
    if (!area) {
      return html`<ha-card style=${cardStyle}>
        <div class="warning">${localize(hass, "area_missing")}: ${config.area}</div>
      </ha-card>`;
    }

    const room = this._room();
    const chips = this._chips(room);
    const tiles = this._tiles(room);
    const showStatus = config.show_tile_status !== false;
    const title = config.name?.trim() || area.name;
    // Icon fallback chain: config.icon → area.icon → no icon.
    const icon = config.icon?.trim() || area.icon || undefined;
    const iconColor = computeCssColor(config.icon_color) ?? COLORS.headerIcon;

    return html`
      <ha-card style=${cardStyle}>
        <div class="header">${this._renderHeaderMain(icon, iconColor, title)}</div>
        ${chips.length
          ? html`<div class="chips">${chips.map((item) => this._renderItem(item, showStatus))}</div>`
          : nothing}
        ${tiles.length
          ? html`<div class="tiles">${tiles.map((item) => this._renderItem(item, showStatus))}</div>`
          : nothing}
        ${this._shown("show_scenes") ? this._renderScenes(room.scenes) : nothing}
        ${this._renderOverlay()}
      </ha-card>
    `;
  }
}

if (!customElements.get(CARD_TYPE)) {
  customElements.define(CARD_TYPE, AdvancedRoomCard);
}

window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === CARD_TYPE)) {
  window.customCards.push({
    type: CARD_TYPE,
    name: "Advanced Room Card",
    description:
      "Room tile that fills itself from an area: temperature, humidity, power, windows and doors, light, thermostat, covers, plants and scenes.",
    preview: true,
    documentationURL: "https://github.com/gbasedow/advanced-room-card",
  });
}

console.info(
  `%c ADVANCED-ROOM-CARD %c v${CARD_VERSION} `,
  "color: white; background: #03a9f4; font-weight: 700;",
  "color: #03a9f4; background: white; font-weight: 700;",
);
