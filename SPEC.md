# Advanced Room Card – Spezifikation

Eine Home-Assistant-Lovelace-Custom-Card, die sich allein durch Angabe eines
**Bereichs (Area)** automatisch mit den passenden Entitäten füllt. Jedes
Element kann zusätzlich manuell überschrieben, ein- oder ausgeblendet und
individuell eingefärbt werden.

## Konfiguration

### Grundeinstellungen

| Feld | Pflicht | Beschreibung |
|---|---|---|
| `area` | ja | Bereich (Area), dessen Entitäten die Karte automatisch darstellt. |
| `label` | nein | Label; alle **automatisch ermittelten** Entitäten des Bereichs mit diesem Label werden ausgeblendet. Wirkt **nicht** auf manuell festgelegte Entitäten (siehe unten) – diese werden immer angezeigt. |
| `name` | nein | Überschreibt den Kartentitel. Leer = Bereichsname. |
| `icon` | nein | Überschreibt das große Icon neben dem Kartentitel. Leer = Bereichs-Icon (`area.icon`), ist auch das leer: kein Icon. |
| `icon_color` | nein | Farbe des großen Kopf-Icons und seiner runden Hintergrundfläche (Farbwähler). Leer = Theme-Primärfarbe (siehe Abschnitt „Kopfbereich“). |
| `background_color` | nein | Hintergrundfarbe der gesamten Karte (Farbwähler). Leer = Theme-Standardhintergrund (`--ha-card-background`/Theme). |
| `light_tap_action` | nein | `toggle` (Standard) oder `list` – siehe Abschnitt Licht. |
| `cover_tap_action` | nein | `toggle` (Standard) oder `list` – siehe Abschnitt Rollladen. |

### Elemente ein-/ausblenden

Für jede Elementgruppe gibt es einen Schalter, der sie unabhängig von
vorhandenen Entitäten vollständig ein- oder ausblendet. Standard: alle an.

| Feld | Standard | Beschreibung |
|---|---|---|
| `show_light` | `true` | Licht-Element anzeigen. |
| `show_temperature` | `true` | Temperatur-Element anzeigen. |
| `show_humidity` | `true` | Luftfeuchtigkeit-Element anzeigen. |
| `show_climate` | `true` | Thermostat-Element anzeigen. |
| `show_window` | `true` | Fenster-Element anzeigen. |
| `show_cover` | `true` | Rollladen-Element anzeigen. |
| `show_scenes` | `true` | Szenen-Buttons anzeigen. |
| `show_plants` | `true` | Pflanzen-Element anzeigen. |

Ist ein Schalter aus, erscheint das Element nicht, selbst wenn passende
Entitäten (automatisch ermittelt oder manuell gesetzt) vorhanden wären.

### Manuelle Entitäten-Overrides

Für jede Elementgruppe (außer dem Kopf-Icon) kann eine Liste von Entitäts-IDs
angegeben werden. Ist eine solche Liste **gesetzt und nicht leer**, ersetzt
sie die automatische Ermittlung für **dieses eine Element vollständig** –
die automatisch im Bereich gefundenen Entitäten dieser Gruppe werden dann
ignoriert. Ist die Liste leer/nicht gesetzt, gilt weiter die automatische
Ermittlung aus dem Bereich (inkl. Label-Filter).

| Feld | Ersetzt automatische Ermittlung von |
|---|---|
| `light_entities` | Licht (`light.*`) |
| `climate_entities` | Thermostate (`climate.*`) |
| `temperature_entities` | Temperatur (sonst `area.temperature_entity_id`) |
| `humidity_entities` | Luftfeuchtigkeit (sonst `area.humidity_entity_id`) |
| `window_entities` | Fenster (`binary_sensor`, `device_class: window`) |
| `cover_entities` | Rollladen (`cover.*`) |
| `scene_entities` | Szenen (`scene.*`) |
| `plant_entities` | Pflanzen (`plant.*`) |

Der Label-Filter (`label`) wirkt ausschließlich auf automatisch ermittelte
Entitäten. Eine manuell in einer der obigen Listen eingetragene Entität wird
immer angezeigt, auch wenn sie das konfigurierte Label trägt.

Für `temperature_entities`/`humidity_entities` gilt zusätzlich: Bei genau
einer manuell gesetzten Entität verhält sich das Element wie beim
automatischen Bereichssensor (Wert der Entität, Tipp öffnet direkt deren
Detaildialog). Bei mehreren Entitäten wird der Mittelwert der verfügbaren
Werte gezeigt, und Tipp öffnet – wie bei den übrigen Gruppen – eine
Auswahlliste der einzelnen Entitäten (allgemeines Tap-Prinzip).

