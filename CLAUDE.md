# CLAUDE.md

Projektregeln für Claude Code in diesem Repository.

## Grundlage

`SPEC.md` ist die verbindliche Spezifikation der Advanced Room Card. Jede
Implementierungsentscheidung richtet sich danach. Bei Unklarheiten in der
Spezifikation: sinnvollste, am Prinzip "Tap: eine Entität → Detail, mehrere →
Auswahl" orientierte Annahme treffen und kurz im Commit oder in README.md
dokumentieren, statt den Nutzer zu unterbrechen.

## Vorgehen

- Möglichst **wenige Meilensteine**: Die Karte in einem Durchgang bauen statt
  in vielen kleinen Zwischenschritten. Kein Rückfragen für Details, die
  SPEC.md bereits klärt.
- Reihenfolge, falls doch in Schritten gearbeitet wird: (1) Projekt-Setup und
  Build-Kette, (2) Datenermittlung (Area/Device/Entity-Auflösung, Gruppierung,
  Label-Filter), (3) Darstellung aller Elemente, (4) Tap-/Service-Logik,
  (5) visueller Editor, (6) README.

## Build & Test

- Node/TypeScript- oder JavaScript-Custom-Card mit `lit`, gebündelt über
  Rollup (oder gleichwertig) zu einer einzelnen Datei
  `dist/advanced-room-card.js`.
- Vor jedem Abschluss: `npm run build` (bzw. das eingerichtete Build-Skript)
  ausführen und sicherstellen, dass es fehlerfrei durchläuft.
- Kein Home-Assistant-Testinstanz-Zugriff in diesem Repo vorausgesetzt –
  Korrektheit wird durch sorgfältiges Lesen der SPEC.md und Code-Review
  sichergestellt, nicht durch Live-Tests gegen eine echte HA-Instanz.

## Commit

- Am Ende der Umsetzung alles in einem sinnvoll benannten Commit (oder
  wenigen Commits) in dieses Repository committen.
