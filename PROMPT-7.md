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

## Betroffene Dateien (voraussichtlich)

- `src/advanced-room-card.ts` – in `_renderScenes` die `disabled`-
  Bedingung für Szenen ändern (nicht mehr die allgemeine `isAvailable()`
  direkt verwenden).
- `src/data.ts` – neue Hilfsfunktion, z. B. `isSceneAvailable()`, die nur
  `unavailable`/fehlendes State-Objekt als nicht verfügbar wertet,
  getrennt von der allgemeinen `isAvailable()` (die für alle anderen
  Elementtypen unverändert bleibt).

## Abschluss

Wie gewohnt: `npm run build` ausführen, auf offensichtliche Fehler prüfen,
alles in einem sinnvollen Commit committen.
