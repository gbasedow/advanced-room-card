import { LitElement, html, nothing, type PropertyValues, type TemplateResult } from "lit";
import { cardStyles } from "./styles";
import { computeCssColor } from "./colors";
import {
  COVER_SUPPORT_CLOSE,
  COVER_SUPPORT_OPEN,
  OVERRIDE_KEYS,
  anyClimateHeating,
  anyCoverOpen,
  anyLightOn,
  anyPlantProblem,
  anyWindowOpen,
  climateTarget,
  computeAreaEntityIds,
  entityName,
  isAvailable,
  manualList,
  resolveRoom,
  summarizeSensors,
  type RoomEntities,
} from "./data";
import { Gesture } from "./gesture";
import { languageOf, localize, type StringKey } from "./localize";
import type {
  AdvancedRoomCardConfig,
  HassEntity,
  HomeAssistant,
  LovelaceCardEditor,
  TapMode,
} from "./types";
import "./editor";

const CARD_VERSION = "1.2.0";
const CARD_TYPE = "advanced-room-card";
const TAP_MODES: TapMode[] = ["toggle", "list"];
const DEFAULT_EXTRA_ICON = "mdi:dots-horizontal";

type ElementKey =
  | "light"
  | "temperature"
  | "humidity"
  | "climate"
  | "window"
  | "cover"
  | "plant"
  | "extra";

const SHOW_KEYS = [
  "show_light",
  "show_temperature",
  "show_humidity",
  "show_climate",
  "show_window",
  "show_cover",
  "show_scenes",
  "show_plants",
] as const;

const LIST_KEYS = [...Object.values(OVERRIDE_KEYS), "extra_button_entities"] as const;

