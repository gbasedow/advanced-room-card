# Advanced Room Card

Eine Home-Assistant-Lovelace-Custom-Card im Raumkachel-Stil, die sich allein
durch Angabe eines **Bereichs (Area)** automatisch mit den passenden
Entitäten füllt: Licht, Temperatur, Luftfeuchtigkeit, Thermostate, Fenster,
Rollläden, Szenen und Pflanzen. Jedes Element lässt sich zusätzlich manuell
mit Entitäten belegen, ausblenden und individuell einfärben.

```yaml
type: custom:advanced-room-card
area: wohnzimmer
```

Die vollständige Spezifikation steht in [`SPEC.md`](SPEC.md).

## Funktionen

Im Kopf steht ein großes Icon auf einer runden, leicht eingefärbten Fläche
(Primärfarbe des Themes bzw. `icon_color`) neben dem Bereichsnamen. Darunter
folgen die Status-Symbole und, falls vorhanden, eine Zeile mit Szenen-Buttons.

| Element | Quelle (ohne manuelle Liste) | Anzeige | Tipp |
|---|---|---|---|
| Licht | `light.*` | farbig, sobald mindestens ein Licht an ist | `toggle`: alle Lichter gemeinsam an/aus; langes Drücken oder Doppelklick → Detail/Auswahl. `list`: Detail/Auswahl |
| Temperatur | Temperatursensor aus den Bereichseinstellungen (`area.temperature_entity_id`) | Wert (bei mehreren manuellen Sensoren Mittelwert); Orange, sobald ein Thermostat der Thermostat-Gruppe heizt | eine Quelle → Detaildialog, mehrere → Auswahl |
| Luftfeuchtigkeit | Luftfeuchtigkeitssensor aus den Bereichseinstellungen (`area.humidity_entity_id`) | Wert in Prozent (bei mehreren Mittelwert), neutral | eine Quelle → Detaildialog, mehrere → Auswahl |
| Thermostate | `climate.*` | Solltemperatur; Orange, solange ein Thermostat heizt (`hvac_action: heating`) | Detail/Auswahl |
| Fenster | `binary_sensor` mit `device_class: window` | Warnfarbe, sobald mindestens eines offen ist | Detail/Auswahl |
| Rollladen | `cover.*` | Blau, sobald mindestens einer nicht ganz geschlossen ist | `toggle`: alle auf bzw. alle zu; langes Drücken oder Doppelklick → Detail/Auswahl. `list`: Detail/Auswahl |
| Szenen | `scene.*` | eigene Schaltflächen in einer zweiten Zeile | aktiviert die Szene (`scene.turn_on`) |
| Pflanzen | `plant.*` | Warnfarbe bei Zustand `problem`, sonst grün | Detail/Auswahl |
| Weitere Entitäten | nur `extra_button_entities` | frei wählbares Icon | immer Auswahlliste |

**Detail/Auswahl** heißt: Bei genau einer Entität öffnet sich direkt deren
Detaildialog (more-info), bei mehreren eine Auswahlliste, aus der man die
gewünschte Entität öffnet.

Temperatur und Luftfeuchtigkeit nutzen ohne manuelle Liste den Sensor, der in
Home Assistant unter **Einstellungen → Bereiche → (Bereich) → Bereich
bearbeiten** hinterlegt ist. Ist dort keiner hinterlegt, fehlt das Element.

Elemente ohne Entitäten werden weggelassen. Die Reihenfolge ist fest: Licht,
Temperatur, Luftfeuchtigkeit, Thermostate, Fenster, Rollladen, Pflanzen,
„Weitere Entitäten“ (Szenen in eigener Zeile).

In einer Sections-Ansicht belegt die Karte standardmäßig die volle Breite
(12 Spalten). Über eigene `grid_options` lässt sie sich verkleinern.

## Konfiguration

Die Karte hat einen visuellen Editor mit den Abschnitten Grundeinstellungen,
Elemente anzeigen, Tipp-Verhalten, Farben, Manuelle Entitäten und Weitere
Entitäten – YAML ist nicht nötig.

### Grundeinstellungen

