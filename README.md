# Advanced Room Card

Eine Home-Assistant-Lovelace-Custom-Card im Raumkachel-Stil, die sich allein
durch Angabe eines **Bereichs (Area)** automatisch mit den passenden
Entitäten füllt: Temperatur, Luftfeuchtigkeit, Leistung, Fenster, Licht,
Thermostat, Rollläden, Pflanzen und Szenen. Jedes Element lässt sich zusätzlich manuell
mit Entitäten belegen, ausblenden und individuell einfärben.

```yaml
type: custom:advanced-room-card
area: wohnzimmer
```

Die vollständige Spezifikation steht in [`SPEC.md`](SPEC.md).

## Funktionen

### Aufbau

Die Karte besteht aus vier Bereichen untereinander:

1. **Kopf:** großes Icon auf einer runden, leicht eingefärbten Fläche
   (Primärfarbe des Themes bzw. `icon_color`) neben dem Bereichsnamen
   (fest 1,5 rem groß). Keine Untertitelzeile.
2. **Chip-Zeile:** kleine Pills mit reinen Mess- und Statuswerten –
   Temperatur, Luftfeuchtigkeit, Leistung, Fenster.
3. **Kachel-Zeile:** gleich breite, kompakte Kacheln (flach, Icon links,
   Beschriftung und – mit `show_tile_status` – Statuszeile rechts daneben in
   kleiner Schrift) – Licht, Thermostat, Rollladen, Pflanzen, „Weitere
   Entitäten“. Der kompakte Stil ist der einzige Kachelstil; es gibt dafür
   keine Option.
4. **Szenen-Zeile:** kleine Buttons ganz unten.

Chips und Kacheln brechen bei schmaler Karte um. Beispiel für ein Büro: In
der Chip-Zeile stehen „21,3 °C“, „48 %“, „650 W“ und „1/2 offen“, darunter
die Kacheln „Licht – 2/3 an“, „Thermostat – 21,0 °C“, „Rollladen –
Geschlossen“, „Pflanzen – OK“ und „Weitere“, ganz unten die Szenen-Buttons.

### Elemente

| Element | Darstellung | Quelle (ohne manuelle Liste) | Anzeige | Tipp |
|---|---|---|---|---|
| Temperatur | Chip | Temperatursensor aus den Bereichseinstellungen (`area.temperature_entity_id`) | Wert (bei mehreren manuellen Sensoren Mittelwert); Orange, sobald ein Thermostat der Thermostat-Gruppe heizt | eine Quelle → Detaildialog, mehrere → Auswahl |
| Luftfeuchtigkeit | Chip | Luftfeuchtigkeitssensor aus den Bereichseinstellungen (`area.humidity_entity_id`) | Wert in Prozent (bei mehreren Mittelwert), neutral | eine Quelle → Detaildialog, mehrere → Auswahl |
| Leistung | Chip | alle `sensor.*` des Bereichs mit `device_class: power` (ersatzweise Einheit „W“), abzüglich Label-Filter | Summe in Watt, neutral | eine Quelle → Detaildialog, mehrere → Auswahl mit Name **und aktuellem Wert** |
| Fenster | Chip | `binary_sensor` mit `device_class: window` | „Geschlossen“ / „Offen“ / „1/2 offen“; Warnfarbe (bzw. `window_color`), sobald mindestens eines offen ist, geschlossen immer neutral | Detail/Auswahl |
| Licht | Kachel | `light.*` | Status „An“ / „Aus“ / „2/3 an“; farbig, sobald mindestens ein Licht an ist | `toggle`: alle Lichter gemeinsam an/aus; langes Drücken oder Doppelklick → Detail/Liste. `list`: Detail/Liste |
| Thermostat | Kachel | `climate.*` | Heizkörper-Icon (fest), Status = Solltemperatur; Orange, sobald mindestens ein Thermostat nicht ausgeschaltet ist (`hvac_mode` ≠ `off`, egal ob es gerade heizt) | Detail/Auswahl |
| Rollladen | Kachel | `cover.*` | Status „Offen“ / „Geschlossen“ / „1/3 offen“; Blau, sobald mindestens einer nicht ganz geschlossen ist | `toggle`: alle auf bzw. alle zu; langes Drücken oder Doppelklick → Detail/Liste. `list`: Detail/Liste |
| Pflanzen | Kachel | `plant.*` | Status „OK“ / „Problem“ / „1/2 Problem“; Kachelfläche **immer** farbig: alle OK → `plant_background_color` (Standard: Grün des Themes), bei Zustand `problem` → `plant_problem_color` (Standard: Fehlerfarbe des Themes) | eine Pflanze → Detaildialog des Bodenfeuchte-Sensors, mehrere → Liste mit Bodenfeuchte in % |
| Weitere Entitäten | Kachel | nur `extra_button_entities` | frei wählbares Icon und Name, keine Statuszeile | immer Liste |
| Szenen | Szenen-Zeile | `scene.*` | kleine Schaltflächen; nur bei `unavailable` bzw. fehlender Entität deaktiviert (nicht bei `unknown`) | aktiviert die Szene (`scene.turn_on`) |

