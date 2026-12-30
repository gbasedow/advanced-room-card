# Runde 10: Version 1.9.0 – Fehlerbehebung Sammel-Buttons, Prozentanzeige im Overlay, Türen, Pflanzen-Overlay

Siehe `SPEC.md` für den vollständigen, aktuellen Stand. Diese Runde setzt die
dort bereits nachgetragenen Änderungen um. Keine Neuimplementierung, alles
andere bleibt unverändert. Die neue Version ist **1.9.0** (aktuell 1.8.0).

## Teil 1: Fehlerbehebung – Overlay schließt nicht nach Sammel-Buttons

Betrifft die Abschnitte „Auswahllisten (In-Card-Overlay)“ in `SPEC.md`.

**Fehler:** Die Sammel-Buttons „Alle an“ / „Alle aus“ (Licht) und „Alle auf“ /
„Alle zu“ (Rollladen) im Overlay schalten zwar, aber das Overlay bleibt
offen. Ursache: In `_renderOverlay()` rufen die Buttons nur `_setLights()`
bzw. `_setCovers()` auf, nichts ruft danach `_closeList()` auf.

**Soll:**

- Nach einem Tipp auf einen der vier Sammel-Buttons wird die Aktion
  ausgeführt und das Overlay danach sofort geschlossen.
- Das Schließen gilt auch, wenn kein Dienst aufgerufen wird (keine
  verfügbare Entität).
- Wichtig: `_setLights()` und `_setCovers()` werden auch vom Kachel-Tipp
  genutzt (`_toggleLights()`, `_toggleCovers()`). Das Schließen darf nur im
  Overlay-Button-Handler passieren, nicht in diesen gemeinsamen Funktionen.
- Ein Tipp auf eine einzelne Zeile (Einzel-Toggle) schließt das Overlay
  weiterhin nicht.

## Teil 2: Prozentanzeige im Overlay (nur dort)

Betrifft `_rowValue()` für die Gruppen `lights` und `covers`. Die Kacheln
auf der Karte selbst ändern sich nicht.

- Lampen: Helligkeit in Prozent aus dem Attribut `brightness` (0–255,
  umgerechnet auf 0–100 %, gerundet), Format wie bei den Pflanzen
  (`_formatNumber(…, 0)` plus ` %`). Ist die Lampe aus, bleibt „Aus“ (nicht
  „0 %“). Lampen ohne Helligkeitswert (nur an/aus) zeigen weiterhin „An“.
- Rollläden: Öffnung in Prozent aus `current_position` (0 % = geschlossen,
  100 % = ganz offen). Rollläden ohne Positionsangabe zeigen weiterhin den
  Status.
- Nicht verfügbare Entitäten zeigen weiterhin den bisherigen Text.

## Teil 3: Fenster-Chip berücksichtigt auch Türen

Betrifft `src/data.ts` (Datenermittlung `windows`), den Editor und die
Beschriftungen.

- Sensoren mit `device_class: window` **und** `device_class: door` gehören
  zur Gruppe `windows`. Kein eigener Tür-Chip, „offen“ zählt gemeinsam.
- Der tatsächlich wirksame Gerätetyp zählt (auch ein in Home Assistant per
  „Anzeigen als“ überschriebener).
- Die übrigen Filterregeln bleiben unverändert (Bereich über Entität,
  sonst Gerät; versteckte, deaktivierte, Konfigurations- und
  Diagnose-Entitäten werden ignoriert; Label-Filter).
- Beschriftungen, Tooltips, Listentitel und Editor-Texte, die bisher nur
  „Fenster“ nennen, so anpassen, dass sie Türen mit abdecken (z. B. „Fenster
  und Türen“), in beiden Sprachen in `src/localize.ts`.

## Teil 4: Pflanzen-Kachel öffnet immer das Overlay

Betrifft das Tipp-Verhalten der Pflanzen-Kachel.

- Ein Tipp öffnet immer die In-Card-Auswahlliste, auch bei genau einer
  Pflanze (bisher öffnete er bei einer Pflanze direkt den Detaildialog der
  Bodenfeuchte-Sensor-Entität).
- Die Zeilen im Overlay zeigen weiterhin die Bodenfeuchte in Prozent. Info-
  Button und Zeilen-Tipp öffnen weiterhin den Detaildialog der
  Bodenfeuchte-Sensor-Entität. Die Kachel selbst zeigt keinen Prozentwert.

## Abschluss

- Version auf **1.9.0** setzen (`package.json`, `package-lock.json`,
  Quellcode-Konstante, falls vorhanden, und README-Beispiele mit
  Versionsparameter).
- README aktualisieren (Türen im Fenster-Chip, Overlay schließt nach
  Sammel-Buttons, Prozentanzeige im Overlay, Pflanzen-Overlay).
- `npm run build` und `tsc --noEmit` müssen fehlerfrei laufen, danach
  `dist/advanced-room-card.js` neu gebaut einchecken (die GitHub-Action
  prüft, ob `dist/` aktuell ist).
- Offene Unklarheiten nach dem Prinzip aus `CLAUDE.md` mit der einfachsten,
  zum bisherigen Verhalten passenden Annahme lösen und im Pull Request bzw.
  Commit nennen.
