import { LitElement, css, html, nothing, type TemplateResult } from "lit";
import { localize, type StringKey } from "./localize";
import type { AdvancedRoomCardConfig, HomeAssistant, TapMode } from "./types";

type FieldName = "area" | "label" | "name" | "icon" | "light_tap_action" | "cover_tap_action";

const OPTIONAL_FIELDS: FieldName[] = ["label", "name", "icon"];
const TAP_FIELDS = ["light_tap_action", "cover_tap_action"] as const;
const DEFAULT_TAP: TapMode = "toggle";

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

  private _schema() {
    const tapOptions = [
      { value: "toggle", label: localize(this.hass, "editor.toggle") },
      { value: "list", label: localize(this.hass, "editor.list") },
    ];
    return [
      { name: "area", required: true, selector: { area: {} } },
      { name: "label", selector: { label: {} } },
      { name: "name", selector: { text: {} } },
      { name: "icon", selector: { icon: {} } },
      {
        type: "grid",
        name: "",
        schema: [
          {
            name: "light_tap_action",
            selector: { select: { mode: "dropdown", options: tapOptions } },
          },
          {
            name: "cover_tap_action",
            selector: { select: { mode: "dropdown", options: tapOptions } },
          },
        ],
      },
    ];
  }

  private _computeLabel = (schema: { name: string }): string =>
    schema.name ? localize(this.hass, `editor.${schema.name}` as StringKey) : "";

  protected render(): TemplateResult | typeof nothing {
    if (!this.hass || !this._config) return nothing;
    const data = {
      light_tap_action: DEFAULT_TAP,
      cover_tap_action: DEFAULT_TAP,
      ...this._config,
    };
    return html`
      <ha-form
        .hass=${this.hass}
        .data=${data}
        .schema=${this._schema()}
        .computeLabel=${this._computeLabel}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `;
  }

  private _valueChanged(ev: CustomEvent<{ value: Record<string, unknown> }>): void {
    ev.stopPropagation();
    if (!this._config) return;
    const value = { ...ev.detail.value };
    const config: Record<string, unknown> = { ...this._config, ...value, type: this._config.type };

    // Remove empty optional fields so the YAML stays minimal.
    for (const field of OPTIONAL_FIELDS) {
      const v = config[field];
      if (v === undefined || v === null || (typeof v === "string" && v.trim() === "")) {
        delete config[field];
      }
    }
    // Default tap actions are only written if they were configured before.
    for (const field of TAP_FIELDS) {
      if (config[field] === DEFAULT_TAP && !(field in this._config)) delete config[field];
      if (config[field] === undefined || config[field] === null || config[field] === "") {
        delete config[field];
      }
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