**Detail/Auswahl** bzw. **Detail/Liste** heißt: Bei genau einer Entität
öffnet sich direkt deren Detaildialog (more-info), bei mehreren die
Auswahlliste.

### Auswahlliste (In-Card-Overlay)

Die Auswahlliste ist kein eigenes Popup, sondern eine Fläche, die innerhalb
der Karte von unten eingeblendet wird (Bottom Sheet); der Rest der Karte wird
abgedunkelt.

- Oben links der Titel (z. B. „Licht“), oben rechts ein **×** zum Schließen.
- Jede Zeile zeigt Symbol, Name und aktuellen Zustand bzw. Wert sowie rechts
  einen **ⓘ**-Button, der den Detaildialog (more-info) der Entität öffnet.
- **Licht und Rollladen** (schaltbare Gruppen): Ein Tipp auf die Zeile
  schaltet die einzelne Entität um (Hinweis „Antippen schaltet einzeln.“).
  Darunter stehen Sammel-Buttons: „Alle an“ / „Alles aus“ bzw. „Alle auf“ /
  „Alle zu“.
- **Alle anderen Gruppen** (Temperatur, Luftfeuchtigkeit, Leistung, Fenster,
  Thermostat, Pflanzen, Weitere): Ein Tipp auf die Zeile öffnet den
  Detaildialog.
- **Pflanzen:** Die Zeile zeigt den aktuellen Wert des zugehörigen
  Bodenfeuchte-Sensors (`sensor.*_soil_moisture`) in Prozent; ist er nicht
  verfügbar, „OK“ bzw. „Problem“. Zeilentipp und ⓘ öffnen den Detaildialog
  dieses Sensors, nicht den der `plant.*`-Entität. Die Kachel selbst zeigt weiterhin „OK“ / „Problem“.
- **Thermostat:** Die Zeile zeigt die Solltemperatur.
- Schließen per ×, Tipp auf die abgedunkelte Karte, erneutem Tipp auf das
  auslösende Element (es liegt unter der abgedunkelten Fläche) oder Escape.

Temperatur und Luftfeuchtigkeit nutzen ohne manuelle Liste den Sensor, der in
Home Assistant unter **Einstellungen → Bereiche → (Bereich) → Bereich
bearbeiten** hinterlegt ist. Ist dort keiner hinterlegt, fehlt der Chip.

Die **Thermostat-Kachel** erscheint nur, wenn `show_climate` an ist, ein
Thermostat vorhanden ist und – falls `heating_sensor` („Heizbetrieb“)
gesetzt ist – dieser Sensor `on` meldet.

Elemente ohne Entitäten werden weggelassen; die Reihenfolge innerhalb jeder
Zeile ist fest.

In einer Sections-Ansicht belegt die Karte standardmäßig die volle Breite
(12 Spalten). Über eigene `grid_options` lässt sie sich verkleinern.

## Konfiguration

Die Karte hat einen visuellen Editor mit den Abschnitten Grundeinstellungen,
Elemente anzeigen, Tipp-Verhalten, Farben, Manuelle Entitäten,
Thermostat-Bedingung und Weitere Entitäten – YAML ist nicht nötig.

### Grundeinstellungen

| Feld | Pflicht | Standard | Beschreibung |
|---|---|---|---|
| `area` | ja | – | Area-ID, deren Entitäten angezeigt werden |
| `label` | nein | – | Im Editor „Label für ausgeschlossene Entitäten“: Label-ID; **automatisch ermittelte** Entitäten mit diesem Label werden ausgeblendet. Manuell gesetzte Entitäten werden immer angezeigt |
| `name` | nein | Bereichsname | Überschreibt den Kartentitel |
| `icon` | nein | Bereichs-Icon | Großes Icon neben dem Titel; leer → Icon des Bereichs, ist auch das leer → kein Icon |
| `icon_color` | nein | Primärfarbe | Farbe des Kopf-Icons; die runde Fläche dahinter nutzt dieselbe Farbe stark abgeschwächt |
| `background_color` | nein | Theme | Hintergrundfarbe der gesamten Karte |
| `show_tile_status` | nein | `true` | Statuszeile in den Kacheln (z. B. „An“, „Geschlossen“, „2/3 an“, Solltemperatur); `false` → nur Icon + Beschriftung |
| `light_tap_action` | nein | `toggle` | `toggle` oder `list` |
| `cover_tap_action` | nein | `toggle` | `toggle` oder `list` |
| `heating_sensor` | nein | – | Binärsensor „Heizbetrieb“; ist er nicht `on`, wird die Thermostat-Kachel ausgeblendet |