| Feld | Pflicht | Standard | Beschreibung |
|---|---|---|---|
| `area` | ja | – | Area-ID, deren Entitäten angezeigt werden |
| `label` | nein | – | Label-ID; **automatisch ermittelte** Entitäten mit diesem Label werden ausgeblendet. Manuell gesetzte Entitäten werden immer angezeigt |
| `name` | nein | Bereichsname | Überschreibt den Kartentitel |
| `icon` | nein | Bereichs-Icon | Großes Icon neben dem Titel; leer → Icon des Bereichs, ist auch das leer → kein Icon |
| `icon_color` | nein | Primärfarbe | Farbe des Kopf-Icons; die runde Fläche dahinter nutzt dieselbe Farbe stark abgeschwächt |
| `background_color` | nein | Theme | Hintergrundfarbe der gesamten Karte |
| `light_tap_action` | nein | `toggle` | `toggle` oder `list` |
| `cover_tap_action` | nein | `toggle` | `toggle` oder `list` |

### Elemente ein-/ausblenden

`show_light`, `show_temperature`, `show_humidity`, `show_climate`,
`show_window`, `show_cover`, `show_scenes`, `show_plants` – jeweils
`true` (Standard) oder `false`. Bei `false` erscheint das Element nie, auch
wenn Entitäten vorhanden sind.

### Manuelle Entitäten

`light_entities`, `temperature_entities`, `humidity_entities`,
`climate_entities`, `window_entities`, `cover_entities`, `scene_entities`,
`plant_entities` – jeweils eine Liste von Entitäts-IDs. Eine nicht leere
Liste **ersetzt die automatische Ermittlung dieses einen Elements
vollständig** (bei Temperatur/Luftfeuchtigkeit den Sensor aus den
Bereichseinstellungen). Die Einträge werden in der angegebenen Reihenfolge
verwendet; der Label-Filter wirkt nicht auf sie. Entitäten ohne Zustand
(z. B. gelöscht) werden übersprungen.

### Farben

`light_color`, `climate_color`, `window_color`, `cover_color`,
`plant_color`, `icon_color`, `background_color`. Erlaubt sind die
Theme-Farbnamen des Farbwählers im Editor (z. B. `red`, `amber`, `primary`
→ `var(--red-color)` usw.) sowie jede CSS-Farbe in YAML (z. B. `"#ff8800"`
oder `rgb(255, 136, 0)`). Ohne Angabe gelten die zustandsabhängigen
Theme-Farben. Temperatur, Luftfeuchtigkeit und Szenen haben keinen
Farbwähler.

### Button „Weitere Entitäten“

| Feld | Standard | Beschreibung |
|---|---|---|
| `extra_button_entities` | – | Liste von Entitäts-IDs; leer → kein Button |
| `extra_button_name` | „Weitere“ | Beschriftung (Tooltip, Titel der Auswahlliste) |
| `extra_button_icon` | `mdi:dots-horizontal` | Icon des Buttons |

Beispiel:

```yaml
type: custom:advanced-room-card
area: buero
label: nicht_auf_raumkarte
icon: mdi:desk
icon_color: teal
light_tap_action: toggle
cover_tap_action: list
show_plants: false
temperature_entities:
  - sensor.buero_temperatur_fenster
  - sensor.buero_temperatur_tuer
light_color: amber
extra_button_entities:
  - sensor.buero_co2
  - switch.buero_drucker
extra_button_name: Sonstiges
```

## Installation

### HACS (Home-Assistant-Marketplace)

1. HACS öffnen → Menü (⋮) → **Benutzerdefinierte Repositories**.
2. Repository-URL `https://github.com/gbasedow/advanced-room-card` eintragen,
   Typ **Dashboard** wählen und hinzufügen.
3. „Advanced Room Card“ in HACS suchen, **Herunterladen** wählen.
4. HACS legt die Dashboard-Ressource automatisch an. Browser neu laden
   (ggf. Cache leeren).

### Manuell als Dashboard-Ressource

1. `dist/advanced-room-card.js` herunterladen und nach
   `<config>/www/advanced-room-card.js` kopieren.
