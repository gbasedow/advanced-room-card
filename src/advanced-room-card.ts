import { LitElement, html, nothing, type PropertyValues, type TemplateResult } from "lit";
import { cardStyles } from "./styles";
import {
  COVER_SUPPORT_CLOSE,
  COVER_SUPPORT_OPEN,
  anyCoverOpen,
  anyLightOn,
  anyPlantProblem,
  anyClimateHeating,
  anyWindowOpen,
  computeAreaEntityIds,
  entityName,
  groupRoomEntities,
  isAvailable,
  readAreaSensor,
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

const CARD_VERSION = "1.1.0";
const CARD_TYPE = "advanced-room-card";
const TAP_MODES: TapMode[] = ["toggle", "list"];

type ElementKey = "light" | "temperature" | "humidity" | "window" | "cover" | "plant";

interface StatusItem {
  key: ElementKey;
  icon: string;
  /** CSS colour expression used when the item is highlighted. */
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
 * Colours: everything is derived from Home Assistant theme variables. Every
 * colour can additionally be overridden with an `--advanced-room-card-*`
 * variable in a theme or via card-mod.
 */
const COLORS = {
  light: "var(--advanced-room-card-light-color, var(--state-light-active-color, var(--amber-color, #ffc107)))",
  heating:
    "var(--advanced-room-card-heating-color, var(--state-climate-heat-color, var(--deep-orange-color, #ff6f22)))",
  windowOpen: "var(--advanced-room-card-window-open-color, var(--warning-color, #ffa600))",
  coverOpen: "var(--advanced-room-card-cover-open-color, var(--info-color, #039be5))",
  plantProblem: "var(--advanced-room-card-plant-problem-color, var(--error-color, #db4437))",
  plantOk: "var(--advanced-room-card-plant-ok-color, var(--success-color, #43a047))",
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
    language: string;
    room: RoomEntities;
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
    this._config = { ...config };
    this._idsMemo = undefined;
    this._roomMemo = undefined;
    this._dialog = undefined;
  }

  public getCardSize(): number {
    if (!this.hass || !this._config?.area) return 3;
    const room = this._room();
    const areaId = this._config.area;
    const hasStatus =
      room.lights.length ||
      readAreaSensor(this.hass, areaId, "temperature_entity_id") ||
      readAreaSensor(this.hass, areaId, "humidity_entity_id") ||
      room.windows.length ||
      room.covers.length ||
      room.plants.length;
    return 1 + (hasStatus ? 1 : 0) + (room.scenes.length ? 1 : 0);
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
    const changedState = (id: string | null | undefined) =>
      !!id && oldHass.states[id] !== hass.states[id];
    // The area sensors may live outside the area / be labelled, so they are
    // checked separately from the area entities.
    const area = hass.areas?.[this._config.area];
    if (changedState(area?.temperature_entity_id) || changedState(area?.humidity_entity_id)) {
      return true;
    }
    return this._areaEntityIds().some(changedState);
  }

  // ------------------------------------------------------------------ data

  /**
   * Entity IDs of the area (after label / hidden / disabled filtering).
   * Recomputed only when the registries, area or label change – this runs on
   * every hass update inside shouldUpdate, so it has to be cheap.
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
    this._roomMemo = undefined;
    return ids;
  }

  /**
   * Grouped entities. Grouping depends on the states as well (device_class is
   * a state attribute), so it is redone when the states object changes.
   */
  private _room(): RoomEntities {
    const hass = this.hass!;
    const ids = this._areaEntityIds();
    const language = languageOf(hass);
    const memo = this._roomMemo;
    if (memo && memo.ids === ids && memo.states === hass.states && memo.language === language) {
      return memo.room;
    }
    const room = groupRoomEntities(hass, ids);
    this._roomMemo = { ids, states: hass.states, language, room };
    return room;
  }

  // --------------------------------------------------------------- actions

  private _moreInfo(entityId: string): void {
    fireEvent(this, "hass-more-info", { entityId });
  }

  /** General tap principle: one entity → more-info, several → selection list. */
  private _detailOrList(entityIds: string[], titleKey: StringKey): void {
    if (!entityIds.length) return;
    if (entityIds.length === 1) {
      this._moreInfo(entityIds[0]);
      return;
    }
    this._dialog = { title: localize(this.hass, titleKey), entityIds };
  }

  private _haptic(): void {
    fireEvent(this, "haptic", "light");
  }

  private _toggleLights(room: RoomEntities): void {
    const hass = this.hass!;
    const available = room.lights.filter((id) => isAvailable(hass.states[id]));
    if (!available.length) return;
    const service = anyLightOn(hass, available) ? "turn_off" : "turn_on";
    this._haptic();
    void hass.callService("light", service, {}, { entity_id: available });
  }

  private _toggleCovers(room: RoomEntities): void {
    const hass = this.hass!;
    const available = room.covers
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
    void this.hass!.callService("scene", "turn_on", {}, { entity_id: entityId });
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

  private _statusItems(room: RoomEntities): StatusItem[] {
    const hass = this.hass!;
    const config = this._config!;
    const items: StatusItem[] = [];
    const t = (key: StringKey) => localize(hass, key);

    // 1. Light
    if (room.lights.length) {
      const on = anyLightOn(hass, room.lights);
      const toggle = (config.light_tap_action ?? "toggle") === "toggle";
      items.push({
        key: "light",
        icon: on ? "mdi:lightbulb-on" : "mdi:lightbulb-outline",
        color: COLORS.light,
        emphasis: on ? "active" : "none",
        label: t("light"),
        stateText: t(on ? "lights_on" : "lights_off"),
        holdEnabled: toggle,
        onTap: () =>
          toggle ? this._toggleLights(this._room()) : this._detailOrList(this._room().lights, "light"),
        onHold: () => this._detailOrList(this._room().lights, "light"),
      });
    }

    // 2. Temperature – sensor configured in the HA area settings only.
    const temperature = readAreaSensor(hass, config.area, "temperature_entity_id");
    if (temperature) {
      const heating = anyClimateHeating(hass, room.climates);
      const unit = temperature.unit ?? hass.config?.unit_system?.temperature ?? "°C";
      const value =
        temperature.value !== undefined ? `${this._formatNumber(temperature.value, 1)} ${unit}` : "–";
      const open = () => this._moreInfo(temperature.entityId);
      items.push({
        key: "temperature",
        icon: heating ? "mdi:radiator" : "mdi:thermometer",
        color: COLORS.heating,
        emphasis: heating ? "active" : "none",
        label: t("temperature"),
        stateText: heating ? `${value} · ${t("heating")}` : value,
        value,
        holdEnabled: false,
        onTap: open,
        onHold: open,
      });
    }

    // 3. Humidity – sensor configured in the HA area settings only, neutral.
    const humidity = readAreaSensor(hass, config.area, "humidity_entity_id");
    if (humidity) {
      const value = humidity.value !== undefined ? `${this._formatNumber(humidity.value, 0)} %` : "–";
      const open = () => this._moreInfo(humidity.entityId);
      items.push({
        key: "humidity",
        icon: "mdi:water-percent",
        emphasis: "none",
        label: t("humidity"),
        stateText: value,
        value,
        holdEnabled: false,
        onTap: open,
        onHold: open,
      });
    }

    // 4. Windows
    if (room.windows.length) {
      const open = anyWindowOpen(hass, room.windows);
      items.push({
        key: "window",
        icon: open ? "mdi:window-open-variant" : "mdi:window-closed-variant",
        color: COLORS.windowOpen,
        emphasis: open ? "active" : "none",
        label: t("window"),
        stateText: t(open ? "windows_open" : "windows_closed"),
        holdEnabled: false,
        onTap: () => this._detailOrList(this._room().windows, "window"),
        onHold: () => this._detailOrList(this._room().windows, "window"),
      });
    }

    // 5. Covers
    if (room.covers.length) {
      const open = anyCoverOpen(hass, room.covers);
      const toggle = (config.cover_tap_action ?? "toggle") === "toggle";
      items.push({
        key: "cover",
        icon: open ? "mdi:window-shutter-open" : "mdi:window-shutter",
        color: COLORS.coverOpen,
        emphasis: open ? "active" : "none",
        label: t("cover"),
        stateText: t(open ? "covers_open" : "covers_closed"),
        holdEnabled: toggle,
        onTap: () =>
          toggle ? this._toggleCovers(this._room()) : this._detailOrList(this._room().covers, "cover"),
        onHold: () => this._detailOrList(this._room().covers, "cover"),
      });
    }

    // 7. Plants (6. scenes are rendered in their own row)
    if (room.plants.length) {
      const problem = anyPlantProblem(hass, room.plants);
      items.push({
        key: "plant",
        icon: problem ? "mdi:flower-outline" : "mdi:flower",
        color: problem ? COLORS.plantProblem : COLORS.plantOk,
        emphasis: problem ? "active" : "tint",
        label: t("plant"),
        stateText: t(problem ? "plants_problem" : "plants_ok"),
        holdEnabled: false,
        onTap: () => this._detailOrList(this._room().plants, "plant"),
        onHold: () => this._detailOrList(this._room().plants, "plant"),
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
          const icon = (stateObj?.attributes.icon as string | undefined) || "mdi:palette";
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

    if (!this._config.area) {
      return html`<ha-card><div class="warning">${localize(hass, "no_area")}</div></ha-card>`;
    }

    const area = hass.areas?.[this._config.area];
    if (!area) {
      return html`<ha-card>
        <div class="warning">${localize(hass, "area_missing")}: ${this._config.area}</div>
      </ha-card>`;
    }

    const room = this._room();
    const items = this._statusItems(room);
    const title = this._config.name?.trim() || area.name;
    // Icon fallback chain: config.icon → area.icon → no icon.
    const icon = this._config.icon?.trim() || area.icon || undefined;

    return html`
      <ha-card>
        <div class="header">
          ${icon ? html`<ha-icon class="area-icon" .icon=${icon}></ha-icon>` : nothing}
          <span class="name">${title}</span>
        </div>
        ${items.length
          ? html`<div class="status">${items.map((item) => this._renderStatusItem(item))}</div>`
          : nothing}
        ${this._renderScenes(room.scenes)}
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
      "Room tile that fills itself from an area: light, temperature, windows, covers, scenes and plants.",
    preview: true,
    documentationURL: "https://github.com/gbasedow/advanced-room-card",
  });
}

console.info(
  `%c ADVANCED-ROOM-CARD %c v${CARD_VERSION} `,
  "color: white; background: #03a9f4; font-weight: 700;",
  "color: #03a9f4; background: white; font-weight: 700;",
);
