# Startprompt – Runde 3 (Claude Code)

Lies zuerst `SPEC.md` (aktueller Stand, Runde 3) und `CLAUDE.md` in diesem
Repository. Die Karte existiert bereits (Runde 1 + Runde 2 sind umgesetzt
und gemerged). Dieser Prompt beschreibt **nur die Änderungen** gegenüber dem
aktuellen Stand – kein Rebuild von Grund auf.

## Was zu tun ist

### 1. Kopfbereich: großes Icon mit farbiger Fläche
- Das Icon vor dem Kartentitel (`config.icon` → `area.icon` → kein Icon)
  wird deutlich größer dargestellt, auf einer runden/abgerundeten farbigen
  Fläche (ähnlich einer Area-Card-Kachel): Hintergrundfläche = Primärfarbe
  des Themes (`var(--primary-color)`) in stark reduzierter Deckkraft, Icon
  selbst in voller Primärfarbe.
- Neues Config-Feld `icon_color` (optional): überschreibt sowohl Icon- als
  auch Flächenfarbe (Fläche dann dieselbe Farbe mit reduzierter Deckkraft).
- Siehe SPEC.md Abschnitt „Darstellung Kopfbereich“ und „Technische
  Hinweise“.

### 2. Neues Element: Thermostate (`climate.*`)
- Eigenes Symbol, unabhängig von der Temperaturanzeige. Siehe SPEC.md
  Abschnitt „Thermostate“.
- Zeigt die Solltemperatur, färbt sich orange bei aktivem Heizen
  (`hvac_action: heating`), bzw. `climate_color` falls gesetzt.
- Tap-Prinzip: ein Thermostat → Detaildialog; mehrere → Auswahlliste.
- Neue Config-Felder: `show_climate` (bool, Standard `true`),
  `climate_entities` (string[], manueller Override), `climate_color`.
- Position in der festen Reihenfolge: nach Luftfeuchtigkeit, vor Fenster.
- Die Heiz-Hervorhebung der Temperatur-Anzeige bleibt wie bisher bestehen
  und nutzt weiterhin die Thermostate der Gruppe (siehe SPEC.md Abschnitt
  „Temperatur“).

### 3. Manuelle Entitäten-Overrides je Element
- Neue Config-Felder (alle optional, `string[]`): `light_entities`,
  `climate_entities`, `temperature_entities`, `humidity_entities`,
  `window_entities`, `cover_entities`, `scene_entities`, `plant_entities`.
- Ist die Liste für ein Element nicht-leer, ersetzt sie die automatische
  Bereichs-/Label-Ermittlung für dieses eine Element vollständig (Details
  und Tap-Verhalten bei mehreren Temperatur-/Luftfeuchtigkeit-Entitäten:
  siehe SPEC.md Abschnitte „Manuelle Entitäten-Overrides“, „Temperatur“,
  „Luftfeuchtigkeit“).
- Der Label-Filter wirkt dabei **nur** auf automatisch ermittelte
  Entitäten, nie auf manuell gesetzte.

### 4. Elemente ein-/ausblenden
- Neue Config-Felder (bool, Standard `true` je Element):
  `show_light`, `show_temperature`, `show_humidity`, `show_climate`,
  `show_window`, `show_cover`, `show_scenes`, `show_plants`.
- Ist ein Schalter aus, wird das Element nie gerendert, unabhängig von
  vorhandenen Entitäten.

### 5. Farbauswahl pro Symbol
- Neue Config-Felder (string, Farbwert/-token, optional):
  `light_color`, `climate_color`, `window_color`, `cover_color`,
  `plant_color`, `icon_color`.
- Gesetzt → ersetzt die zustandsabhängige Standardfarbe des jeweiligen
  Symbols vollständig (inkl. evtl. Warnzustände, siehe SPEC.md je
  Abschnitt). Nicht gesetzt → bisheriges Verhalten (Theme-Variablen,
  Zustandslogik).
- Temperatur, Luftfeuchtigkeit, Szenen bleiben ohne Farbwähler (SPEC.md
  Abschnitt „Farbauswahl pro Symbol“).

### 6. Kartenhintergrund
- Neues Config-Feld `background_color` (optional): überschreibt den
  Karten-Hintergrund (`--ha-card-background`/Theme-Standard).

### 7. Button „Weitere Entitäten“
- Neue Config-Felder: `extra_button_entities` (string[]), `extra_button_name`
  (string, Standard „Weitere“), `extra_button_icon` (string, Standard
  `mdi:dots-horizontal`).
- Erscheint nur, wenn `extra_button_entities` nicht leer ist, als letztes
  Element in der Symbolzeile (nach Pflanzen).
- Tipp öffnet immer eine Auswahlliste der konfigurierten Entitäten (auch bei
  nur einer Entität); Tippen auf einen Eintrag öffnet dessen Detaildialog.
- Keine automatische Ermittlung, kein Label-Filter.

### 8. Editor überarbeiten
- `src/editor.ts` komplett neu gliedern (siehe SPEC.md Abschnitt „Visueller
  Editor“): Grundeinstellungen, Elemente anzeigen (8 Schalter), Tap-
  Verhalten, Farben, Manuelle Entitäten (Entity-Picker mit
  `multiple: true` je Gruppe), Weitere Entitäten.
- Jedes Feld bekommt eine klare `label` und, wo sinnvoll, einen kurzen
  Hilfetext (`helper_text`/`description`), insbesondere beim Label-Filter
  (nur automatische Entitäten) und bei den manuellen Entitäten-Listen
  (ersetzen die Automatik komplett).
- Übersichtliche Gruppierung, z. B. über `ha-expansion-panel` oder
  `ha-form`-Sections, damit der Editor trotz der vielen neuen Felder
  bedienbar bleibt.

## Betroffene Dateien (voraussichtlich)

- `src/types.ts` – neue Config-Felder in `AdvancedRoomCardConfig`.
- `src/data.ts` – Override-Logik je Gruppe (Liste gesetzt? → verwenden,
  sonst automatische Ermittlung), Climate-Gruppe als eigenständige
  `RoomEntities`-Gruppe statt nur Fallback/Heiz-Hervorhebung,
  Mittelwert-Logik für mehrere Temperatur-/Luftfeuchtigkeit-Entitäten.
- `src/advanced-room-card.ts` – neues Thermostat-Element, neuer „Weitere
  Entitäten“-Button, `show_*`-Schalter, Farb-Overrides, großes Kopf-Icon mit
  farbiger Fläche, Kartenhintergrund-Override.
- `src/editor.ts` – komplette Überarbeitung wie oben beschrieben.
- `src/localize.ts` – neue Strings (de/en) für Thermostate, Weitere
  Entitäten, Editor-Beschriftungen/Hilfetexte.
- `README.md` – Konfigurationstabelle aktualisieren.

## Abschluss

Wie gewohnt: `npm run build` ausführen, auf offensichtliche Fehler prüfen,
alles in einem sinnvollen Commit (oder wenigen Commits) committen.
