# Startprompt – Runde 6 (Claude Code)

Lies zuerst `SPEC.md` (aktueller Stand, Runde 6) und `CLAUDE.md` in diesem
Repository neu ein. Die Karte existiert bereits (Runde 1–5 sind umgesetzt
und gemerged). Dieser Prompt beschreibt **nur die Änderungen** gegenüber dem
aktuellen Stand – kein Rebuild von Grund auf.

## Was zu tun ist

### 1. Thermostat-Kachel: Hervorhebung ab "nicht aus" statt nur "aktiv heizt"
Bisher färbte sich die Thermostat-Kachel orange, sobald mindestens ein
Thermostat aktiv heizt (`hvac_action: heating`). Das wird jetzt breiter:
Die Kachel färbt sich bereits, sobald mindestens ein Thermostat der Gruppe
**nicht ausgeschaltet** ist, also `hvac_mode` ungleich `off` (egal ob
gerade aktiv geheizt wird oder der Modus z. B. nur „Auto“/„Heizen“ ohne
aktuelle Heizleistung ist). `hvac_action: heating` ist für die Farbgebung
nicht mehr relevant. `climate_color`, falls gesetzt, überschreibt diese
Hervorhebung weiterhin wie bisher. Siehe SPEC.md, Abschnitt „Thermostat –
Kachel“.

<!-- Weitere Punkte (z. B. Pflanzen-Datenquelle) folgen, sobald geklärt. -->

## Betroffene Dateien (voraussichtlich)

- `src/advanced-room-card.ts` – Bedingung für die Thermostat-Farbe ändern
  (`hvac_mode !== 'off'` statt `hvac_action === 'heating'`).

## Abschluss

Wie gewohnt: `npm run build` ausführen, auf offensichtliche Fehler prüfen,
alles in einem sinnvollen Commit (oder wenigen Commits) committen.
