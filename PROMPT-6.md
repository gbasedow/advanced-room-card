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

### 2. Pflanzen: Tipp/Liste zeigt die Bodenfeuchte-Sensor-Entität, nicht die `plant.*`-Entität
Jede Pflanze ist über die Home-Assistant-„Plant“-Integration eingerichtet
(ein Konfigurationseintrag je Pflanze). Pro Pflanzen-Gerät existieren
mindestens zwei Entitäten am selben Gerät: die `plant.*`-Entität (Zustand
`ok`/`problem`, bisher genutzt) und eine `sensor.*_soil_moisture`-Entität
(aktueller Bodenfeuchte-Prozentwert).

Bisher wurde beim Tippen (eine Pflanze) bzw. beim Info-Button/Zeilentipp in
der Liste (mehrere Pflanzen) der Detaildialog der `plant.*`-Entität
geöffnet, und die Liste zeigte das `moisture`-Attribut der
`plant.*`-Entität. Das ändert sich jetzt:

- **Automatische Ermittlung unverändert:** weiterhin alle `plant.*`-
  Entitäten im konfigurierten Bereich (+ Label-Filter) bzw. `plant_entities`.
- **Tile-Status unverändert:** „OK“/„Problem“ weiterhin aus dem Zustand
  (`ok`/`problem`) der `plant.*`-Entität(en); Kachel-Hintergrund bei
  Problem unverändert (siehe Runde 5, `plant_problem_color`).
- **Neu beim Tippen:** Statt des Detaildialogs der `plant.*`-Entität wird
  jetzt bei genau einer Pflanze direkt der Detaildialog der zugehörigen
  `sensor.*_soil_moisture`-Entität geöffnet (gleiches Gerät wie die
  `plant.*`-Entität – über die Geräte-Zuordnung auflösen, nicht über
  Namenskonvention raten).
- **Neu in der In-Card-Liste (mehrere Pflanzen):** Jede Zeile zeigt den
  aktuellen Wert der `sensor.*_soil_moisture`-Entität in Prozent (statt des
  `moisture`-Attributs der `plant.*`-Entität); ist dieser Sensorwert nicht
  verfügbar, ersatzweise weiter „OK“/„Problem“ anzeigen. Der Info-Button
  und ein Tipp auf die Zeile öffnen ebenfalls den Detaildialog der
  `sensor.*_soil_moisture`-Entität (nicht der `plant.*`-Entität).

Siehe SPEC.md, Abschnitt „Pflanzen (`plant.*`-Integration „Pflanzenmonitor“)
– Kachel“, für den vollständigen, aktualisierten Text.

### 3. Bugfix: Szenen-Buttons werden bei `unknown` fälschlich deaktiviert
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

- `src/advanced-room-card.ts` – Bedingung für die Thermostat-Farbe ändern
  (`hvac_mode !== 'off'` statt `hvac_action === 'heating'`); für Pflanzen
  neue Hilfsfunktion, die zu einer `plant.*`-Entität über das gemeinsame
  Gerät die zugehörige `sensor.*_soil_moisture`-Entität findet, und deren
  Entity-ID statt der `plant.*`-Entity-ID für Detaildialog/Listenwert
  verwendet; in `_renderScenes` die `disabled`-Bedingung für Szenen auf
  „kein State-Objekt oder `unavailable`“ ändern (nicht mehr
  `isAvailable()` direkt verwenden, bzw. eine eigene, szenenspezifische
  Prüfung einführen, die `unknown` als verfügbar behandelt).
- `src/data.ts` – ggf. Hilfsfunktion zur Geräte-/Entitäts-Auflösung
  (Pflanze → zugehöriger Bodenfeuchte-Sensor); ggf. neue Hilfsfunktion
  `isSceneAvailable()` (oder ähnlich), die nur `unavailable`/fehlendes
  State-Objekt als nicht verfügbar wertet, getrennt von der allgemeinen
  `isAvailable()`.

## Abschluss

Wie gewohnt: `npm run build` ausführen, auf offensichtliche Fehler prüfen,
alles in einem sinnvollen Commit (oder wenigen Commits) committen.
