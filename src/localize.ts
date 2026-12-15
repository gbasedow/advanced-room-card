import type { HomeAssistant } from "./types";

const EN = {
  light: "Light",
  temperature: "Temperature",
  humidity: "Humidity",
  power: "Power",
  climate: "Thermostats",
  tile_climate: "Thermostat",
  tile_cover: "Cover",
  state_on: "On",
  state_off: "Off",
  state_open: "Open",
  state_closed: "Closed",
  state_ok: "OK",
  state_problem: "Problem",
  count_on: "{n}/{total} on",
  count_open: "{n}/{total} open",
  count_problem: "{n}/{total} problem",
  window: "Windows",
  cover: "Covers",
  scenes: "Scenes",
  plant: "Plants",
  extra_default: "More",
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
  details: "Details",
  tap_toggles_single: "Tap toggles individually.",
  all_on: "All on",
  all_off: "All off",
  all_open: "All open",
  all_close: "All closed",

  // editor: sections
  "editor.section.basics": "Basic settings",
  "editor.section.visibility": "Show elements",
  "editor.section.tap": "Tap behaviour",
  "editor.section.colors": "Colours",
  "editor.section.entities": "Manual entities",
  "editor.section.extra": "More entities button",
  "editor.section.heating": "Thermostat condition",
  // editor: basics
  "editor.area": "Area",
  "editor.label": "Label for excluded entities",
  "editor.label.helper":
    "Entities of the area with this label are excluded from the automatic detection. Manually selected entity lists are not affected.",
  "editor.name": "Name",
  "editor.name.helper": "Empty: name of the area.",
  "editor.icon": "Icon",
  "editor.icon.helper": "Empty: icon of the area. If that is empty too, no icon is shown.",
  "editor.icon_color": "Icon colour",
  "editor.icon_color.helper": "Colour of the header icon and its round background. Empty: theme primary colour.",
  "editor.background_color": "Card background colour",
  "editor.background_color.helper": "Empty: theme card background.",
  "editor.show_tile_status": "Show status line in tiles",
  "editor.show_tile_status.helper":
    "Adds a short status (e.g. “On”, “Closed”, “2/3 on”, target temperature) below the label of the large tiles.",
  "editor.heating_sensor": "Heating mode",
  "editor.heating_sensor.helper":
    "Optional binary sensor. While it is off, the thermostat tile is hidden; while it is on (or if none is set) the tile is shown normally.",
  "editor.show_power": "Power",
  "editor.power_entities": "Power sensors",
  "editor.power_entities.helper":
    "Replaces the automatic sum of all power sensors of the area. The chip shows the sum in watt.",
  // editor: visibility
  "editor.show_light": "Light",
  "editor.show_temperature": "Temperature",
  "editor.show_humidity": "Humidity",
  "editor.show_climate": "Thermostats",
  "editor.show_window": "Windows",
  "editor.show_cover": "Covers",
  "editor.show_scenes": "Scenes",
  "editor.show_plants": "Plants",
  // editor: tap
  "editor.light_tap_action": "Light tap action",
  "editor.light_tap_action.helper":
    "Toggle: a tap switches all lights together, long press or double click opens the details.",
  "editor.cover_tap_action": "Cover tap action",
  "editor.cover_tap_action.helper":
    "Toggle: a tap opens or closes all covers together, long press or double click opens the details.",
  "editor.toggle": "Toggle all",
  "editor.list": "Details / selection list",
  // editor: colours
  "editor.light_color": "Light colour",
  "editor.light_color.helper": "Replaces the colour shown while a light is on.",
  "editor.climate_color": "Thermostat colour",
  "editor.climate_color.helper": "Fixed colour; replaces the orange highlight (thermostat not off).",
  "editor.window_color": "Window colour",
  "editor.window_color.helper": "Colour while at least one window is open. Closed windows always stay neutral.",
  "editor.cover_color": "Cover colour",
  "editor.cover_color.helper": "Replaces the blue shown while a cover is open.",
  "editor.plant_color": "Plant colour",
  "editor.plant_color.helper": "Fixed icon / text colour; replaces the green and the warning colour.",
  "editor.plant_background_color": "Plant background",
  "editor.plant_background_color.helper":
    "Background of the plant tile while all plants are OK. Empty: green of the theme.",
  "editor.plant_problem_color": "Plant problem background",
  "editor.plant_problem_color.helper":
    "Background of the plant tile while at least one plant reports a problem (replaces the plant background). Empty: error colour of the theme.",
  // editor: manual entities
  "editor.entities.helper":
    "If entities are selected here, they completely replace the automatic detection for this element. The label filter does not apply to them.",
  "editor.light_entities": "Lights",
  "editor.temperature_entities": "Temperature sensors",
  "editor.temperature_entities.helper":
    "Replaces the temperature sensor of the area settings. Several sensors: mean value, tap opens a list.",
  "editor.humidity_entities": "Humidity sensors",
  "editor.humidity_entities.helper":
    "Replaces the humidity sensor of the area settings. Several sensors: mean value, tap opens a list.",
  "editor.climate_entities": "Thermostats",
  "editor.window_entities": "Windows",
  "editor.cover_entities": "Covers",
  "editor.scene_entities": "Scenes",
  "editor.plant_entities": "Plants",
  // editor: extra button
  "editor.extra_button_entities": "Entities",
  "editor.extra_button_entities.helper":
    "The button only appears if at least one entity is selected. A tap always opens a selection list.",
  "editor.extra_button_name": "Name",
  "editor.extra_button_name.helper": "Empty: “More”.",
  "editor.extra_button_icon": "Icon",
  "editor.extra_button_icon.helper": "Empty: mdi:dots-horizontal.",
};