2. In Home Assistant: **Einstellungen → Dashboards → ⋮ → Ressourcen →
   Ressource hinzufügen**
   - URL: `/local/advanced-room-card.js`
   - Typ: **JavaScript-Modul**
   (Der Menüpunkt „Ressourcen“ erscheint nur bei aktiviertem
   Erweiterten Modus im Benutzerprofil.)
3. Browser neu laden. Die Karte erscheint dann in der Kartenauswahl als
   „Advanced Room Card“.

Alternativ in YAML (Dashboard im YAML-Modus):

```yaml
lovelace:
  resources:
    - url: /local/advanced-room-card.js
      type: module
```

Nach einem Update die URL mit einem Versionsparameter versehen
(`/local/advanced-room-card.js?v=1.2.0`), damit der Browser-Cache die neue
Datei lädt.

Voraussetzung: Home Assistant **2024.4** oder neuer (Labels).

## Farben / Theme

Alle Farben und Schriften kommen aus den Theme-Variablen von Home Assistant
(`--state-light-active-color`, `--state-climate-heat-color`,
`--warning-color`, `--info-color`, `--error-color`, `--success-color`,
`--primary-text-color`, …). Zusätzlich lässt sich jede Statusfarbe im Theme
oder per card-mod überschreiben:

| Variable | Verwendung |
|---|---|
| `--advanced-room-card-light-color` | Licht an |
| `--advanced-room-card-heating-color` | Thermostat heizt |
| `--advanced-room-card-window-open-color` | Fenster offen |
| `--advanced-room-card-cover-open-color` | Rollladen offen |
| `--advanced-room-card-plant-problem-color` | Pflanze mit Problem |
| `--advanced-room-card-plant-ok-color` | Pflanzen in Ordnung |
| `--advanced-room-card-icon-color` | Kopf-Icon (Standard: `--primary-color`) |

Die Kartenoptionen `*_color` haben Vorrang vor diesen Variablen.

## Annahmen und Details zur Umsetzung

Wo SPEC.md keine eindeutige Vorgabe macht, gilt:

- **Bereichszugehörigkeit:** `entity.area_id === area`, oder – wenn die
  Entität keinen eigenen Bereich hat – der Bereich ihres Geräts.
  Deaktivierte und versteckte Entitäten werden ignoriert.
- **Entitäten mit Kategorie** (`entity_category: config` / `diagnostic`)
  werden ignoriert, wie bei der eingebauten Bereichskarte (z. B.
  Konfigurationsschalter einer Lampe oder Diagnose-Sensoren).
- **Temperatur und Luftfeuchtigkeit:** Ohne manuelle Liste zählt nur der
  Sensor aus den Bereichseinstellungen; er ignoriert den Label-Filter und
  muss nicht selbst dem Bereich zugeordnet sein. Mehrere manuelle Sensoren
  ergeben den Mittelwert der verfügbaren, numerischen Werte (Einheit des
  ersten). Ohne gültigen Wert zeigt das Element „–“. Temperatur hat eine
  Nachkommastelle, Luftfeuchtigkeit wird auf ganze Prozent gerundet.
- **Heiz-Hervorhebung der Temperatur** nutzt die Thermostat-Gruppe (also
  `climate_entities`, falls gesetzt). Sie gilt auch dann, wenn das
  Thermostat-Element per `show_climate: false` ausgeblendet ist.
- **Thermostate:** Angezeigt wird das Attribut `temperature`; im
  Heizen-und-Kühlen-Modus `target_temp_low`–`target_temp_high`. Bei mehreren
  Thermostaten wird der Wert nur gezeigt, wenn alle verfügbaren dieselbe
  Solltemperatur haben; sonst nur das Symbol.
- **Eigene Farben:** `light_color` und `cover_color` ersetzen die Farbe des
  aktiven Zustands (Licht an, Rollladen offen); im inaktiven Zustand bleibt
  das Symbol neutral, damit der Status erkennbar bleibt (SPEC.md beschreibt
  das ausdrücklich für Licht, Rollladen ist analog umgesetzt).
  `window_color`, `climate_color` und `plant_color` sind feste Farben: Das
  Symbol hat immer diese Farbe, im Warn- bzw. Aktivzustand (Fenster offen,
  Heizen, Pflanzenproblem) zusätzlich mit eingefärbter Fläche.
