import type { HomeAssistant } from "./types";

const STRINGS = {
  en: {
    light: "Light",
    temperature: "Temperature",
    humidity: "Humidity",
    window: "Windows",
    cover: "Covers",
    scenes: "Scenes",
    plant: "Plants",
    lights_on: "At least one light is on",
    lights_off: "All lights are off",
    heating: "Heating",
    windows_open: "At least one window is open",
    windows_closed: "All windows are closed",
    covers_open: "At least one cover is open",
    covers_closed: "All covers are closed",
    plants_problem: "At least one plant reports a problem",
    plants_ok: "All plants are fine",
    area_missing: "Area not found",
    no_area: "Please select an area",
    close: "Close",
    choose: "Choose entity",
    // editor
    "editor.area": "Area",
    "editor.label": "Hide entities with label",
    "editor.name": "Name (optional, defaults to the area name)",
    "editor.icon": "Icon (optional, defaults to the area icon)",
    "editor.light_tap_action": "Light tap action",
    "editor.cover_tap_action": "Cover tap action",
    "editor.toggle": "Toggle all",
    "editor.list": "Details / selection list",
  },
  de: {
    light: "Licht",
    temperature: "Temperatur",
    humidity: "Luftfeuchtigkeit",
    window: "Fenster",
    cover: "Rollläden",
    scenes: "Szenen",
    plant: "Pflanzen",
    lights_on: "Mindestens ein Licht ist an",
    lights_off: "Alle Lichter sind aus",
    heating: "Heizt",
    windows_open: "Mindestens ein Fenster ist offen",
    windows_closed: "Alle Fenster sind geschlossen",
    covers_open: "Mindestens ein Rollladen ist offen",
    covers_closed: "Alle Rollläden sind geschlossen",
    plants_problem: "Mindestens eine Pflanze meldet ein Problem",
    plants_ok: "Allen Pflanzen geht es gut",
    area_missing: "Bereich nicht gefunden",
    no_area: "Bitte einen Bereich auswählen",
    close: "Schließen",
    choose: "Entität auswählen",
    "editor.area": "Bereich",
    "editor.label": "Entitäten mit diesem Label ausblenden",
    "editor.name": "Name (optional, sonst Bereichsname)",
    "editor.icon": "Icon (optional, sonst Bereichs-Icon)",
    "editor.light_tap_action": "Tipp-Aktion Licht",
    "editor.cover_tap_action": "Tipp-Aktion Rollladen",
    "editor.toggle": "Alle umschalten",
    "editor.list": "Details / Auswahlliste",
  },
} as const;

export type StringKey = keyof (typeof STRINGS)["en"];

export const languageOf = (hass?: HomeAssistant): string =>
  hass?.locale?.language ?? hass?.language ?? "en";

export function localize(hass: HomeAssistant | undefined, key: StringKey): string {
  const lang = languageOf(hass).split("-")[0];
  const table = (STRINGS as Record<string, Record<StringKey, string>>)[lang] ?? STRINGS.en;
  return table[key] ?? STRINGS.en[key];
}