### Farbauswahl pro Symbol

Für die folgenden Elemente kann im Editor per Farbwähler eine feste Farbe
hinterlegt werden, die die zustandsabhängige Standardfarbe (siehe jeweiliger
Abschnitt) ersetzt. Ohne Auswahl gilt weiter die zustandsabhängige
Standardfarbe.

| Feld | Betrifft |
|---|---|
| `light_color` | Licht-Symbol |
| `climate_color` | Thermostat-Symbol |
| `window_color` | Fenster-Symbol |
| `cover_color` | Rollladen-Symbol |
| `plant_color` | Pflanzen-Symbol |
| `icon_color` | Kopf-Icon (siehe oben) |

Temperatur- und Luftfeuchtigkeit-Symbol sowie Szenen-Buttons bleiben farblich
neutral (kein Farbwähler, kein Zustandsfarben-Konzept in v1).

### Button „Weitere Entitäten“

Zusätzlich zu den festen Elementgruppen gibt es optional **einen** Button,
der eine vom Nutzer frei definierte Liste von Entitäten als Auswahlliste
öffnet (z. B. für Entitäten, die in keine der obigen Kategorien passen).

| Feld | Pflicht | Beschreibung |
|---|---|---|
| `extra_button_entities` | nein | Liste von Entitäts-IDs. Ist die Liste leer/nicht gesetzt, erscheint der Button nicht. |
| `extra_button_name` | nein | Beschriftung/Tooltip des Buttons. Standard: „Weitere“. |
| `extra_button_icon` | nein | Icon des Buttons. Standard: `mdi:dots-horizontal`. |

Tipp auf den Button öffnet immer eine Auswahlliste der konfigurierten
Entitäten (unabhängig von deren Anzahl, auch bei nur einer); Tippen auf einen
Listeneintrag öffnet dessen Detaildialog. Der Button erscheint, sofern
vorhanden, nach dem Pflanzen-Element in derselben Symbolzeile.

### Visueller Editor

Die Karte besitzt einen **visuellen Editor** in Home Assistant; kein
manuelles YAML notwendig. Der Editor ist in nachvollziehbare Abschnitte
gegliedert (z. B. als `ha-expansion-panel`-Gruppen oder `ha-form`-Sections):

1. **Grundeinstellungen:** Bereich (Area-Picker), Label (Label-Picker), Name
   (Textfeld), Icon (Icon-Picker), Icon-Farbe (Farbwähler),
   Hintergrundfarbe (Farbwähler).
2. **Elemente anzeigen:** acht Schalter (siehe oben), je mit Beschriftung des
   Elements.
3. **Tap-Verhalten:** die beiden Auswahlfelder `light_tap_action` /
   `cover_tap_action`.
4. **Farben:** Farbwähler je Symbol (siehe oben).
5. **Manuelle Entitäten:** je Elementgruppe ein Entity-Picker mit
   Mehrfachauswahl (`multiple: true`).
6. **Weitere Entitäten:** Entity-Picker (Mehrfachauswahl), Textfeld für Name,
   Icon-Picker.

Jedes Feld erhält eine verständliche Beschriftung (`label`) und – wo der
Zweck nicht aus der Beschriftung allein hervorgeht – eine kurze
Beschreibung (`helper_text`/`description`), z. B. beim Label-Filter den
Hinweis, dass er nur automatisch ermittelte Entitäten betrifft, oder bei den
manuellen Entitäten-Listen den Hinweis, dass sie die automatische Ermittlung
für diese Gruppe ersetzen.

## Allgemeine Prinzipien

- **Automatisches Füllen:** Die Karte ermittelt selbst, welche Entitäten zum
  angegebenen Bereich gehören (direkt zugeordnet oder über das Gerät), und
  gruppiert sie nach Domain/Device-Class – sofern für die jeweilige Gruppe
  keine manuelle Entitäten-Liste gesetzt ist (siehe oben).
- **Label-Filter:** Ist `label` gesetzt, werden alle automatisch ermittelten
  Entitäten des Bereichs mit diesem Label aus **allen** Gruppen entfernt,
  unabhängig von ihrer Domain. Manuell gesetzte Entitäten sind davon
  ausgenommen.
