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
| `label` | nein | **Label für ausgeschlossene Entitäten.** Alle **automatisch ermittelten** Entitäten des Bereichs mit diesem Label werden ausgeblendet (gilt auch für die Leistungs-Summe). Wirkt **nicht** auf manuell festgelegte Entitäten – diese werden immer berücksichtigt. |
| `name` | nein | Überschreibt den Kartentitel. Leer = Bereichsname. |
| `icon` | nein | Überschreibt das große Icon neben dem Kartentitel. Leer = Bereichs-Icon (`area.icon`), ist auch das leer: kein Icon. |
| `icon_color` | nein | Farbe des großen Kopf-Icons und seiner runden Hintergrundfläche (Farbwähler). Leer = Theme-Primärfarbe. |
| `background_color` | nein | Hintergrundfarbe der gesamten Karte (Farbwähler). Leer = Theme-Standardhintergrund. |
| `show_tile_status` | nein (Standard `true`) | Ob die großen Kacheln (Licht, Thermostat, Rollladen, Pflanzen) zusätzlich zu Icon und Beschriftung eine Statuszeile zeigen (z. B. „An“, „Geschlossen“, „2/2“). Aus = nur Icon + Beschriftung. |
| `light_tap_action` | nein | `toggle` (Standard) oder `list` – siehe Abschnitt Licht. |
| `cover_tap_action` | nein | `toggle` (Standard) oder `list` – siehe Abschnitt Rollladen. |
| `heating_sensor` | nein | Binärsensor „Heizbetrieb“. Ist dieser Sensor **aus**, wird das gesamte Thermostat-Element ausgeblendet (unabhängig von `show_climate` und vorhandenen Thermostaten). Ist er an oder nicht gesetzt, gilt die normale Thermostat-Logik. |
| `header_tap_action` | nein | Aktion für einen einfachen Tipp auf das große Kopf-Icon **oder** den Kartentitel (beide teilen sich dieselbe Aktion, siehe Abschnitt „Kopfbereich“). Standard: keine Aktion. |
| `header_double_tap_action` | nein | Aktion für Doppelklick auf Kopf-Icon/Titel. Standard: keine Aktion. |
| `header_hold_action` | nein | Aktion für langes Drücken auf Kopf-Icon/Titel. Standard: keine Aktion. |

### Elemente ein-/ausblenden

Für jede Elementgruppe gibt es einen Schalter, der sie unabhängig von
vorhandenen Entitäten vollständig ein- oder ausblendet. Standard: alle an.

| Feld | Standard | Beschreibung |
|---|---|---|
| `show_light` | `true` | Licht-Kachel anzeigen. |
| `show_temperature` | `true` | Temperatur-Chip anzeigen. |
| `show_humidity` | `true` | Luftfeuchtigkeit-Chip anzeigen. |
| `show_power` | `true` | Leistungs-Chip anzeigen. |
| `show_climate` | `true` | Thermostat-Kachel anzeigen (zusätzlich zur `heating_sensor`-Bedingung, siehe oben). |
| `show_window` | `true` | Fenster-Chip anzeigen. |
| `show_cover` | `true` | Rollladen-Kachel anzeigen. |
| `show_scenes` | `true` | Szenen-Buttons anzeigen. |
| `show_plants` | `true` | Pflanzen-Kachel anzeigen. |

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
| `power_entities` | Leistung (sonst automatische Summe, siehe Abschnitt „Leistung“) |
| `window_entities` | Fenster und Türen (`binary_sensor`, `device_class: window` oder `door`) |
| `cover_entities` | Rollladen (`cover.*`) |
| `scene_entities` | Szenen (`scene.*`) |
| `plant_entities` | Pflanzen (`plant.*`) |

Der Label-Filter (`label`) wirkt ausschließlich auf automatisch ermittelte
Entitäten. Eine manuell in einer der obigen Listen eingetragene Entität wird
immer berücksichtigt, auch wenn sie das konfigurierte Label trägt.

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
| `light_color` | Licht-Kachel |
| `climate_color` | Thermostat-Kachel (überschreibt auch die Heiz-Hervorhebung) |
| `window_color` | Fenster-Chip (ersetzt **nur** die Farbe für den Zustand „offen“; der Zustand „geschlossen“ bleibt immer neutral) |
| `cover_color` | Rollladen-Kachel |
| `plant_color` | Pflanzen-Kachel (Icon/Text) |
| `plant_background_color` | Pflanzen-Kachel – Hintergrundfarbe der Kachel im Normalzustand (alle Pflanzen OK); die Pflanzen-Kachel hat als einzige **immer** einen farbigen Hintergrund. Standard: keine feste Hex-Farbe, sondern eine passende neutrale/grüne Theme-Farbe. |
| `plant_problem_color` | Pflanzen-Kachel – Hintergrundfarbe der Kachel bei mindestens einer Pflanze mit Problem (ersetzt dann `plant_background_color`). Konfigurierbar über Farbwähler; Standard: keine feste Hex-Farbe, sondern eine passende Warnfarbe aus dem aktiven Home-Assistant-Theme (z. B. `--error-color`). |
| `icon_color` | Kopf-Icon (siehe oben) |

