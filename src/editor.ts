import { LitElement, css, html, nothing, type TemplateResult } from "lit";
import { computeCssColor } from "./colors";
import { localize, localizeOptional, type StringKey } from "./localize";
import type { AdvancedRoomCardConfig, HomeAssistant, TapMode } from "./types";

const DEFAULT_TAP: TapMode = "toggle";

const STRING_FIELDS = [
  "label",
  "name",
  "icon",
  "heating_sensor",
  "extra_button_name",
  "extra_button_icon",
] as const;
const COLOR_FIELDS = [
  "icon_color",
  "background_color",
  "light_color",
  "climate_color",
  "window_color",
  "cover_color",
  "plant_color",
  "plant_background_color",
  "plant_problem_color",
] as const;
const SHOW_FIELDS = [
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
const TAP_FIELDS = ["light_tap_action", "cover_tap_action"] as const;

/** Manual entity lists with the entity-picker filter of each group. */
const ENTITY_FIELDS: Array<{ name: string; filter?: unknown }> = [
  { name: "light_entities", filter: [{ domain: "light" }, { domain: "switch" }] },
  { name: "temperature_entities", filter: { domain: "sensor", device_class: "temperature" } },
  { name: "humidity_entities", filter: { domain: "sensor", device_class: "humidity" } },
  { name: "power_entities", filter: { domain: "sensor", device_class: "power" } },
  { name: "climate_entities", filter: { domain: "climate" } },
  { name: "window_entities", filter: { domain: "binary_sensor" } },
  { name: "cover_entities", filter: { domain: "cover" } },
  { name: "scene_entities", filter: [{ domain: "scene" }, { domain: "script" }] },
  { name: "plant_entities", filter: { domain: "plant" } },
];
const LIST_FIELDS = [...ENTITY_FIELDS.map((f) => f.name), "extra_button_entities"];

/**
 * `ha-form` is part of the HA frontend but only loaded lazily. Creating the
 * editor of a built-in card makes sure it (and the selectors) are defined.
 */
async function ensureHaFormLoaded(): Promise<void> {
  if (customElements.get("ha-form")) return;
  try {
    const helpers = await window.loadCardHelpers?.();
    if (!helpers) return;
    const card = await helpers.createCardElement({ type: "entities", entities: [] });
    const ctor = card.constructor as unknown as { getConfigElement?: () => Promise<unknown> };
    await ctor.getConfigElement?.();
  } catch {
    // ignore – ha-form will be upgraded as soon as HA loads it
  }
}

const isEmpty = (v: unknown): boolean =>
  v === undefined ||
  v === null ||
  (typeof v === "string" && v.trim() === "") ||
  (Array.isArray(v) && v.length === 0);

export class AdvancedRoomCardEditor extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
  };

  public hass?: HomeAssistant;
  private _config?: AdvancedRoomCardConfig;

  public connectedCallback(): void {
    super.connectedCallback();
    void ensureHaFormLoaded();
  }

  public setConfig(config: AdvancedRoomCardConfig): void {
    this._config = { ...config };
  }

  private _t(key: StringKey): string {
    return localize(this.hass, key);
  }

  /**
   * Sections as `expandable` ha-form entries. `name: ""` + `flatten: true`
   * keep all values on the top level of the card config.
   */
  private _schema() {
    const tapOptions = [
      { value: "toggle", label: this._t("editor.toggle") },
      { value: "list", label: this._t("editor.list") },
    ];
    const color = { ui_color: { include_none: true } };
    const section = (
      titleKey: StringKey,
      icon: string,
      schema: unknown[],
      extra: Record<string, unknown> = {},
    ) => ({
      type: "expandable",
      name: "",
      flatten: true,
      title: this._t(titleKey),
      icon,
      schema,
      ...extra,
    });

    return [
      section(
        "editor.section.basics",
        "mdi:cog-outline",
        [
          { name: "area", required: true, selector: { area: {} } },
          { name: "label", selector: { label: {} } },
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} } },
          {
            type: "grid",
            name: "",
            schema: [
              { name: "icon_color", selector: color },
              { name: "background_color", selector: color },
            ],
          },
          { name: "show_tile_status", selector: { boolean: {} } },
        ],
        { expanded: true },
      ),
      section("editor.section.visibility", "mdi:eye-outline", [
        {
          type: "grid",
          name: "",
          schema: SHOW_FIELDS.map((name) => ({ name, selector: { boolean: {} } })),
        },
      ]),
      section("editor.section.tap", "mdi:gesture-tap", [
        ...TAP_FIELDS.map((name) => ({
          name,
          selector: { select: { mode: "dropdown", options: tapOptions } },
        })),
      ]),
      section("editor.section.colors", "mdi:palette-outline", [
        {
          type: "grid",
          name: "",
          schema: (
            [
              "light_color",
              "climate_color",
              "window_color",
              "cover_color",
              "plant_color",
              "plant_background_color",
              "plant_problem_color",
            ] as const
          ).map(
            (name) => ({ name, selector: color }),
          ),
        },
      ]),
      section(
        "editor.section.entities",
        "mdi:format-list-checks",
        ENTITY_FIELDS.map(({ name, filter }) => ({
          name,
          selector: { entity: { multiple: true, ...(filter ? { filter } : {}) } },
        })),
      ),
      section("editor.section.heating", "mdi:radiator", [
        { name: "heating_sensor", selector: { entity: { filter: { domain: "binary_sensor" } } } },
      ]),
      section("editor.section.extra", "mdi:dots-horizontal-circle-outline", [
        { name: "extra_button_entities", selector: { entity: { multiple: true } } },
        { name: "extra_button_name", selector: { text: {} } },
        { name: "extra_button_icon", selector: { icon: { placeholder: "mdi:dots-horizontal" } } },
      ]),
    ];
  }

  private _computeLabel = (schema: { name: string; title?: string }): string => {
    if (!schema.name) return schema.title ?? "";
    return localizeOptional(this.hass, `editor.${schema.name}`) ?? schema.name;
  };

  private _computeHelper = (schema: { name: string }): string | undefined => {
    if (!schema.name) return undefined;
    const specific = localizeOptional(this.hass, `editor.${schema.name}.helper`);
    if (specific) return specific;
    // Short reminder on every manual list without its own helper text.
    if (schema.name.endsWith("_entities") && schema.name !== "extra_button_entities") {
      return this._t("editor.entities.helper");
    }
    return undefined;
  };

  protected render(): TemplateResult | typeof nothing {
    if (!this.hass || !this._config) return nothing;
    const data: Record<string, unknown> = {
      light_tap_action: DEFAULT_TAP,
      cover_tap_action: DEFAULT_TAP,
      ...Object.fromEntries(SHOW_FIELDS.map((f) => [f, true])),
      show_tile_status: true,
      ...this._config,
    };
    return html`
      <ha-form
        .hass=${this.hass}
        .data=${data}
        .schema=${this._schema()}
        .computeLabel=${this._computeLabel}
        .computeHelper=${this._computeHelper}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `;
  }

  private _valueChanged(ev: CustomEvent<{ value: Record<string, unknown> }>): void {
    ev.stopPropagation();
    if (!this._config) return;
    const original = this._config as unknown as Record<string, unknown>;
    const config: Record<string, unknown> = {
      ...original,
      ...ev.detail.value,
      type: this._config.type,
    };

    // Keep the YAML minimal: drop empty values and untouched defaults.
    for (const field of [...STRING_FIELDS, ...LIST_FIELDS]) {
      if (isEmpty(config[field])) delete config[field];
    }
    for (const field of COLOR_FIELDS) {
      if (computeCssColor(config[field]) === undefined) delete config[field];
    }
    for (const field of [...SHOW_FIELDS, "show_tile_status"]) {
      if (config[field] === true && !(field in original)) delete config[field];
      if (config[field] === undefined || config[field] === null) delete config[field];
    }
    for (const field of TAP_FIELDS) {
      if (config[field] === DEFAULT_TAP && !(field in original)) delete config[field];
      if (isEmpty(config[field])) delete config[field];
    }
    if (config.area === undefined || config.area === null) config.area = "";

    this._config = config as unknown as AdvancedRoomCardConfig;
    this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config },
        bubbles: true,
        composed: true,
      }),
    );
  }

  static styles = css`
    :host {
      display: block;
    }
  `;
}

if (!customElements.get("advanced-room-card-editor")) {
  customElements.define("advanced-room-card-editor", AdvancedRoomCardEditor);
}