interface StatusItem {
  key: ElementKey;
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

interface DialogState {
  title: string;
  entityIds: string[];
}

const fireEvent = (node: HTMLElement, type: string, detail?: unknown): void => {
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
  headerIcon: "var(--advanced-room-card-icon-color, var(--primary-color))",
};

export class AdvancedRoomCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _dialog: { state: true },
  };

  public hass?: HomeAssistant;
  private _config?: AdvancedRoomCardConfig;
  private _dialog?: DialogState;

  private _gestures = new Map<ElementKey, Gesture>();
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
  private _trackedMemo?: {
    ids: string[];
    areas: HomeAssistant["areas"];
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
    this._dialog = undefined;
  }

  public getCardSize(): number {
    if (!this.hass || !this._config?.area) return 3;
    const room = this._room();
    const hasStatus = this._statusItems(room).length > 0;
    const hasScenes = this._shown("show_scenes") && room.scenes.length > 0;
    return 1 + (hasStatus ? 1 : 0) + (hasScenes ? 1 : 0);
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
    if (memo && memo.ids === ids && memo.areas === hass.areas && memo.config === config) {
      return memo.tracked;
    }
    const tracked = new Set(ids);
    for (const key of LIST_KEYS) manualList(config[key]).forEach((id) => tracked.add(id));
    const area = hass.areas?.[config.area];
    if (area?.temperature_entity_id) tracked.add(area.temperature_entity_id);
    if (area?.humidity_entity_id) tracked.add(area.humidity_entity_id);
    const list = [...tracked];
    this._trackedMemo = { ids, areas: hass.areas, config, tracked: list };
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

  private _openList(entityIds: string[], title: string): void {
    if (!entityIds.length) return;
    this._dialog = { title, entityIds };
  }

  /** General tap principle: one entity → more-info, several → selection list. */
  private _detailOrList(entityIds: string[], titleKey: StringKey): void {
    if (!entityIds.length) return;
    if (entityIds.length === 1) {
      this._moreInfo(entityIds[0]);
      return;
    }
    this._openList(entityIds, localize(this.hass, titleKey));
  }

  private _haptic(): void {
    fireEvent(this, "haptic", "light");
  }

  /**
   * Switches all lights of the group together: any on → all off, else all
   * on. Manually added non-light entities (e.g. a switch) are switched via
   * the generic homeassistant.turn_on / turn_off service.
   */
  private _toggleLights(room: RoomEntities): void {
    const hass = this.hass!;
    const available = room.lights.filter((id) => isAvailable(hass.states[id]));
    if (!available.length) return;
    const service = anyLightOn(hass, available) ? "turn_off" : "turn_on";
    const domain = available.every((id) => id.startsWith("light.")) ? "light" : "homeassistant";
    this._haptic();
    void hass.callService(domain, service, {}, { entity_id: available });
  }

  private _toggleCovers(room: RoomEntities): void {
    const hass = this.hass!;
    const available = room.covers
      .filter((id) => id.startsWith("cover."))
      .map((id) => hass.states[id])
      .filter((s): s is HassEntity => isAvailable(s));
    if (!available.length) return;

    const close = anyCoverOpen(
      hass,
      available.map((s) => s.entity_id),
    );
    const feature = close ? COVER_SUPPORT_CLOSE : COVER_SUPPORT_OPEN;
    const targets = available
      .filter((s) => {
        const features = s.attributes.supported_features;
        return features === undefined || (features & feature) !== 0;
      })
      .map((s) => s.entity_id);
    if (!targets.length) return;

    this._haptic();
    void hass.callService("cover", close ? "close_cover" : "open_cover", {}, { entity_id: targets });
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

  private _color(key: "light_color" | "climate_color" | "window_color" | "cover_color" | "plant_color") {
    return computeCssColor(this._config?.[key]);
  }

  /** Tap for temperature / humidity: one entity → details, several → list. */
  private _sensorItem(
    key: "temperature" | "humidity",
    value: string,
    extra: Partial<StatusItem>,
  ): StatusItem {
    const tap = () => this._detailOrList(this._room()[key], key);
    return {
      key,
      icon: key === "temperature" ? "mdi:thermometer" : "mdi:water-percent",
      emphasis: "none",
      label: localize(this.hass, key),
      stateText: value,
      value,
      holdEnabled: false,
      onTap: tap,
      onHold: tap,
      ...extra,
    };
  }

  private _statusItems(room: RoomEntities): StatusItem[] {
    const hass = this.hass!;
    const config = this._config!;
    const items: StatusItem[] = [];
    const t = (key: StringKey) => localize(hass, key);
    const tempUnit = hass.config?.unit_system?.temperature ?? "°C";

    // 1. Light
    if (this._shown("show_light") && room.lights.length) {
      const on = anyLightOn(hass, room.lights);
      const toggle = (config.light_tap_action ?? "toggle") === "toggle";
      items.push({
        key: "light",
        icon: on ? "mdi:lightbulb-on" : "mdi:lightbulb-outline",
        // light_color replaces the "on" colour; "off" stays neutral (SPEC.md).
        color: this._color("light_color") ?? COLORS.light,
        emphasis: on ? "active" : "none",
        label: t("light"),
        stateText: t(on ? "lights_on" : "lights_off"),
        holdEnabled: toggle,
        onTap: () =>
          toggle ? this._toggleLights(this._room()) : this._detailOrList(this._room().lights, "light"),
        onHold: () => this._detailOrList(this._room().lights, "light"),
      });
    }

    // 2. Temperature – area sensor or temperature_entities (mean).
    if (this._shown("show_temperature") && room.temperature.length) {
      const summary = summarizeSensors(hass, room.temperature);
      const heating = anyClimateHeating(hass, room.climates);
      const value =
        summary.value !== undefined
          ? `${this._formatNumber(summary.value, 1)} ${summary.unit ?? tempUnit}`
          : "–";
      items.push(
        this._sensorItem("temperature", value, {
          icon: heating ? "mdi:radiator" : "mdi:thermometer",
          color: COLORS.heating,
          emphasis: heating ? "active" : "none",
          stateText: heating ? `${value} · ${t("heating")}` : value,
        }),
      );
    }

    // 3. Humidity – area sensor or humidity_entities (mean), neutral.
    if (this._shown("show_humidity") && room.humidity.length) {
      const summary = summarizeSensors(hass, room.humidity);
      const value = summary.value !== undefined ? `${this._formatNumber(summary.value, 0)} %` : "–";
      items.push(this._sensorItem("humidity", value, {}));
    }

    // 4. Thermostats – target temperature, orange while heating.
    if (this._shown("show_climate") && room.climates.length) {
      const heating = anyClimateHeating(hass, room.climates);
      const target = climateTarget(hass, room.climates);
      let value: string | undefined;
      if (target?.value !== undefined) {
        value = `${this._formatNumber(target.value, 1)} ${tempUnit}`;
      } else if (target?.low !== undefined && target.high !== undefined) {
        value = `${this._formatNumber(target.low, 1)}–${this._formatNumber(target.high, 1)} ${tempUnit}`;
      }
      const custom = this._color("climate_color");
      const stateText = [value, t(heating ? "heating" : "not_heating")].filter(Boolean).join(" · ");
      items.push({
        key: "climate",
        icon: "mdi:thermostat",
        // climate_color is a fixed colour and replaces the heating highlight.
        color: custom ?? COLORS.heating,
        emphasis: heating ? "active" : custom ? "tint" : "none",
        label: t("climate"),
        stateText,
        value,
        holdEnabled: false,
        onTap: () => this._detailOrList(this._room().climates, "climate"),
        onHold: () => this._detailOrList(this._room().climates, "climate"),
      });
    }

    // 5. Windows
    if (this._shown("show_window") && room.windows.length) {
      const open = anyWindowOpen(hass, room.windows);
      const custom = this._color("window_color");
      items.push({
        key: "window",
        icon: open ? "mdi:window-open-variant" : "mdi:window-closed-variant",
        // window_color replaces both state colours with one fixed colour.
        color: custom ?? COLORS.windowOpen,
        emphasis: open ? "active" : custom ? "tint" : "none",
        label: t("window"),
        stateText: t(open ? "windows_open" : "windows_closed"),
        holdEnabled: false,
        onTap: () => this._detailOrList(this._room().windows, "window"),
        onHold: () => this._detailOrList(this._room().windows, "window"),
      });
    }

    // 6. Covers
    if (this._shown("show_cover") && room.covers.length) {
      const open = anyCoverOpen(hass, room.covers);
      const toggle = (config.cover_tap_action ?? "toggle") === "toggle";
      items.push({
        key: "cover",
        icon: open ? "mdi:window-shutter-open" : "mdi:window-shutter",
        // cover_color replaces the "open" blue; closed stays neutral like the light.
        color: this._color("cover_color") ?? COLORS.coverOpen,
        emphasis: open ? "active" : "none",
        label: t("cover"),
        stateText: t(open ? "covers_open" : "covers_closed"),
        holdEnabled: toggle,
        onTap: () =>
          toggle ? this._toggleCovers(this._room()) : this._detailOrList(this._room().covers, "cover"),
        onHold: () => this._detailOrList(this._room().covers, "cover"),
      });
    }

    // 7. Scenes are rendered in their own row. 8. Plants
    if (this._shown("show_plants") && room.plants.length) {
      const problem = anyPlantProblem(hass, room.plants);
      const custom = this._color("plant_color");
      items.push({
        key: "plant",
        icon: problem ? "mdi:flower-outline" : "mdi:flower",
        // plant_color replaces green and the warning colour.
        color: custom ?? (problem ? COLORS.plantProblem : COLORS.plantOk),
        emphasis: problem ? "active" : "tint",
        label: t("plant"),
        stateText: t(problem ? "plants_problem" : "plants_ok"),
        holdEnabled: false,
        onTap: () => this._detailOrList(this._room().plants, "plant"),
        onHold: () => this._detailOrList(this._room().plants, "plant"),
      });
    }

    // 9. "More entities" button – always a selection list.
    if (room.extra.length) {
      const name = config.extra_button_name?.trim() || t("extra_default");
      const open = () => this._openList(this._room().extra, name);
      items.push({
        key: "extra",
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

  private _renderStatusItem(item: StatusItem): TemplateResult {
    const g = this._gesture(item);
    const title = `${item.label}: ${item.stateText}`;
    return html`
      <div
        class="status-item ${item.emphasis} ${item.key}"
        style=${item.color ? `--item-color: ${item.color}` : ""}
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
        <ha-icon .icon=${item.icon}></ha-icon>
        ${item.value ? html`<span class="value">${item.value}</span>` : nothing}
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
              ?disabled=${!isAvailable(stateObj)}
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

  private _renderDialog(): TemplateResult | typeof nothing {
    if (!this._dialog) return nothing;
    const hass = this.hass!;
    return html`
      <dialog
        class="select-dialog"
        aria-label=${this._dialog.title}
        @close=${this._onDialogClose}
        @cancel=${this._onDialogClose}
        @click=${this._onDialogClick}
      >
        <div class="dialog-content">
          <div class="dialog-header">
            <span class="dialog-title">${this._dialog.title}</span>
            <button class="dialog-close" title=${localize(hass, "close")} @click=${this._closeDialog}>
              <ha-icon icon="mdi:close"></ha-icon>
            </button>
          </div>
          <ul class="dialog-list" aria-label=${localize(hass, "choose")}>
            ${this._dialog.entityIds.map((id) => {
              const stateObj = hass.states[id];
              const stateText = stateObj
                ? (hass.formatEntityState?.(stateObj) ?? stateObj.state)
                : "";
              return html`
                <li>
                  <button class="dialog-item" @click=${() => this._selectFromDialog(id)}>
                    <ha-state-icon
                      .hass=${hass}
                      .stateObj=${stateObj}
                      .state=${stateObj}
                    ></ha-state-icon>
                    <span class="item-name">${entityName(hass, id)}</span>
                    <span class="item-state">${stateText}</span>
                  </button>
                </li>
              `;
            })}
          </ul>
        </div>
      </dialog>
    `;
  }

  protected updated(changed: PropertyValues): void {
    super.updated(changed);
    if (changed.has("_dialog") && this._dialog) {
      const dialog = this.renderRoot.querySelector<HTMLDialogElement>("dialog.select-dialog");
      if (dialog && !dialog.open) dialog.showModal();
    }
  }

  private _onDialogClose = (): void => {
    this._dialog = undefined;
  };

  private _onDialogClick = (ev: MouseEvent): void => {
    // A click on the backdrop targets the <dialog> element itself.
    if (ev.target === ev.currentTarget) this._closeDialog();
  };

  private _closeDialog = (): void => {
    const dialog = this.renderRoot.querySelector<HTMLDialogElement>("dialog.select-dialog");
    if (dialog?.open) dialog.close();
    this._dialog = undefined;
  };

  private _selectFromDialog(entityId: string): void {
    this._closeDialog();
    this._moreInfo(entityId);
  }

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
    const items = this._statusItems(room);
    const title = config.name?.trim() || area.name;
    // Icon fallback chain: config.icon → area.icon → no icon.
    const icon = config.icon?.trim() || area.icon || undefined;
    const iconColor = computeCssColor(config.icon_color) ?? COLORS.headerIcon;

    return html`
      <ha-card style=${cardStyle}>
        <div class="header">
          ${icon
            ? html`<div class="header-icon" style=${`--arc-icon-color: ${iconColor}`}>
                <ha-icon .icon=${icon}></ha-icon>
              </div>`
            : nothing}
          <span class="name">${title}</span>
        </div>
        ${items.length
          ? html`<div class="status">${items.map((item) => this._renderStatusItem(item))}</div>`
          : nothing}
        ${this._shown("show_scenes") ? this._renderScenes(room.scenes) : nothing}
      </ha-card>
      ${this._renderDialog()}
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
      "Room tile that fills itself from an area: light, temperature, humidity, thermostats, windows, covers, scenes and plants.",
    preview: true,
    documentationURL: "https://github.com/gbasedow/advanced-room-card",
  });
}

console.info(
  `%c ADVANCED-ROOM-CARD %c v${CARD_VERSION} `,
  "color: white; background: #03a9f4; font-weight: 700;",
  "color: #03a9f4; background: white; font-weight: 700;",
);