Temperatur-, Luftfeuchtigkeit- und Leistungs-Chip sowie Szenen-Buttons
bleiben farblich neutral (kein Farbwähler, kein Zustandsfarben-Konzept in
v1).

### Button „Weitere Entitäten“

Zusätzlich zu den festen Elementgruppen gibt es optional **einen** Button
(als große Kachel, siehe Layout-Abschnitt), der eine vom Nutzer frei
definierte Liste von Entitäten als Auswahlliste öffnet (z. B. für Entitäten,
die in keine der obigen Kategorien passen).

| Feld | Pflicht | Beschreibung |
|---|---|---|
| `extra_button_entities` | nein | Liste von Entitäts-IDs. Ist die Liste leer/nicht gesetzt, erscheint der Button nicht. |
| `extra_button_name` | nein | Beschriftung/Tooltip des Buttons. Standard: „Weitere“. |
| `extra_button_icon` | nein | Icon des Buttons. Standard: `mdi:dots-horizontal`. |

Tipp auf den Button öffnet immer eine Auswahlliste der konfigurierten
Entitäten (unabhängig von deren Anzahl, auch bei nur einer); Tippen auf einen
Listeneintrag öffnet dessen Detaildialog. Keine automatische Ermittlung,
kein Label-Filter.

### Visueller Editor

Die Karte besitzt einen **visuellen Editor** in Home Assistant; kein
manuelles YAML notwendig. Der Editor ist in nachvollziehbare Abschnitte
gegliedert (z. B. als `ha-expansion-panel`-Gruppen oder `ha-form`-Sections):

1. **Grundeinstellungen:** Bereich (Area-Picker), Label (Label-Picker,
   beschriftet „Label für ausgeschlossene Entitäten“, mit Hinweistext, dass
   so gekennzeichnete Entitäten des Bereichs nicht automatisch angezeigt
   werden), Name (Textfeld), Icon (Icon-Picker), Icon-Farbe (Farbwähler),
   Hintergrundfarbe (Farbwähler), Statuszeile in Kacheln anzeigen (Schalter).
2. **Elemente anzeigen:** neun Schalter (acht Elemente + Heizbetrieb siehe
   unten), je mit Beschriftung des Elements.
3. **Tap-Verhalten:** die beiden Auswahlfelder `light_tap_action` /
   `cover_tap_action`.
4. **Kopfbereich-Aktionen:** drei Home-Assistant-Aktions-Picker (wie beim
   nativen `tap_action`/`double_tap_action`/`hold_action` anderer Karten,
   z. B. `ha-selector` vom Typ `ui_action`) für `header_tap_action`,
   `header_double_tap_action`, `header_hold_action` – mit Beschriftung, dass
   sie für Icon und Titel gemeinsam gelten.
5. **Farben:** Farbwähler je Symbol (siehe oben).
6. **Manuelle Entitäten:** je Elementgruppe ein Entity-Picker mit
   Mehrfachauswahl (`multiple: true`), inkl. Leistungssensoren.
7. **Thermostat-Bedingung:** Entity-Picker (`domain: binary_sensor`) mit
   Beschriftung „Heizbetrieb“ für `heating_sensor`.
8. **Weitere Entitäten:** Entity-Picker (Mehrfachauswahl), Textfeld für Name,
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
  unabhängig von ihrer Domain – auch aus der Leistungs-Summe. Manuell
  gesetzte Entitäten sind davon ausgenommen.
- **Ein-/Ausblenden:** Jede Elementgruppe kann unabhängig per
  `show_*`-Schalter komplett deaktiviert werden (siehe oben). Das
  Thermostat-Element hat zusätzlich die `heating_sensor`-Bedingung.
- **Fehlendes Element:** Ist eine Gruppe aktiviert, aber weder automatisch
  noch manuell eine Entität vorhanden (z. B. keine Pflanzen im Bereich), wird
  ihr Chip/ihre Kachel einfach weggelassen – kein Platzhalter.
- **Theme:** Farben und Typografie leiten sich aus den Home-Assistant-Theme-
  Variablen ab (keine hartkodierten Farben, die das Theme ignorieren),
  sofern keine individuelle Farbe (`*_color`/`background_color`) gesetzt
  ist.
- **Responsive:** Die Karte passt sich automatisch an die verfügbare Breite
  an (volle Breite auf dem Handy, Chips/Kacheln brechen bei Bedarf um). Kein
  festes Höhen-Layout.
