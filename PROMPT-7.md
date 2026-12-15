# Startprompt – Runde 7 (Claude Code)

Lies zuerst `SPEC.md` (aktueller Stand, Runde 7) und `CLAUDE.md` in diesem
Repository neu ein. Die Karte existiert bereits (Runde 1–6 sind umgesetzt
und gemerged). Dieser Prompt beschreibt **nur die Änderung** gegenüber dem
aktuellen Stand – kein Rebuild von Grund auf.

## Was zu tun ist

### 1. Bugfix: Szenen-Buttons werden bei `unknown` fälschlich deaktiviert
**Gefundener Fehler (reale Beobachtung im Testdashboard):** Eine Szene, die
noch nie ausgelöst wurde, steht auf Zustand `unknown` – das ist bei
`scene.*`-Entitäten der **normale Ausgangszustand** (ihr Zustand ist der
Zeitstempel der letzten Aktivierung), kein Fehler- oder
„nicht verfügbar“-Zustand. Die aktuelle `isAvailable()`-Prüfung
(`src/data.ts`) behandelt `unknown` aber pauschal wie `unavailable` und
deaktiviert dadurch den Szenen-Button (`?disabled=${!isAvailable(...)}` in
`_renderScenes`, `src/advanced-room-card.ts`), was ihn – mangels eigener
`:disabled`-Gestaltung in `src/styles.ts` – blass/heller in der
Browser-Standard-Darstellung zeigt, statt normal wie bereits mindestens
einmal ausgelöste Szenen.

**Fix, nur für Szenen-Buttons:** Ein Szenen-Button wird nur noch
deaktiviert, wenn die Entität **tatsächlich** `unavailable` ist oder gar
keinen State-Objekt mehr hat (z. B. Entität entfernt) – **nicht** mehr
allein wegen `unknown`. Für alle anderen Elementtypen (Licht, Thermostat,
Fenster, Rollladen, Pflanzen, Leistung, Weitere Entitäten) bleibt die
bisherige `isAvailable()`-Logik (sowohl `unknown` als auch `unavailable`
gelten dort weiter als nicht verfügbar) unverändert – dort ist das
korrekt, nur bei Szenen nicht.

Siehe SPEC.md, Abschnitt „Szenen“, für den vollständigen Text.

### 2. Pflanzen-Kachel: immer ein farbiger Hintergrund (neues Feld `plant_background_color`)
Bisher hatte die Pflanzen-Kachel nur bei einem Problem einen farbigen
Hintergrund (`plant_problem_color`, Runde 5/6), im Normalzustand (alle
Pflanzen OK) wie die übrigen Kacheln keinen. Das ändert sich jetzt: Die
Pflanzen-Kachel soll als **einzige** Kachel **immer** einen farbigen
Hintergrund haben – auch im Normalzustand.

- **Neues Feld `plant_background_color`:** Hintergrundfarbe der
  Pflanzen-Kachel im Normalzustand (alle Pflanzen OK). Farbwähler im
  Editor, analog zu den bestehenden Farbfeldern. Standard (nichts
  eingestellt): **keine hartcodierte Farbe**, sondern eine passende
  neutrale/grüne Farbe aus dem aktiven Home-Assistant-Theme (z. B.
  `var(--state-icon-active-color)` o. Ä. – nicht fest verdrahtet, damit es
  sich an helles/dunkles Theme anpasst).
- **`plant_problem_color` (unverändert aus Runde 5/6):** Ersetzt
  `plant_background_color`, sobald mindestens eine Pflanze ein Problem
  meldet.
- Betroffen ist nur die Pflanzen-Kachel selbst, nicht die gesamte Karte.
- Editor: neuer Farbwähler für `plant_background_color` im Abschnitt
  „Farben“, direkt neben `plant_problem_color`.

Siehe SPEC.md, Abschnitt „Pflanzen“, für den vollständigen Text.

## Betroffene Dateien (voraussichtlich)

- `src/advanced-room-card.ts` – in `_renderScenes` die `disabled`-
  Bedingung für Szenen ändern (nicht mehr die allgemeine `isAvailable()`
  direkt verwenden); Pflanzen-Kachel-Template so anpassen, dass der
  Hintergrund immer gesetzt wird (`plant_background_color`/Theme-Default
  im Normalzustand, `plant_problem_color` bei Problem).
- `src/data.ts` – neue Hilfsfunktion, z. B. `isSceneAvailable()`, die nur
  `unavailable`/fehlendes State-Objekt als nicht verfügbar wertet,
  getrennt von der allgemeinen `isAvailable()` (die für alle anderen
  Elementtypen unverändert bleibt).
- `src/editor.ts` – neuer Farbwähler für `plant_background_color`.
- `src/types.ts` – neues Config-Feld `plant_background_color`.

## Abschluss

Wie gewohnt: `npm run build` ausführen, auf offensichtliche Fehler prüfen,
alles in einem sinnvollen Commit committen.