- **Ein-/Ausblenden:** Jede Elementgruppe kann unabhängig per
  `show_*`-Schalter komplett deaktiviert werden (siehe oben).
- **Fehlendes Element:** Ist eine Gruppe aktiviert, aber weder automatisch
  noch manuell eine Entität vorhanden (z. B. keine Pflanzen im Bereich), wird
  deren Symbol einfach weggelassen – kein Platzhalter.
- **Reihenfolge:** Feste Standardreihenfolge der Elemente: Licht, Temperatur,
  Luftfeuchtigkeit, Thermostate, Fenster, Rollladen, Szenen, Pflanzen,
  „Weitere Entitäten“-Button. Nicht konfigurierbar (v1).
- **Darstellung Kopfbereich:** Großes, deutlich sichtbares Icon (siehe
  `icon`/`icon_color`) vor dem Bereichsnamen (bzw. `name`), auf einer
  runden/abgerundeten farbigen Fläche (Primärfarbe des Themes in stark
  abgeschwächter Deckkraft als Hintergrund, Icon selbst in der vollen
  Primärfarbe – bzw. in `icon_color`, falls gesetzt), ähnlich einer
  Area-Card-Kachel. Darunter eine Zeile mit den Status-Symbolen, darunter –
  falls vorhanden – eine Zeile mit den Szenen-Buttons.
- **Theme:** Farben und Typografie leiten sich aus den Home-Assistant-Theme-
  Variablen ab (keine hartkodierten Farben, die das Theme ignorieren),
  sofern keine individuelle Farbe (`*_color`/`background_color`) gesetzt
  ist.
- **Responsive:** Die Karte passt sich automatisch an die verfügbare Breite
  an (volle Breite auf dem Handy, Symbole brechen bei Bedarf um). Kein
  festes Höhen-Layout.
- **Standardbreite:** In einer `sections`-Ansicht belegt die Karte ohne
  explizite `grid_options` standardmäßig die volle Sektionsbreite (12
  Spalten), nicht nur die Hälfte. Der Nutzer kann das weiterhin über eigene
  `grid_options` auf der Karteninstanz verkleinern.

## Elemente im Detail

Allgemeines Tap-Prinzip, das für Fenster, Thermostate und Pflanzen **immer**
gilt, für Licht/Rollladen gilt, wenn deren `*_tap_action` auf `list` steht,
und für Temperatur/Luftfeuchtigkeit gilt, sobald dort **mehrere** manuelle
Entitäten gesetzt sind:
- Genau **eine** Entität in der Gruppe → Tipp öffnet direkt deren
  Detaildialog (more-info).
- **Mehrere** Entitäten → Tipp öffnet eine Auswahlliste der Entitäten; Tippen
  auf einen Listeneintrag öffnet dessen Detaildialog.

Temperatur und Luftfeuchtigkeit beziehen sich im Normalfall (keine oder genau
eine manuelle Entität) auf **genau eine** Sensor-Entität – aus der
Bereichskonfiguration oder aus einer einzelnen manuell gesetzten Entität –
und öffnen dann immer direkt deren Detaildialog, nie eine Auswahlliste.

### Licht (`light.*`)
- Ein Symbol, Gesamtstatus: farbig/aktiv (bzw. `light_color`, falls gesetzt),
  sobald mindestens eine Lampe der Gruppe an ist, sonst neutral/grau.
- `light_tap_action: toggle` (Standard): Ein einfacher Tipp schaltet **alle**
  Lichter der Gruppe gemeinsam an/aus (toggle). Langes Drücken (oder
  Doppelklick) öffnet stattdessen den Detaildialog bzw. bei mehreren Lampen
  die Auswahlliste.
- `light_tap_action: list`: folgt dem allgemeinen Tap-Prinzip oben (immer
  Detail/Auswahl, kein Schalten per Tipp).
- Entitäten: automatisch ermittelt (Bereich + Label-Filter) oder, falls
  gesetzt, aus `light_entities`.

### Temperatur
- Quelle: standardmäßig die Entität, die in der Home-Assistant-
  **Bereichskonfiguration** als Temperatursensor hinterlegt ist
  (`area.temperature_entity_id`). Ist `temperature_entities` gesetzt,
  ersetzt diese Liste die Bereichskonfiguration vollständig (siehe Abschnitt
  „Manuelle Entitäten-Overrides“).