- **Standardbreite:** In einer `sections`-Ansicht belegt die Karte ohne
  explizite `grid_options` standardmäßig die volle Sektionsbreite (12
  Spalten), nicht nur die Hälfte. Der Nutzer kann das weiterhin über eigene
  `grid_options` auf der Karteninstanz verkleinern.

## Layout

Die Karte gliedert sich in vier Bereiche untereinander:

1. **Kopfbereich:** Großes, deutlich sichtbares Icon (siehe `icon`/
   `icon_color`) vor dem Bereichsnamen (bzw. `name`), auf einer runden/
   abgerundeten farbigen Fläche (Primärfarbe des Themes in stark
   abgeschwächter Deckkraft als Hintergrund, Icon selbst in der vollen
   Primärfarbe – bzw. in `icon_color`, falls gesetzt), ähnlich einer
   Area-Card-Kachel. Der Raumname wird in **fest etwas größerer Schrift**
   dargestellt als in der bisherigen Umsetzung (nicht konfigurierbar, keine
   eigene Einstellung dafür). Keine Untertitelzeile (z. B. „N Geräte aktiv“)
   in v1 – diese Information wird nicht dargestellt.
   **Tippaktion:** Icon und Titel teilen sich **eine gemeinsame** Tippaktion
   (`header_tap_action`) – kein separates Verhalten für Icon vs. Titel.
   Zusätzlich gibt es je eine eigene, optionale Aktion für Doppelklick
   (`header_double_tap_action`) und langes Drücken (`header_hold_action`).
   Jede der drei Aktionen kann unabhängig konfiguriert werden, nach dem
   üblichen Home-Assistant-Aktionsschema: `none` (Standard, keine Aktion),
   `navigate` (Navigation zu einem Dashboard/einer Ansicht, mit Pfad),
   `more-info` (Detaildialog einer frei wählbaren Entität), `toggle` (eine
   frei wählbare Entität umschalten) oder `perform-action` (eine beliebige
   Home-Assistant-Aktion/einen Service ausführen, z. B. ein Skript oder eine
   Szene, mit Ziel-Entität/-Daten). Ist keine der drei Aktionen gesetzt,
   verhält sich der Kopfbereich wie bisher (keine Reaktion auf Tipp).
2. **Chip-Zeile** (schmale, kleine Pills/Chips – reine Mess-/Statuswerte, in
   fester Reihenfolge): **Temperatur, Luftfeuchtigkeit, Leistung, Fenster.**
   Jeder Chip bleibt gemäß seinem jeweiligen Tap-Prinzip (siehe Abschnitt
   „Elemente im Detail“) antippbar.
3. **Kachel-Zeile** (große Kacheln mit Icon + Beschriftungstext, optional
   einer Statuszeile je nach `show_tile_status` – alles, was bedient wird
   oder eine Auswahlliste öffnet, in fester Reihenfolge): **Licht,
   Thermostat, Rollladen, Pflanzen, „Weitere Entitäten“-Button.** Jede
   Kachel zeigt mindestens Icon und eine kurze Beschriftung (z. B. „Licht“,
   „Thermostat“, „Rollladen“, „Pflanzen“, bzw. `extra_button_name`); ist
   `show_tile_status` an, zusätzlich eine kurze Statuszeile (z. B. „An“,
   „Geschlossen“, „2/2“, Solltemperatur beim Thermostat).
   **Kompakte Darstellung (neuer Standard, nicht konfigurierbar):** Die
   Kacheln sind flacher als bisher, mit kleinerem Icon und kleinerer,
   schmalerer Schrift für Beschriftung und Statuszeile – deutlich
   kompakter als die ursprüngliche Umsetzung, damit mehrere Raumkarten
   (eine je Bereich) auf einem Dashboard nebeneinander/untereinander nicht
   zu viel Platz beanspruchen. Es gibt dafür **keinen** separaten
   „kompakt“-Schalter – die kompakte Darstellung ist der einzige Stil.
4. **Szenen-Zeile:** ganz unten, eigene Zeile mit kleinen Schaltflächen je
   Szenen-Entität (wie bisher).

Chips/Kacheln brechen bei schmaler Kartenbreite responsive um (siehe
„Responsive“ oben).

## Auswahllisten (In-Card-Overlay)

Überall dort, wo laut „Elemente im Detail“ eine **Auswahlliste** geöffnet
wird (mehrere Entitäten in einer Gruppe), erscheint diese **innerhalb der
Karte** als Overlay/Bottom-Sheet – **nicht** als natives Home-Assistant-
More-Info-Popup über dem ganzen Bildschirm. Vorbild ist ein abgerundetes
Panel, das über der (im Hintergrund abgedunkelten/inaktiven) Karte
eingeblendet wird:

