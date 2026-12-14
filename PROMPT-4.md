# Startprompt – Runde 4 (Claude Code)

Lies zuerst `SPEC.md` (aktueller Stand, Runde 4) und `CLAUDE.md` in diesem
Repository neu ein. Die Karte existiert bereits (Runde 1–3 sind umgesetzt
und gemerged). Dieser Prompt beschreibt **nur die Änderungen** gegenüber dem
aktuellen Stand – kein Rebuild von Grund auf.

## Was zu tun ist

### 1. Layout-Überarbeitung (wichtigste Änderung dieser Runde)
Die bisherige einzelne Symbolzeile wird durch vier Bereiche untereinander
ersetzt (siehe SPEC.md Abschnitt „Layout“):

1. **Kopfbereich** (unverändert): großes Icon + Raumname. Keine
   Untertitelzeile (siehe SPEC.md „Offene Annahme“).
2. **Chip-Zeile** (neu, kleine Pills, reine Mess-/Statuswerte, feste
   Reihenfolge): Temperatur, Luftfeuchtigkeit, **Leistung (neu, siehe
   Punkt 2)**, Fenster.
3. **Kachel-Zeile** (neu, große Kacheln mit Icon + Beschriftungstext,
   optional Statuszeile je nach `show_tile_status`, feste Reihenfolge):
   Licht, Thermostat, Rollladen, Pflanzen, „Weitere Entitäten“-Button.
4. **Szenen-Zeile** (wie bisher, aber jetzt explizit als eigene Zeile ganz
   unten): kleine Buttons je Szene.

Neues Config-Feld `show_tile_status` (bool, Standard `true`): steuert, ob
die Kacheln aus Punkt 3 zusätzlich zu Icon+Beschriftung eine Statuszeile
zeigen (z. B. „An“, „Geschlossen“, „2/2“, Solltemperatur beim Thermostat).

Tap-Verhalten jedes Elements bleibt wie bisher spezifiziert (Toggle/Liste/
Direkt-Detail je nach Abschnitt in SPEC.md) – es ändert sich nur die
visuelle Darstellung (Chip vs. Kachel), nicht die Logik.

### 2. Neues Element: Leistung (Chip)
- Automatische Summe aller Leistungssensoren des Bereichs (`sensor.*` mit
  `device_class: power`, ersatzweise `unit_of_measurement: W`), abzüglich
  Label-Filter.
- Neue Config-Felder: `show_power` (bool, Standard `true`),
  `power_entities` (string[], manueller Override – ersetzt die
  automatische Ermittlung vollständig, wenn nicht-leer).
- Anzeige: Summe in Watt. Bei nicht verfügbaren Einzel-Entitäten werden
  diese bei der Summenbildung ausgelassen.
- Tap: genau eine Quell-Entität → direkt deren Detaildialog. Mehrere →
  Auswahlliste **aller** Leistungs-Entitäten, die zusätzlich zum Namen auch
  den **aktuellen Wert** jeder Entität zeigt (abweichend vom sonstigen
  Auswahllisten-Format, siehe SPEC.md Abschnitt „Leistung“).
- Ist weder automatisch noch manuell eine Leistungs-Entität vorhanden, wird
  der Chip komplett weggelassen.

### 3. Thermostat-Kachel: neues Icon + Sichtbarkeits-Bedingung
- Icon fest auf ein Heizkörper-Symbol (z. B. `mdi:radiator`) ändern –
  wechselt **nicht** bei aktivem Heizen, nur die Farbe (wie bisher: neutral
  → leicht orange bei `hvac_action: heating`, bzw. `climate_color` falls
  gesetzt).
- Neues Config-Feld `heating_sensor` (optional, Entity-ID eines
  `binary_sensor`, Editor-Beschriftung „Heizbetrieb“): Ist dieser Sensor
  auf `off`, wird die komplette Thermostat-Kachel ausgeblendet, unabhängig
  von `show_climate` und vorhandenen Thermostaten. Ist er `on` oder nicht
  gesetzt, gilt die normale Logik (`show_climate` + mindestens ein
  Thermostat vorhanden).

## Betroffene Dateien (voraussichtlich)

- `src/types.ts` – neue Config-Felder: `show_tile_status`, `show_power`,
  `power_entities`, `heating_sensor`.
- `src/data.ts` – Ermittlung der Leistungssensoren (automatisch +
  `power_entities`-Override), Summenbildung, Sichtbarkeits-Logik für
  Thermostat (`heating_sensor`-Check).
- `src/advanced-room-card.ts` – Rendering in vier Layout-Bereichen (Chips /
  Kacheln / Szenen-Zeile) statt einer einzelnen Symbolzeile, neues
  Thermostat-Icon, `show_tile_status`-Logik, Leistungs-Chip inkl. seiner
  abweichenden Auswahlliste mit Werten, `heating_sensor`-Sichtbarkeitscheck.
- `src/editor.ts` – neue Felder: `show_power`-Schalter, `show_tile_status`-
  Schalter, `power_entities`-Entity-Picker, `heating_sensor`-Entity-Picker
  (Domain `binary_sensor`, Beschriftung „Heizbetrieb“).
- `src/localize.ts` – neue Strings (de/en) für Leistung, Heizbetrieb,
  Editor-Beschriftungen.
- `README.md` – Konfigurationstabelle und Screenshot-Beschreibung
  aktualisieren.

## Abschluss

Wie gewohnt: `npm run build` ausführen, auf offensichtliche Fehler prüfen,
alles in einem sinnvollen Commit (oder wenigen Commits) committen.