- **Manuelle Entitäten anderer Domains:** Schalter u. ä. in
  `light_entities` werden über `homeassistant.turn_on/turn_off` geschaltet,
  Skripte in `scene_entities` über `homeassistant.turn_on`. Der
  Rollladen-Toggle schaltet nur `cover.*`-Entitäten. Fenster gelten bei
  Zustand `on` (bzw. `open`) als offen.
- **Weitere Entitäten:** Entitäten ohne Zustand werden aus der Liste
  entfernt; bleibt keine übrig, erscheint der Button nicht. Die Liste
  behält die konfigurierte Reihenfolge.
- **Farbwähler im Editor:** `ui_color` mit Option „Keine“; „Keine“ bzw. ein
  leeres Feld entfernt die Farbe aus der Konfiguration.
- **Licht-Toggle:** Ist mindestens ein Licht der Gruppe an, schaltet ein Tipp alle
  Lichter aus (`light.turn_off`), sonst alle an (`light.turn_on`) – also
  gemeinsam statt jedes Licht einzeln umzuschalten. Nicht verfügbare Lichter
  werden übersprungen.
- **Rollladen-Toggle:** Ist mindestens ein Rollladen nicht vollständig
  geschlossen (Zustand ≠ `closed`, auch `opening`/`closing`), fahren alle zu
  (`cover.close_cover`), sonst alle auf (`cover.open_cover`). Rollläden ohne
  passende Fähigkeit (`supported_features`) und nicht verfügbare werden
  übersprungen. Alle `cover.*` zählen, auch z. B. Garagentore – unerwünschte
  lassen sich per `label` ausblenden.
- **Langes Drücken / Doppelklick** öffnet im `toggle`-Modus (Licht und,
  analog, Rollladen) Detail/Auswahl. Damit ein Doppelklick erkannt werden
  kann, wird ein einfacher Tipp im `toggle`-Modus um ca. 250 ms verzögert
  ausgeführt. Mit Tastatur lösen Enter/Leertaste den Tipp sofort aus.
- **Auswahlliste:** eigener modaler Dialog (natives `<dialog>`) mit Symbol,
  Name und Zustand jeder Entität; automatisch ermittelte Entitäten sind nach
  Name sortiert, manuelle in der konfigurierten Reihenfolge.
- **Szenen:** sortiert nach Name; Tap-Feedback nur kurz (Animation), keine
  dauerhafte Hervorhebung.
- **Pflanzen ohne Problem** werden mit grünem Symbol auf neutralem Grund
  dargestellt.
- Ein unbekannter Bereich wird als Hinweis auf der Karte angezeigt; fehlt
  `area` ganz (z. B. ohne angelegte Bereiche), bittet die Karte um Auswahl
  eines Bereichs.

## Entwicklung

```bash
npm install
```

```bash
npm run build
```

Das Ergebnis liegt in `dist/advanced-room-card.js` (eine gebündelte Datei,
die auch eingecheckt ist, damit HACS sie direkt aus dem Repository laden
kann). `npm run watch` baut bei Änderungen neu.

Quellcode (TypeScript, [lit](https://lit.dev)):

- `src/advanced-room-card.ts` – Karte, Darstellung, Tipp-/Service-Logik
- `src/data.ts` – Bereichsauflösung, Gruppierung, Label-Filter, manuelle
  Overrides, Statuswerte
- `src/colors.ts` – Umwandlung der Farboptionen in CSS-Farben
- `src/gesture.ts` – Tipp / langes Drücken / Doppelklick
- `src/editor.ts` – visueller Editor (`ha-form`)
- `src/styles.ts` – Styles (nur Theme-Variablen)
- `src/localize.ts` – Texte (Deutsch / Englisch)

## Lizenz

MIT – siehe [LICENSE](LICENSE).