- **Titel** oben links: Name der Gruppe (z. B. „Licht“, „Thermostate“,
  „Rollladen“, „Pflanzen“, „Leistung“, bzw. `extra_button_name`).
- **Schließen-Button** (×) oben rechts. Das Overlay schließt außerdem, wenn
  auf die abgedunkelte Karte außerhalb des Panels getippt wird, oder erneut
  auf den auslösenden Chip/die Kachel.
- **Eine Zeile pro Entität:** Icon, Name, aktueller Zustand/Wert (z. B.
  „20°“ bei Thermostaten, Wattzahl bei Leistungssensoren, aktuelle
  Bodenfeuchtigkeit in Prozent bei Pflanzen statt nur „OK“/„Problem“ –
  siehe Abschnitt „Pflanzen“; **Helligkeit in Prozent bei Lampen** und
  **Öffnung in Prozent bei Rollläden**, siehe unten), sowie ein eigener **Info-Button** (ⓘ) am
  Zeilenende, der den normalen Home-Assistant-Detaildialog (more-info)
  dieser einzelnen Entität öffnet (bei Pflanzen abweichend: der zugehörigen
  Bodenfeuchte-Sensor-Entität – siehe Abschnitt „Pflanzen“).
- **Tippen auf die Zeile selbst** (außerhalb des Info-Buttons):
  - Bei **schaltbaren** Gruppen (Licht, Rollladen) schaltet dies die
    einzelne Entität um (toggle) – Hinweistext unten im Panel: „Antippen
    schaltet einzeln.“
  - Bei **nicht schaltbaren** Gruppen (Thermostate, Pflanzen, Leistung,
    „Weitere Entitäten“) öffnet Tippen auf die Zeile ebenfalls direkt den
    Detaildialog (wie der Info-Button) – kein Umschalten, da es keine
    sinnvolle Toggle-Aktion gibt.
- **Prozentanzeige in den Zeilen (nur im Overlay, nicht auf den Kacheln):**
  - Lampen: statt „An“ die Helligkeit in Prozent (Attribut `brightness`,
    0–255, umgerechnet auf 0–100 % und gerundet). Ist die Lampe aus, steht
    weiterhin „Aus“, **nicht** „0 %“. Lampen ohne Helligkeitsregelung (nur
    an/aus) zeigen weiterhin „An“.
  - Rollläden: statt „Offen“/„Geschlossen“ die Öffnung in Prozent (Attribut
    `current_position`; 0 % = geschlossen, 100 % = ganz offen, wie Home
    Assistant sie liefert). Rollläden ohne Positionsangabe zeigen weiterhin
    den Status.
- **Sammel-Buttons unten im Panel**, nur bei schaltbaren Gruppen: „Alle an“
  / „Alles aus“ bei Licht; „Alle auf“ / „Alle zu“ bei Rollladen – schalten
  alle Entitäten der Liste gemeinsam (dieselbe Aktion wie der Toggle-Tipp
  auf die Kachel selbst bei genau einer Entität).
  **Das Overlay schließt sich sofort**, nachdem ein Sammel-Button getippt
  wurde (Dienstaufruf ausführen, dann Overlay schließen). Das gilt auch,
  wenn kein Dienst aufgerufen wird, weil keine Entität verfügbar ist. Ein
  Tippen auf eine einzelne Zeile (Einzel-Toggle) schließt das Overlay
  **nicht**.

Dieses Overlay-Verhalten gilt für jede Gruppe, die laut den folgenden
Abschnitten „eine Auswahlliste öffnet“ – es ersetzt dort überall das
generische native Auswahl-Popup durch die obige In-Card-Darstellung.

## Elemente im Detail

Allgemeines Tap-Prinzip, das für Fenster, Thermostate und Pflanzen **immer**
gilt, für Licht/Rollladen gilt, wenn deren `*_tap_action` auf `list` steht,
und für Temperatur/Luftfeuchtigkeit gilt, sobald dort **mehrere** manuelle
Entitäten gesetzt sind:
- Genau **eine** Entität in der Gruppe → Tipp öffnet direkt deren
  Detaildialog (more-info).
- **Mehrere** Entitäten → Tipp öffnet eine Auswahlliste der Entitäten als
  In-Card-Overlay (siehe Abschnitt „Auswahllisten (In-Card-Overlay)“ oben);
  Tippen auf einen Listeneintrag öffnet dessen Detaildialog (bzw. schaltet
  ihn einzeln um, bei den dort genannten schaltbaren Gruppen).

Temperatur und Luftfeuchtigkeit beziehen sich im Normalfall (keine oder genau
eine manuelle Entität) auf **genau eine** Sensor-Entität – aus der
Bereichskonfiguration oder aus einer einzelnen manuell gesetzten Entität –
und öffnen dann immer direkt deren Detaildialog, nie eine Auswahlliste.