### Elemente ein-/ausblenden

`show_light`, `show_temperature`, `show_humidity`, `show_power`,
`show_climate`, `show_window`, `show_cover`, `show_scenes`, `show_plants` –
jeweils
`true` (Standard) oder `false`. Bei `false` erscheint das Element nie, auch
wenn Entitäten vorhanden sind.

### Manuelle Entitäten

`light_entities`, `temperature_entities`, `humidity_entities`,
`power_entities`, `climate_entities`, `window_entities`, `cover_entities`, `scene_entities`,
`plant_entities` – jeweils eine Liste von Entitäts-IDs. Eine nicht leere
Liste **ersetzt die automatische Ermittlung dieses einen Elements
vollständig** (bei Temperatur/Luftfeuchtigkeit den Sensor aus den
Bereichseinstellungen). Die Einträge werden in der angegebenen Reihenfolge
verwendet; der Label-Filter wirkt nicht auf sie. Entitäten ohne Zustand
(z. B. gelöscht) werden übersprungen.

### Farben

`light_color`, `climate_color`, `window_color`, `cover_color`,
`plant_color`, `plant_background_color`, `plant_problem_color`,
`icon_color`, `background_color`.
Erlaubt sind die
Theme-Farbnamen des Farbwählers im Editor (z. B. `red`, `amber`, `primary`
→ `var(--red-color)` usw.) sowie jede CSS-Farbe in YAML (z. B. `"#ff8800"`
oder `rgb(255, 136, 0)`). Ohne Angabe gelten die zustandsabhängigen
Theme-Farben. Temperatur, Luftfeuchtigkeit, Leistung und Szenen haben
keinen Farbwähler.

- `window_color` gilt nur für den Zustand „offen“; geschlossen bleibt der
  Fenster-Chip neutral.
- Die Pflanzen-Kachel hat als einzige Kachel **immer** eine farbige Fläche:
  `plant_background_color`, solange alle Pflanzen OK sind (Standard:
  Theme-Variable `--success-color`, ersatzweise `--green-color`), und
  `plant_problem_color`, sobald mindestens eine Pflanze ein Problem meldet
  (Standard: `--error-color`). Beides sind keine festen Farbwerte.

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
show_tile_status: true
heating_sensor: binary_sensor.heizperiode
power_entities:
  - sensor.buero_pc_leistung
  - sensor.buero_monitor_leistung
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
(`/local/advanced-room-card.js?v=1.6.0`), damit der Browser-Cache die neue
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
| `--advanced-room-card-heating-color` | Thermostat nicht aus / Temperatur-Chip beim Heizen |
| `--advanced-room-card-window-open-color` | Fenster offen |
| `--advanced-room-card-cover-open-color` | Rollladen offen |
| `--advanced-room-card-plant-problem-color` | Pflanze mit Problem (Symbol) |
| `--advanced-room-card-plant-background` | Pflanzen in Ordnung (Kachelfläche, Standard: `--success-color`) |
| `--advanced-room-card-plant-problem-background` | Pflanze mit Problem (Kachelfläche, Standard: `--error-color`) |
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
- **Heiz-Hervorhebung des Temperatur-Chips** nutzt die Thermostat-Gruppe
  (also `climate_entities`, falls gesetzt). Sie gilt auch dann, wenn die
  Thermostat-Kachel per `show_climate: false` oder `heating_sensor`
  ausgeblendet ist. Der Temperatur-Chip zeigt immer das Thermometer-Icon.
- **Thermostat-Kachel:** Statuszeile ist das Attribut `temperature`; im
  Heizen-und-Kühlen-Modus `target_temp_low`–`target_temp_high`. Bei mehreren
  Thermostaten wird der Wert nur gezeigt, wenn alle verfügbaren dieselbe
  Solltemperatur haben; sonst nur Icon und Beschriftung.
- **Heizbetrieb (`heating_sensor`):** Wie in SPEC.md beschrieben, erscheint
  die Kachel nur bei Zustand genau `on`. Ein nicht verfügbarer oder nicht
  existierender Sensor blendet die Kachel also ebenfalls aus.
- **Leistung:** Werte in kW, MW oder mW werden in Watt umgerechnet; die Summe
  wird auf ganze Watt gerundet. Nicht verfügbare oder nicht numerische
  Sensoren werden ausgelassen; ohne einen einzigen gültigen Wert zeigt der
  Chip „–“. Diagnose-Sensoren (`entity_category`) zählen wie alle
  automatischen Entitäten nicht mit.
