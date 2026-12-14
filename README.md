# Advanced Room Card

Eine Home-Assistant-Lovelace-Custom-Card im Raumkachel-Stil, die sich allein
durch Angabe eines **Bereichs (Area)** automatisch mit den passenden
Entitäten füllt: Licht, Temperatur, Fenster, Rollläden, Szenen und Pflanzen.

```yaml
type: custom:advanced-room-card
area: wohnzimmer
```

Die vollständige Spezifikation steht in [`SPEC.md`](SPEC.md).

## Funktionen

| Element | Quelle | Anzeige | Tipp |
|---|---|---|---|
| Licht | `light.*` | farbig, sobald mindestens ein Licht an ist | `toggle`: alle Lichter gemeinsam an/aus; langes Drücken oder Doppelklick → Detail/Auswahl. `list`: Detail/Auswahl |
| Temperatur | `sensor` mit `device_class: temperature`, sonst `current_temperature` der `climate.*` | Mittelwert; Orange, sobald ein Thermostat heizt (`hvac_action: heating`) | Detail/Auswahl der Thermostate |
| Fenster | `binary_sensor` mit `device_class: window` | Warnfarbe, sobald mindestens eines offen ist | Detail/Auswahl |
| Rollladen | `cover.*` | Blau, sobald mindestens einer nicht ganz geschlossen ist | `toggle`: alle auf bzw. alle zu; langes Drücken oder Doppelklick → Detail/Auswahl. `list`: Detail/Auswahl |
| Szenen | `scene.*` | eigene Schaltflächen in einer zweiten Zeile | aktiviert die Szene (`scene.turn_on`) |
| Pflanzen | `plant.*` | Warnfarbe bei Zustand `problem`, sonst grün | Detail/Auswahl |

**Detail/Auswahl** heißt: Bei genau einer Entität öffnet sich direkt deren
Detaildialog (more-info), bei mehreren eine Auswahlliste, aus der man die
gewünschte Entität öffnet.

Elemente, für die es im Bereich keine Entität gibt, werden weggelassen. Die
Reihenfolge ist fest: Licht, Temperatur, Fenster, Rollladen, (Szenen),
Pflanzen.

## Konfiguration

Die Karte hat einen visuellen Editor (Bereich, Label, Name, Tipp-Aktionen) –
YAML ist nicht nötig.

| Feld | Pflicht | Standard | Beschreibung |
|---|---|---|---|
| `area` | ja | – | Area-ID, deren Entitäten angezeigt werden |
| `label` | nein | – | Label-ID; Entitäten mit diesem Label werden ausgeblendet (alle Gruppen) |
| `name` | nein | Bereichsname | Überschreibt den Kartentitel |
| `light_tap_action` | nein | `toggle` | `toggle` oder `list` |
| `cover_tap_action` | nein | `toggle` | `toggle` oder `list` |

Beispiel:

```yaml
type: custom:advanced-room-card
area: schlafzimmer
label: nicht_auf_raumkarte
name: Schlafen
light_tap_action: toggle
cover_tap_action: list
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
(`/local/advanced-room-card.js?v=1.0.0`), damit der Browser-Cache die neue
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

## Annahmen und Details zur Umsetzung

Wo SPEC.md keine eindeutige Vorgabe macht, gilt:

- **Bereichszugehörigkeit:** `entity.area_id === area`, oder – wenn die
  Entität keinen eigenen Bereich hat – der Bereich ihres Geräts.
  Deaktivierte und versteckte Entitäten werden ignoriert.
- **Entitäten mit Kategorie** (`entity_category: config` / `diagnostic`)
  werden ignoriert, wie bei der eingebauten Bereichskarte. Sonst flösse z. B.
  die Chiptemperatur einer Zwischensteckdose in die Raumtemperatur ein.
- **Temperatur:** Nicht numerische Werte (`unavailable`, `unknown`) zählen
  nicht. Liefert kein Temperatursensor einen gültigen Wert, wird auf die
  Thermostate zurückgegriffen. Ohne gültigen Wert wird „–“ angezeigt.
  Gibt es Temperatursensoren, aber **keine Thermostate**, öffnet ein Tipp
  Detail/Auswahl der Sensoren.
- **Licht-Toggle:** Ist mindestens ein Licht an, schaltet ein Tipp alle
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
  Name und Zustand jeder Entität; sortiert nach Name.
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
- `src/data.ts` – Bereichsauflösung, Gruppierung, Label-Filter, Statuswerte
- `src/gesture.ts` – Tipp / langes Drücken / Doppelklick
- `src/editor.ts` – visueller Editor (`ha-form`)
- `src/styles.ts` – Styles (nur Theme-Variablen)
- `src/localize.ts` – Texte (Deutsch / Englisch)

## Lizenz

MIT – siehe [LICENSE](LICENSE).