Leistung weicht leicht vom allgemeinen Prinzip ab: Die Auswahlliste bei
mehreren Leistungs-Entitäten zeigt zusätzlich zum Namen den **aktuellen
Wert** jeder Entität an (siehe Abschnitt „Leistung“).

### Licht (`light.*`) – Kachel
- Icon + Beschriftung „Licht“, optional Statuszeile (z. B. „An“/„Aus“).
- Zustandsfarbe: farbig/aktiv (bzw. `light_color`, falls gesetzt), sobald
  mindestens eine Lampe der Gruppe an ist, sonst neutral/grau.
- `light_tap_action: toggle` (Standard):
  - Genau **eine** Lampe: Ein einfacher Tipp schaltet sie direkt um (toggle);
    langes Drücken/Doppelklick öffnet deren Detaildialog.
  - **Mehrere** Lampen: Ein einfacher Tipp schaltet **nicht** mehr alle
    gemeinsam, sondern öffnet stattdessen die In-Card-Auswahlliste (siehe
    Abschnitt „Auswahllisten (In-Card-Overlay)“). Langes Drücken/Doppelklick
    öffnet ebenfalls diese Liste (unverändert zum bisherigen Verhalten) –
    schaltet bei `toggle` **nicht** alle gemeinsam.
- `light_tap_action: list`: folgt dem allgemeinen Tap-Prinzip oben (Tipp
  öffnet immer Detail/Auswahl, kein Schalten per Tipp). Zusätzlich: Langes
  Drücken **oder** Doppelklick schalten unabhängig von der Anzahl alle
  Lampen der Gruppe gemeinsam um (toggle); bei genau einer Lampe hat das
  denselben Effekt wie deren einzelnes Umschalten. **Dieses
  Gemeinsam-Schalten per Geste gilt nur bei `light_tap_action: list`**, nicht
  bei `toggle`.
  - Damit unterscheiden sich `toggle` und `list` bei **mehreren** Lampen nur
    noch im Verhalten von langem Drücken/Doppelklick (bei `toggle`: öffnet
    die Liste; bei `list`: schaltet alle gemeinsam), beim Tipp selbst öffnen
    beide die Liste.
- Entitäten: automatisch ermittelt (Bereich + Label-Filter) oder, falls
  gesetzt, aus `light_entities`.

### Temperatur – Chip
- Quelle: standardmäßig die Entität, die in der Home-Assistant-
  **Bereichskonfiguration** als Temperatursensor hinterlegt ist
  (`area.temperature_entity_id`). Ist `temperature_entities` gesetzt,
  ersetzt diese Liste die Bereichskonfiguration vollständig.
- Ist weder ein Bereichssensor noch `temperature_entities` vorhanden, wird
  der Chip komplett weggelassen (keine Anzeige, kein Platzhalter, kein
  Rückgriff auf Thermostate oder andere Sensoren).
- Bei genau einer Quell-Entität zeigt die Karte deren aktuellen Wert; bei
  mehreren (nur über `temperature_entities` möglich) den Mittelwert der
  verfügbaren Werte. Ist die Entität (bzw. sind alle Entitäten) gerade nicht
  verfügbar, wird ein neutraler Platzhalterwert angezeigt (Chip bleibt
  sichtbar).
- Farbe immer neutral/grau – der Chip hat **keine** Zustands-Hervorhebung
  mehr (weder bei aktivem Heizen noch bei `hvac_mode` ungleich `off`); diese
  Hervorhebung ist vollständig auf die Thermostat-Kachel verlagert (siehe
  dort). Der Temperatur-Chip zeigt unabhängig vom Thermostat-Zustand immer
  nur den reinen Temperaturwert.
- Tipp: siehe Hinweis zum Tap-Prinzip oben (direkt bei einer Quell-Entität,
  Auswahlliste bei mehreren über `temperature_entities`).

### Luftfeuchtigkeit – Chip
- Quelle: standardmäßig die Entität, die in der Home-Assistant-
  **Bereichskonfiguration** als Luftfeuchtigkeitssensor hinterlegt ist
  (`area.humidity_entity_id`). Ist `humidity_entities` gesetzt, ersetzt
  diese Liste die Bereichskonfiguration vollständig.
- Ist weder ein Bereichssensor noch `humidity_entities` vorhanden, wird der
  Chip komplett weggelassen.
- Bei genau einer Quell-Entität zeigt die Karte deren aktuellen Wert in
  Prozent; bei mehreren den Mittelwert. Bei nicht verfügbarer(n) Entität(en)
  ein neutraler Platzhalterwert.
- Farbe neutral (kein Zustands-/Warnfarben-Konzept in v1).
- Tipp: siehe Hinweis zum Tap-Prinzip oben.