- Ist weder ein Bereichssensor noch `temperature_entities` vorhanden, wird
  das Element komplett weggelassen (keine Anzeige, kein Platzhalter, kein
  Rückgriff auf Thermostate oder andere Sensoren).
- Bei genau einer Quell-Entität zeigt die Karte deren aktuellen Wert; bei
  mehreren (nur über `temperature_entities` möglich) den Mittelwert der
  verfügbaren Werte. Ist die Entität (bzw. sind alle Entitäten) gerade nicht
  verfügbar, wird ein neutraler Platzhalterwert angezeigt (Element bleibt
  sichtbar).
- Farbe neutral; leichter Warnton/Orange, sobald mindestens ein Thermostat
  (`climate.*`) der Thermostat-Gruppe (siehe unten) aktiv heizt
  (`hvac_action: heating`) – diese Hervorhebung bleibt unabhängig von der
  Temperaturquelle bestehen, sofern Thermostate vorhanden sind.
- Tipp: siehe Hinweis zum Tap-Prinzip oben (direkt bei einer Quell-Entität,
  Auswahlliste bei mehreren über `temperature_entities`).

### Luftfeuchtigkeit
- Quelle: standardmäßig die Entität, die in der Home-Assistant-
  **Bereichskonfiguration** als Luftfeuchtigkeitssensor hinterlegt ist
  (`area.humidity_entity_id`). Ist `humidity_entities` gesetzt, ersetzt
  diese Liste die Bereichskonfiguration vollständig.
- Ist weder ein Bereichssensor noch `humidity_entities` vorhanden, wird das
  Element komplett weggelassen.
- Bei genau einer Quell-Entität zeigt die Karte deren aktuellen Wert in
  Prozent; bei mehreren den Mittelwert. Bei nicht verfügbarer(n) Entität(en)
  ein neutraler Platzhalterwert.
- Farbe neutral (kein Zustands-/Warnfarben-Konzept in v1).
- Tipp: siehe Hinweis zum Tap-Prinzip oben.

### Thermostate (`climate.*`)
- Eigenes Symbol, unabhängig von der Temperaturanzeige (die Temperatur-
  Anzeige selbst bezieht ihren Wert ausschließlich aus dem Bereichssensor
  bzw. `temperature_entities`, s. o.).
- Zeigt die Solltemperatur an (bei mehreren Thermostaten: des zuerst
  gefundenen bzw. – falls uneindeutig – ohne Wertanzeige, nur Symbol).
- Farbe neutral; färbt sich leicht orange, sobald mindestens ein Thermostat
  der Gruppe aktiv heizt (`hvac_action: heating`) – bzw. `climate_color`,
  falls gesetzt (überschreibt dann auch die Heiz-Hervorhebung).
- Tipp folgt dem allgemeinen Tap-Prinzip: ein Thermostat → direkt dessen
  Detaildialog; mehrere → Auswahlliste der Thermostate.
- Entitäten: automatisch ermittelt (Bereich + Label-Filter) oder, falls
  gesetzt, aus `climate_entities`.

### Fenster (`binary_sensor` mit `device_class: window`)
- Nur **Gesamtstatus**, kein Öffnungsgrad: „alle geschlossen“ oder „mindestens
  eines offen“.
- Farbe: auffällig (orange/rot), sobald mindestens eines offen ist; sonst
  neutral/grau bzw. dezentes Grün – bzw. `window_color`, falls gesetzt
  (ersetzt dann beide Zustandsfarben durch die feste Farbe).
- Tipp folgt immer dem allgemeinen Tap-Prinzip (reine Anzeige + Navigation zum
  Detail/Liste, kein Schalten – Fenstersensoren sind nicht schaltbar).
- Entitäten: automatisch ermittelt (Bereich + Label-Filter) oder, falls
  gesetzt, aus `window_entities`.

### Rollladen (`cover.*`)
- Ein Symbol, Gesamtstatus: ruhiges Blau, sobald mindestens ein Rollladen
  nicht vollständig geschlossen ist, sonst neutral/grau – bzw. `cover_color`,
  falls gesetzt.
- `cover_tap_action: toggle` (Standard): Ein Tipp schaltet **alle** Rollläden
  der Gruppe gemeinsam um – je nach aktuellem Gesamtstatus zwischen „alle
  auf“ und „alle zu“.
- `cover_tap_action: list`: folgt dem allgemeinen Tap-Prinzip (Detail/Auswahl
  statt Schalten).
- Entitäten: automatisch ermittelt (Bereich + Label-Filter) oder, falls
  gesetzt, aus `cover_entities`.