export type StringKey = keyof typeof EN;

const DE: Record<StringKey, string> = {
  light: "Licht",
  temperature: "Temperatur",
  humidity: "Luftfeuchtigkeit",
  power: "Leistung",
  climate: "Thermostate",
  tile_climate: "Thermostat",
  tile_cover: "Rollladen",
  state_on: "An",
  state_off: "Aus",
  state_open: "Offen",
  state_closed: "Geschlossen",
  state_ok: "OK",
  state_problem: "Problem",
  count_on: "{n}/{total} an",
  count_open: "{n}/{total} offen",
  count_problem: "{n}/{total} Problem",
  window: "Fenster",
  cover: "Rollläden",
  scenes: "Szenen",
  plant: "Pflanzen",
  extra_default: "Weitere",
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
  details: "Details",
  tap_toggles_single: "Antippen schaltet einzeln.",
  all_on: "Alle an",
  all_off: "Alles aus",
  all_open: "Alle auf",
  all_close: "Alle zu",

  "editor.section.basics": "Grundeinstellungen",
  "editor.section.visibility": "Elemente anzeigen",
  "editor.section.tap": "Tipp-Verhalten",
  "editor.section.colors": "Farben",
  "editor.section.entities": "Manuelle Entitäten",
  "editor.section.extra": "Button „Weitere Entitäten“",
  "editor.section.heating": "Thermostat-Bedingung",
  "editor.area": "Bereich",
  "editor.label": "Label für ausgeschlossene Entitäten",
  "editor.label.helper":
    "So gekennzeichnete Entitäten des Bereichs werden von der automatischen Ermittlung ausgeschlossen. Manuell gesetzte Entitäten-Listen sind davon nicht betroffen.",
  "editor.name": "Name",
  "editor.name.helper": "Leer: Name des Bereichs.",
  "editor.icon": "Icon",
  "editor.icon.helper": "Leer: Icon des Bereichs. Ist auch das leer, wird kein Icon angezeigt.",
  "editor.icon_color": "Icon-Farbe",
  "editor.icon_color.helper":
    "Farbe des Kopf-Icons und seiner runden Hintergrundfläche. Leer: Primärfarbe des Themes.",
  "editor.background_color": "Hintergrundfarbe der Karte",
  "editor.background_color.helper": "Leer: Kartenhintergrund des Themes.",
  "editor.show_tile_status": "Statuszeile in Kacheln anzeigen",
  "editor.show_tile_status.helper":
    "Zeigt unter der Beschriftung der großen Kacheln einen kurzen Status (z. B. „An“, „Geschlossen“, „2/3 an“, Solltemperatur).",
  "editor.heating_sensor": "Heizbetrieb",
  "editor.heating_sensor.helper":
    "Optionaler Binärsensor. Ist er aus, wird die Thermostat-Kachel ausgeblendet; ist er an (oder nicht gesetzt), erscheint sie normal.",
  "editor.show_power": "Leistung",
  "editor.power_entities": "Leistungssensoren",
  "editor.power_entities.helper":
    "Ersetzt die automatische Summe aller Leistungssensoren des Bereichs. Der Chip zeigt die Summe in Watt.",
  "editor.show_light": "Licht",
  "editor.show_temperature": "Temperatur",
  "editor.show_humidity": "Luftfeuchtigkeit",
  "editor.show_climate": "Thermostate",
  "editor.show_window": "Fenster",
  "editor.show_cover": "Rollläden",
  "editor.show_scenes": "Szenen",
  "editor.show_plants": "Pflanzen",
  "editor.light_tap_action": "Tipp-Aktion Licht",
  "editor.light_tap_action.helper":
    "Umschalten: Ein Tipp schaltet alle Lichter gemeinsam, langes Drücken oder Doppelklick öffnet die Details.",
  "editor.cover_tap_action": "Tipp-Aktion Rollladen",
  "editor.cover_tap_action.helper":
    "Umschalten: Ein Tipp fährt alle Rollläden gemeinsam auf oder zu, langes Drücken oder Doppelklick öffnet die Details.",
  "editor.toggle": "Alle umschalten",
  "editor.list": "Details / Auswahlliste",
  "editor.light_color": "Farbe Licht",
  "editor.light_color.helper": "Ersetzt die Farbe, solange ein Licht an ist.",
  "editor.climate_color": "Farbe Thermostate",
  "editor.climate_color.helper": "Feste Farbe; ersetzt auch die orange Hervorhebung (Thermostat nicht aus).",
  "editor.window_color": "Farbe Fenster",
  "editor.window_color.helper": "Farbe, solange mindestens ein Fenster offen ist. Geschlossen bleibt immer neutral.",
  "editor.cover_color": "Farbe Rollladen",
  "editor.cover_color.helper": "Ersetzt das Blau, solange ein Rollladen offen ist.",
  "editor.plant_color": "Farbe Pflanzen",
  "editor.plant_color.helper": "Feste Icon-/Textfarbe; ersetzt Grün und Warnfarbe.",
  "editor.plant_background_color": "Hintergrund Pflanzen",
  "editor.plant_background_color.helper":
    "Hintergrund der Pflanzen-Kachel, solange alle Pflanzen in Ordnung sind. Leer: Grün des Themes.",
  "editor.plant_problem_color": "Hintergrund bei Pflanzenproblem",
  "editor.plant_problem_color.helper":
    "Hintergrund der Pflanzen-Kachel, solange mindestens eine Pflanze ein Problem meldet (ersetzt dann den Pflanzen-Hintergrund). Leer: Fehlerfarbe des Themes.",
  "editor.entities.helper":
    "Sind hier Entitäten ausgewählt, ersetzen sie die automatische Ermittlung für dieses Element vollständig. Der Label-Filter wirkt nicht auf sie.",
  "editor.light_entities": "Lichter",
  "editor.temperature_entities": "Temperatursensoren",
  "editor.temperature_entities.helper":
    "Ersetzt den Temperatursensor aus den Bereichseinstellungen. Mehrere Sensoren: Mittelwert, Tipp öffnet eine Liste.",
  "editor.humidity_entities": "Luftfeuchtigkeitssensoren",
  "editor.humidity_entities.helper":
    "Ersetzt den Luftfeuchtigkeitssensor aus den Bereichseinstellungen. Mehrere Sensoren: Mittelwert, Tipp öffnet eine Liste.",
  "editor.climate_entities": "Thermostate",
  "editor.window_entities": "Fenster",
  "editor.cover_entities": "Rollläden",
  "editor.scene_entities": "Szenen",
  "editor.plant_entities": "Pflanzen",
  "editor.extra_button_entities": "Entitäten",
  "editor.extra_button_entities.helper":
    "Der Button erscheint nur, wenn mindestens eine Entität ausgewählt ist. Ein Tipp öffnet immer eine Auswahlliste.",
  "editor.extra_button_name": "Name",
  "editor.extra_button_name.helper": "Leer: „Weitere“.",
  "editor.extra_button_icon": "Icon",
  "editor.extra_button_icon.helper": "Leer: mdi:dots-horizontal.",
};

const STRINGS: Record<string, Record<StringKey, string>> = { en: EN, de: DE };

export const languageOf = (hass?: HomeAssistant): string =>
  hass?.locale?.language ?? hass?.language ?? "en";

export function localize(hass: HomeAssistant | undefined, key: StringKey): string {
  const lang = languageOf(hass).split("-")[0];
  const table = STRINGS[lang] ?? EN;
  return table[key] ?? EN[key];
}

/** Like `localize`, but returns `undefined` for unknown keys (editor helpers). */
export function localizeOptional(hass: HomeAssistant | undefined, key: string): string | undefined {
  const lang = languageOf(hass).split("-")[0];
  const table = (STRINGS[lang] ?? EN) as Record<string, string>;
  return table[key] ?? (EN as Record<string, string>)[key];
}