### Leistung – Chip
- Quelle: standardmäßig alle automatisch im Bereich ermittelten
  Leistungssensoren (`sensor.*` mit `device_class: power`, bzw. Einheit
  „W“), abzüglich des Label-Filters. Ist `power_entities` gesetzt, ersetzt
  diese Liste die automatische Ermittlung vollständig.
- Ist weder automatisch noch manuell ein Leistungssensor vorhanden, wird der
  Chip komplett weggelassen.
- Zeigt die **Summe** der aktuellen Werte aller Quell-Entitäten in Watt
  (nicht verfügbare Entitäten werden bei der Summenbildung ausgelassen).
- Farbe neutral (kein Zustands-/Warnfarben-Konzept in v1).
- Tipp: Bei genau einer Quell-Entität öffnet der Tipp direkt deren
  Detaildialog. Bei mehreren öffnet der Tipp das In-Card-Overlay (siehe
  oben) mit **allen** Leistungs-Entitäten, das neben dem Namen zusätzlich
  deren aktuellen Wert in Watt zeigt (keine Sammel-Buttons, da Leistung
  keine schaltbare Gruppe ist); Tippen auf einen Listeneintrag öffnet
  dessen Detaildialog.

### Thermostat – Kachel (`climate.*`)
- Icon: Heizkörper-Symbol (z. B. `mdi:radiator`), fest – wechselt **nicht**
  bei aktivem Heizen (nur die Farbe ändert sich, siehe unten).
- Zeigt die Solltemperatur (bzw. bei `show_tile_status: false` nur Icon +
  Beschriftung „Thermostat“ ohne Wert); bei mehreren Thermostaten mit
  uneindeutiger Solltemperatur ggf. ohne Wertanzeige, nur Icon +
  Beschriftung.
- Sichtbarkeit: Die Kachel erscheint nur, wenn `show_climate` an ist **und**
  (kein `heating_sensor` konfiguriert **oder** dessen Zustand `on` ist)
  **und** mindestens ein Thermostat (automatisch oder über
  `climate_entities`) vorhanden ist. Ist `heating_sensor` konfiguriert und
  dessen Zustand `off`, wird die Kachel immer ausgeblendet, unabhängig von
  vorhandenen Thermostaten.
- Farbe neutral; färbt sich leicht orange, sobald mindestens eines der
  dargestellten Thermostate **aktiv heizt** (`hvac_action: heating`) – bzw.
  `climate_color`, falls gesetzt (überschreibt dann auch diese
  Hervorhebung). Der reine `hvac_mode` (z. B. nur „nicht aus“, aber gerade
  nicht aktiv heizend) ist für die Farbgebung **nicht** die Bedingung –
  maßgeblich ist wieder allein `hvac_action: heating`.
- Tipp folgt dem allgemeinen Tap-Prinzip: ein Thermostat → direkt dessen
  Detaildialog; mehrere → Auswahlliste der Thermostate.
- Entitäten: automatisch ermittelt (Bereich + Label-Filter) oder, falls
  gesetzt, aus `climate_entities`.

### Fenster und Türen (`binary_sensor` mit `device_class: window` oder `door`) – Chip
- Der Chip berücksichtigt Sensoren vom Typ **Fenster** (`window`) **und** vom
  Typ **Tür** (`door`) gemeinsam. Es gibt keinen eigenen Tür-Chip: „offen“
  zählt für beide Typen zusammen. Maßgeblich ist der tatsächlich wirksame
  Gerätetyp der Entität (auch ein in Home Assistant per „Anzeigen als“
  überschriebener Typ). Beschriftungen, Tooltips und Listentitel, die bisher
  nur „Fenster“ nennen, werden so angepasst, dass sie auch Türen abdecken
  (z. B. „Fenster und Türen“).
- Nur **Gesamtstatus**, kein Öffnungsgrad: „alle geschlossen“ oder „mindestens
  eines offen“.
- Farbe: auffällig (orange/rot), sobald mindestens eines offen ist – bzw.
  `window_color`, falls gesetzt (ersetzt dann **nur** die Farbe für den
  Zustand „offen“). Im geschlossenen Zustand bleibt es immer bei der
  neutralen/grauen bzw. dezent grünen Standardfarbe, unabhängig von
  `window_color`.
- Tipp folgt immer dem allgemeinen Tap-Prinzip (reine Anzeige + Navigation zum
  Detail/Liste, kein Schalten – Fenstersensoren sind nicht schaltbar).
- Entitäten: automatisch ermittelt (Bereich + Label-Filter) oder, falls
  gesetzt, aus `window_entities`.

### Rollladen (`cover.*`) – Kachel
- Icon + Beschriftung „Rollladen“, optional Statuszeile (z. B.
  „Geschlossen“/„Offen“).