### Szenen (`scene.*`)
- Alle Szenen-Entitäten der Gruppe erscheinen als eigene Schaltflächen
  nebeneinander (Zeile unterhalb der Symbole).
- Tipp aktiviert die jeweilige Szene (`scene.turn_on`).
- Keine Hervorhebung der zuletzt aktivierten Szene; alle Szenen-Buttons
  bleiben neutral dargestellt und werden höchstens kurz beim Tippen visuell
  hervorgehoben (Tap-Feedback), nicht dauerhaft.
- Entitäten: automatisch ermittelt (Bereich + Label-Filter) oder, falls
  gesetzt, aus `scene_entities`.

### Pflanzen (`plant.*`)
- Ein Symbol, Gesamtstatus: auffällig/Warnfarbe, sobald mindestens eine
  Pflanze ein Problem meldet (Zustand `problem`), sonst neutral/grün – bzw.
  `plant_color`, falls gesetzt.
- Tipp folgt dem allgemeinen Tap-Prinzip (eine Pflanze → Detaildialog;
  mehrere → Auswahlliste).
- Entitäten: automatisch ermittelt (Bereich + Label-Filter) oder, falls
  gesetzt, aus `plant_entities`.

### „Weitere Entitäten“-Button
- Siehe Konfigurationsabschnitt oben. Erscheint nur, wenn
  `extra_button_entities` eine nicht-leere Liste ist, als letztes Element in
  der Symbolzeile (nach Pflanzen).
- Tipp öffnet immer eine Auswahlliste der konfigurierten Entitäten (auch bei
  nur einer); Tippen auf einen Listeneintrag öffnet dessen Detaildialog.
- Keine automatische Ermittlung, kein Label-Filter – die Liste ist
  ausschließlich manuell.

## Technische Hinweise

- Reine Frontend-Custom-Card (JavaScript/TypeScript), kein Backend-Code
  nötig. Zugriff auf Area-/Device-/Entity-Registrierung über die vom
  Frontend bereitgestellten `hass.areas`, `hass.devices`, `hass.entities`.
- Entität gehört automatisch zum Bereich, wenn `entity.area_id === area`
  **oder** (falls `entity.area_id` leer ist) `hass.devices[entity.device_id]
  ?.area_id === area`. Diese automatische Ermittlung gilt nur für Gruppen
  ohne gesetzte manuelle Entitäten-Liste.
- Deaktivierte oder versteckte Entitäten werden bei der automatischen
  Ermittlung nicht berücksichtigt. Eine manuell über `*_entities` gesetzte
  Entität wird unabhängig von ihrem Registrierungsstatus verwendet, sofern
  ein gültiger State dafür existiert.
- Temperatur und Luftfeuchtigkeit lesen ohne manuelle Liste
  `hass.areas[area].temperature_entity_id` bzw.
  `hass.areas[area].humidity_entity_id` (Felder der Home-Assistant-
  Bereichsregistrierung); diese beiden Elemente ignorieren in jedem Fall den
  Label-Filter, da sie nicht aus der automatischen Entitäts-Gruppierung nach
  Domain stammen.
- Icon-Fallback-Kette für die Kartenüberschrift: `config.icon` → `area.icon`
  → kein Icon. Icon-Hintergrundfläche und Icon-Farbe: `config.icon_color`
  → Theme-Primärfarbe (`var(--primary-color)`), Hintergrundfläche jeweils
  dieselbe Farbe mit stark reduzierter Deckkraft.
- Kartenhintergrund: `config.background_color` → Theme-Standard
  (`--ha-card-background`/Card-Hintergrund des Themes).
- Reihenfolge der Implementierung manueller Overrides: Für jede
  Elementgruppe zuerst prüfen, ob die zugehörige `*_entities`-Konfiguration
  nicht-leer ist; wenn ja, diese Liste (gefiltert auf existierende States)
  verwenden und die automatische Bereichs-/Label-Ermittlung für diese Gruppe
  überspringen; wenn nein, automatische Ermittlung wie bisher.
- Installation/Vertrieb: als Dashboard-Ressource (manuell) sowie über HACS /
  den Home-Assistant-Marketplace (daher `hacs.json` im Repo-Root vorsehen).
- Ziel-Dateiname der gebauten Ressource: `dist/advanced-room-card.js`
  (gebündelt, eine Datei, die HA als Dashboard-Ressource einbindet).