- **Statuszeilen mit Zählern:** Bei mehreren Entitäten und mindestens einer
  aktiven zeigen Licht, Rollladen, Pflanzen und der Fenster-Chip „x/y an“
  bzw. „x/y offen“ / „x/y Problem“, sonst „Aus“, „Geschlossen“ bzw. „OK“.
- **Eigene Farben:** `light_color` und `cover_color` ersetzen die Farbe des
  aktiven Zustands (Licht an, Rollladen offen); im inaktiven Zustand bleibt
  das Symbol neutral, damit der Status erkennbar bleibt (SPEC.md beschreibt
  das ausdrücklich für Licht, Rollladen ist analog umgesetzt).
  `window_color` wirkt ebenso nur im Zustand „offen“. `climate_color` ist
  eine feste Farbe (Symbol immer in dieser Farbe, bei nicht ausgeschaltetem
  Thermostat zusätzlich eingefärbte Fläche). `plant_color` ersetzt Grün bzw. die Warnfarbe des
  Pflanzen-Symbols; die Kachelfläche steuern `plant_background_color` und
  `plant_problem_color`.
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
- **Langes Drücken / Doppelklick** öffnet im `toggle`-Modus (Licht und
  Rollladen) bei einer Entität den Detaildialog, bei mehreren die
  In-Card-Liste. Damit ein Doppelklick erkannt werden
  kann, wird ein einfacher Tipp im `toggle`-Modus um ca. 250 ms verzögert
  ausgeführt. Mit Tastatur lösen Enter/Leertaste den Tipp sofort aus.
- **Auswahlliste:** Automatisch ermittelte Entitäten sind nach Name
  sortiert, manuelle in der konfigurierten Reihenfolge. Die Liste bleibt
  geöffnet, wenn über ⓘ der Detaildialog geöffnet wird, und aktualisiert
  sich live (z. B. nach dem Einzelschalten). Ist die Karte niedriger als die
  Liste, wächst sie für die Dauer der Anzeige (höchstens 560 px, danach
  scrollt die Liste) und kehrt beim Schließen auf ihre normale Höhe zurück.
  Der erneute Tipp auf das auslösende Element schließt die Liste über die
  abgedunkelte Fläche, die darüberliegt. Nicht verfügbare Lichter/Rollläden
  sind in der Liste nicht schaltbar (ⓘ funktioniert weiterhin). Der
  Einzeltipp nutzt `light.toggle` bzw. `cover.toggle`, für andere Domains
  `homeassistant.toggle`.
- **Sammel-Buttons:** „Alle an“ / „Alles aus“ schalten wie der Licht-Toggle
  (`light.turn_on/turn_off`, für gemischte manuelle Listen
  `homeassistant.turn_on/turn_off`); „Alle auf“ / „Alle zu“ nutzen
  `cover.open_cover` / `cover.close_cover` für alle Rollläden mit passender
  Fähigkeit.
- **Einklappen der Karte** (collapsible) ist bewusst nicht umgesetzt.
- **Pflanze → Bodenfeuchte-Sensor:** Aufgelöst über das Gerät der
  `plant.*`-Entität (Entitätsregistrierung, `device_id`): Unter den
  `sensor.*`-Entitäten desselben Geräts gewinnt die mit `device_class:
  moisture`. Nur wenn das Gerät keine oder mehrere solche hat, entscheidet
  innerhalb dieses Geräts die Entity-ID (`…_soil_moisture`, dann
  `…moisture…`). Hat die Pflanze kein Gerät oder keinen solchen Sensor,
  öffnet der Tipp ersatzweise den Detaildialog der `plant.*`-Entität, und
  die Liste zeigt „OK“/„Problem“. Das gilt auch für `plant_entities`.
- **Thermostat-Zeilen** in der Liste sind hervorgehoben, wenn das
  Thermostat nicht aus ist (wie die Kachel). Der Temperatur-Chip bleibt
  dagegen an aktives Heizen (`hvac_action: heating`) gebunden, wie in
  SPEC.md beschrieben. Nicht verfügbare Thermostate zählen nicht als „an“.
- **Szenen:** sortiert nach Name; Tap-Feedback nur kurz (Animation), keine
  dauerhafte Hervorhebung. Eine noch nie ausgelöste Szene steht auf
  `unknown` – das ist ihr normaler Zustand, der Button bleibt bedienbar.
  Deaktiviert (blass) wird er nur bei `unavailable` oder wenn die Entität
  nicht mehr existiert. Das gilt auch für Skripte in `scene_entities`. Alle
  anderen Elemente werten `unknown` weiterhin als nicht verfügbar.
- **Pflanzen ohne Problem** werden mit grünem Symbol auf grün
  hinterlegter Kachel dargestellt.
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