- Zustandsfarbe: ruhiges Blau, sobald mindestens ein Rollladen nicht
  vollständig geschlossen ist, sonst neutral/grau – bzw. `cover_color`,
  falls gesetzt.
- `cover_tap_action: toggle` (Standard):
  - Genau **ein** Rollladen: Ein einfacher Tipp schaltet ihn direkt um
    (zwischen auf/zu, je nach aktuellem Status); langes Drücken/Doppelklick
    öffnet dessen Detaildialog.
  - **Mehrere** Rollläden: Ein einfacher Tipp schaltet **nicht** mehr alle
    gemeinsam, sondern öffnet stattdessen die In-Card-Auswahlliste (siehe
    Abschnitt „Auswahllisten (In-Card-Overlay)“). Langes Drücken/Doppelklick
    öffnet ebenfalls diese Liste (unverändert zum bisherigen Verhalten) –
    schaltet bei `toggle` **nicht** alle gemeinsam.
- `cover_tap_action: list`: folgt dem allgemeinen Tap-Prinzip (Tipp öffnet
  immer Detail/Auswahl, kein Schalten per Tipp). Zusätzlich: Langes Drücken
  **oder** Doppelklick schalten unabhängig von der Anzahl alle Rollläden der
  Gruppe gemeinsam um (auf/zu je nach Gesamtstatus); bei genau einem
  Rollladen hat das denselben Effekt wie dessen einzelnes Umschalten.
  **Dieses Gemeinsam-Schalten per Geste gilt nur bei `cover_tap_action:
  list`**, nicht bei `toggle`.
  - Damit unterscheiden sich `toggle` und `list` bei **mehreren** Rollläden
    nur noch im Verhalten von langem Drücken/Doppelklick (bei `toggle`:
    öffnet die Liste; bei `list`: schaltet alle gemeinsam), beim Tipp selbst
    öffnen beide die Liste.
- Entitäten: automatisch ermittelt (Bereich + Label-Filter) oder, falls
  gesetzt, aus `cover_entities`.

### Szenen (`scene.*`) – eigene Zeile unten
- Alle Szenen-Entitäten der Gruppe erscheinen als eigene, kleine
  Schaltflächen nebeneinander in einer eigenen Zeile ganz unten (unterhalb
  der großen Kacheln).
- Tipp aktiviert die jeweilige Szene (`scene.turn_on`).
- Keine Hervorhebung der zuletzt aktivierten Szene; alle Szenen-Buttons
  bleiben neutral dargestellt und werden höchstens kurz beim Tippen visuell
  hervorgehoben (Tap-Feedback), nicht dauerhaft.
- **Bugfix: `unknown` ist bei Szenen kein „nicht verfügbar“.** Der Zustand
  einer `scene.*`-Entität ist der Zeitstempel ihrer letzten Aktivierung;
  solange eine Szene noch nie ausgelöst wurde, steht sie auf `unknown` –
  das ist ihr **normaler Ausgangszustand**, kein Fehler. Ein Szenen-Button
  darf deshalb **nicht** deaktiviert/blass dargestellt werden, wenn der
  Zustand `unknown` ist. Deaktiviert wird ein Szenen-Button ausschließlich,
  wenn die Entität tatsächlich `unavailable` ist oder gar nicht (mehr)
  existiert. (Betrifft die allgemeine „nicht verfügbar“-Prüfung, die bisher
  für alle Elementtypen einheitlich sowohl `unknown` als auch `unavailable`
  als nicht verfügbar wertet – für Szenen ist das zu korrigieren, für alle
  anderen Elementtypen bleibt es wie bisher.)
- Entitäten: automatisch ermittelt (Bereich + Label-Filter) oder, falls
  gesetzt, aus `scene_entities`.

### Pflanzen (`plant.*`-Integration „Pflanzenmonitor“) – Kachel
- **Datenquelle:** Jede Pflanze ist in Home Assistant über die „Plant“-
  Integration eingerichtet (ein eigener Konfigurationseintrag je Pflanze,
  z. B. „Porzellanpflanze 1“), die pro Pflanze u. a. eine `plant.*`-Entität
  mit Gesamtzustand (`ok`/`problem`) **sowie** eine zugehörige
  Bodenfeuchte-`sensor.*`-Entität (z. B.
  `sensor.porzellanpflanze_buro_soil_moisture`, Prozentwert) erzeugt – beide
  gehören zum selben Gerät. Die Karte ermittelt automatisch **alle**
  Pflanzen-Geräte dieser Integration im konfigurierten Bereich (Bereich +
  Label-Filter, wie bei den übrigen Elementen) oder, falls gesetzt, aus
  `plant_entities` (Liste der `plant.*`-Entitäten; die zugehörige
  Bodenfeuchte-Entität wird dann automatisch über das gemeinsame Gerät
  aufgelöst).
