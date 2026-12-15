# Runde 8: Heizen-Hervorhebung von Temperatur-Chip auf Thermostat-Kachel verlagern

Siehe `SPEC.md` für den vollständigen, aktuellen Stand. Diese Runde ändert
nur die Hervorhebungs-Logik der Thermostat-Kachel und des Temperatur-Chips
("Temperatur"-Element im Chip-Riegel).

## 1. Thermostat-Kachel: wieder `hvac_action: heating` statt `hvac_mode`

In Runde 6 wurde die Thermostat-Kachel so geändert, dass sie sich orange
färbt, sobald ein Thermostat nur **nicht ausgeschaltet** ist
(`hvac_mode` ungleich `off`). Das wird jetzt zurückgenommen:

- Die Thermostat-Kachel färbt sich wieder genau dann orange, wenn
  mindestens eines der dargestellten Thermostate **aktiv heizt**
  (`hvac_action: heating`).
- `climate_color`, falls gesetzt, überschreibt diese Hervorhebung weiterhin
  wie bisher.
- Praktisch bedeutet das: der Helfer, der bisher für den Temperatur-Chip
  verwendet wurde (`anyClimateHeating` in `src/data.ts`, geprüft über
  `hvac_action === "heating"`), ist jetzt auch für die Thermostat-Kachel die
  maßgebliche Bedingung – nicht mehr `hvac_mode !== "off"`.

## 2. Temperatur-Chip: keine Hervorhebung mehr, immer grau

Der Temperatur-Chip im Chip-Riegel ("Raumtemperatur") verliert seine
Farb-Hervorhebung komplett:

- Der Chip bleibt **immer** neutral/grau, unabhängig davon, ob ein
  Thermostat im Raum aktiv heizt oder nicht.
- Der Zusatztext „· Heizen" (bzw. die entsprechende Statustext-Ergänzung),
  der bisher bei aktivem Heizen zusätzlich zum Temperaturwert angezeigt
  wurde, entfällt ebenfalls – der Chip zeigt nur noch den reinen
  Temperaturwert (bzw. den neutralen Platzhalter, falls nicht verfügbar).
- Die `heating`-Variable/Berechnung (`anyClimateHeating(hass,
  room.climates)`) wird aus der Chip-Darstellung (`_chips()` in
  `src/advanced-room-card.ts`) entfernt bzw. nicht mehr für `emphasis`,
  `color` oder `stateText` des Temperatur-Chips verwendet.

## Nicht umsetzen
- Keine weiteren Änderungen an anderen Elementen oder Farben.