- Icon + Beschriftung „Pflanzen“, optional Statuszeile (z. B. „OK“/
  „Problem“).
- Zustandsfarbe (Icon/Text): auffällig/Warnfarbe, sobald mindestens eine
  Pflanze ein Problem meldet (Zustand `problem` der jeweiligen
  `plant.*`-Entität), sonst neutral/grün – bzw. `plant_color`, falls
  gesetzt.
- **Kachel-Hintergrund: immer farbig (anders als bei den übrigen
  Kacheln).** Die Pflanzen-Kachel hat – abweichend von Licht, Thermostat
  und Rollladen, die standardmäßig keinen farbigen Hintergrund haben – **im
  Normalzustand (alle Pflanzen OK) immer** einen farbigen Hintergrund,
  nicht erst bei einem Problem. Zwei eigene, zusätzliche Farbfelder:
  - `plant_background_color`: Hintergrundfarbe der Kachel im Normalzustand
    (alle Pflanzen OK). Konfigurierbar über Farbwähler; im Standard
    (nichts eingestellt) **keine hartcodierte Farbe**, sondern eine
    passende neutrale/grüne Farbe aus dem aktiven Home-Assistant-Theme,
    damit sie sich automatisch an helles/dunkles Theme anpasst.
  - `plant_problem_color`: Hintergrundfarbe der Kachel, sobald mindestens
    eine Pflanze ein Problem meldet – ersetzt dann `plant_background_color`.
    Konfigurierbar über Farbwähler; im Standard (nichts eingestellt) keine
    hartcodierte Farbe, sondern eine passende Warnfarbe aus dem aktiven
    Theme (z. B. `--error-color`).
  Betroffen ist **nur die Pflanzen-Kachel selbst**, nicht die gesamte
  Karte.
- **Tipp-Verhalten (abweichend vom sonstigen allgemeinen Tap-Prinzip):**
  Ein Tipp auf die Pflanzen-Kachel öffnet **immer** die In-Card-Auswahlliste,
  unabhängig von der Anzahl der Pflanzen – auch bei **genau einer** Pflanze.
  Die Kachel selbst zeigt keinen Prozentwert.
- In der Auswahlliste (siehe „Auswahllisten (In-Card-Overlay)“) zeigt jede
  Zeile statt eines reinen „OK“/„Problem“-Texts die **aktuelle
  Bodenfeuchtigkeit** der Pflanze in Prozent (aktueller Wert der
  zugehörigen `sensor.*_soil_moisture`-Entität, nicht das `moisture`-
  Attribut); ist der Wert nicht verfügbar, ersatzweise weiter
  „OK“/„Problem“ (Zustand der `plant.*`-Entität). Der **Info-Button** (ⓘ)
  und ein Tippen auf die Zeile öffnen ebenfalls direkt den Detaildialog der
  Bodenfeuchte-Sensor-Entität (nicht der `plant.*`-Entität).
- Entitäten: automatisch ermittelt (Bereich + Label-Filter) oder, falls
  gesetzt, aus `plant_entities`.

### „Weitere Entitäten“ – Kachel
- Siehe Konfigurationsabschnitt oben. Erscheint nur, wenn
  `extra_button_entities` eine nicht-leere Liste ist, als letzte Kachel der
  Kachel-Zeile.
- Icon: `extra_button_icon` (Standard `mdi:dots-horizontal`); Beschriftung:
  `extra_button_name` (Standard „Weitere“).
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
- Leistungssensoren werden automatisch anhand `device_class: power` (bzw.
  ersatzweise `unit_of_measurement: W`) unter den Bereichs-Entitäten der
  Domain `sensor` ermittelt.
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
- Thermostat-Sichtbarkeit: `show_climate` **und**
  (`heating_sensor` nicht gesetzt **oder** `hass.states[heating_sensor].state
  === "on"`) **und** Thermostat-Gruppe nicht leer.
- Installation/Vertrieb: als Dashboard-Ressource (manuell) sowie über HACS /
  den Home-Assistant-Marketplace (daher `hacs.json` im Repo-Root vorsehen).
- Ziel-Dateiname der gebauten Ressource: `dist/advanced-room-card.js`
  (gebündelt, eine Datei, die HA als Dashboard-Ressource einbindet).

## Offene Annahme (v1)

Die Untertitelzeile unterhalb des Raumnamens (z. B. „N Geräte aktiv“, wie im
Referenz-Screenshot einer anderen Karte) wird in v1 **nicht** umgesetzt, da
dies in der Abstimmung nicht abschließend bestätigt wurde. Der Kopfbereich
zeigt daher nur Icon + Raumname, ohne Untertitel. Falls gewünscht, kann dies
in einer weiteren Runde ergänzt werden.
