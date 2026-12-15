# Startprompt – Runde 5 (Claude Code)

Lies zuerst `SPEC.md` (aktueller Stand, Runde 5) und `CLAUDE.md` in diesem
Repository neu ein. Die Karte existiert bereits (Runde 1–4 sind umgesetzt
und gemerged). Dieser Prompt beschreibt **nur die Änderungen** gegenüber dem
aktuellen Stand – kein Rebuild von Grund auf.

## Was zu tun ist

### 1. Kompaktere Kacheln als neuer Standard (kein neues Config-Feld)
Die großen Kacheln (Licht, Thermostat, Rollladen, Pflanzen, „Weitere
Entitäten“) werden deutlich kompakter: flacher, kleineres Icon, kleinere
und schmalere Schrift für Beschriftung und Statuszeile. Es gibt **keinen**
„kompakt“-Schalter – das ist der einzige, neue Standard-Stil (ersetzt die
bisherige, größere Darstellung komplett). Hintergrund: Mehrere
Raumkarten (eine je Bereich) sollen auf einem Dashboard nebeneinander
Platz finden, ohne zu lang/unruhig zu wirken. Siehe SPEC.md Abschnitt
„Layout“, Unterpunkt „Kompakte Darstellung“.

### 2. Auswahllisten als In-Card-Overlay statt nativem Popup
**Wichtigste inhaltliche Änderung dieser Runde.** Überall, wo bisher bei
mehreren Entitäten eine Auswahlliste geöffnet wurde (Licht, Thermostate,
Rollladen, Pflanzen, Leistung, „Weitere Entitäten“), erscheint diese jetzt
**innerhalb der Karte** als Overlay/Bottom-Sheet, nicht mehr als natives
Home-Assistant-More-Info-Popup. Siehe SPEC.md, neuer Abschnitt
„Auswahllisten (In-Card-Overlay)“, für die genaue Gestaltung:

- Panel über der (im Hintergrund abgedunkelten) Karte, mit Titel (Name der
  Gruppe) oben links und Schließen-Button (×) oben rechts.
- Pro Zeile: Icon, Name, aktueller Zustand/Wert, Info-Button (ⓘ) → öffnet
  den normalen Detaildialog dieser Entität.
- Tippen auf eine Zeile selbst: bei **schaltbaren** Gruppen (Licht,
  Rollladen) schaltet das die einzelne Entität um (Hinweistext „Antippen
  schaltet einzeln.“); bei **nicht schaltbaren** Gruppen (Thermostate,
  Pflanzen, Leistung, Weitere Entitäten) öffnet es direkt den Detaildialog.
- Bei schaltbaren Gruppen zusätzlich zwei Sammel-Buttons unten im Panel:
  „Alle an“/„Alles aus“ (Licht) bzw. „Alle auf“/„Alle zu“ (Rollladen).
- Schließen: ×-Button, Tippen außerhalb des Panels auf die abgedunkelte
  Karte, oder erneutes Tippen auf den auslösenden Chip/die Kachel.

Dies betrifft die Implementierung von `_detailOrList` (bzw. der
entsprechenden Stelle in `src/advanced-room-card.ts`) grundlegend: statt
eines nativen Dialogs/Popups wird ein eigenes, in der Karte gerendertes
Overlay-Element benötigt (z. B. als zusätzlicher Zustand/eigenes
Lit-Template, das bedingt über den normalen Karteninhalt gelegt wird).

### 3. Pflanzenliste: Bodenfeuchtigkeit statt nur „OK“/„Problem“
In der In-Card-Auswahlliste der Pflanzen (siehe Punkt 2) zeigt jede Zeile
statt eines reinen Status-Texts die **aktuelle Bodenfeuchtigkeit** der
jeweiligen Pflanze in Prozent (Attribut `moisture` der `plant.*`-Entität).
Ist der Wert nicht verfügbar, ersatzweise weiter „OK“/„Problem“ anzeigen.
Die Kachel selbst (Status in der Kachel-Zeile, nicht die Liste) bleibt wie
bisher bei „OK“/„Problem“.

### 4. Licht/Rollladen bei `*_tap_action: toggle`: langes Drücken/Doppelklick weiterhin zur Liste
Bei `light_tap_action: toggle` (bereits bisheriges Verhalten bei Licht) und
neu auch bei `cover_tap_action: toggle` gilt: Der einfache Tipp schaltet
weiterhin **alle** Entitäten der Gruppe gemeinsam um. **Zusätzlich** öffnet
langes Drücken (oder Doppelklick) bei genau einer Entität direkt deren
Detaildialog, bei mehreren die neue In-Card-Auswahlliste aus Punkt 2 (nicht
mehr ein natives Popup) – inhaltlich identisch zur Liste, die bei
`*_tap_action: list` ohnehin schon per einfachem Tipp erscheint, hier eben
zusätzlich zum Toggle-Tipp statt an dessen Stelle.

### 5. Farben: Fenster nur im Zustand „offen“, neuer Problem-Hintergrund bei Pflanzen
- **`window_color`:** Gilt künftig **nur noch für den Zustand „offen“**
  (mindestens ein Fenster offen). Der Zustand „alle geschlossen“ bleibt
  immer bei der neutralen/grünlichen Standardfarbe, unabhängig von
  `window_color`. Bisher ersetzte `window_color` beide Zustandsfarben –
  das ändert sich jetzt.
- **Neues Feld `plant_problem_color`:** Zusätzlich zur bestehenden Icon-/
  Textfarbe (`plant_color`) wird jetzt bei mindestens einer Pflanze im
  Zustand `problem` **der Hintergrund der Pflanzen-Kachel selbst** (nicht
  die gesamte Karte) farbig hinterlegt. Die Farbe ist über das neue
  Config-Feld `plant_problem_color` einstellbar (Farbwähler im Editor).
  **Wichtig für den Standardwert:** Ist nichts gesetzt, **keinen
  hartcodierten Hex-Wert** verwenden, sondern eine Theme-CSS-Variable wie
  `var(--error-color)` (mit sinnvollem Fallback), damit die Standardfarbe
  automatisch zum jeweils aktiven Home-Assistant-Theme (hell/dunkel) passt.
  Ohne Problem bleibt der Kachel-Hintergrund neutral wie bei den anderen
  Kacheln.
- Editor: neuer Farbwähler für `plant_problem_color` im Abschnitt „Farben“,
  analog zu den bestehenden Farbfeldern.

### 6. Editor: Label-Feld umbenennen
Das Editor-Feld für `label` heißt künftig **„Label für ausgeschlossene
Entitäten“** (statt nur „Label“), mit kurzem Hinweistext, dass so markierte
Entitäten des Bereichs von der automatischen Ermittlung ausgeschlossen
werden (wirkt wie bisher nicht auf manuell gesetzte Entitäten-Listen).

### 7. Raumname im Kopfbereich etwas größer
Der Bereichs-/Raumname im Kopfbereich (neben dem großen Icon) wird in fest
etwas größerer Schrift dargestellt als bisher – keine neue Einstellung
dafür, einfach ein größerer, fest codierter Wert in den Styles.

### 8. Thermostat-Kachel: Hervorhebung ab "nicht aus" statt nur "aktiv heizt"
Bisher färbte sich die Thermostat-Kachel orange, sobald mindestens ein
Thermostat aktiv heizt (`hvac_action: heating`). Das wird jetzt breiter:
Die Kachel färbt sich bereits, sobald mindestens ein Thermostat der Gruppe
**nicht ausgeschaltet** ist, also `hvac_mode` ungleich `off` (egal ob
gerade aktiv geheizt wird oder der Modus z. B. nur "Auto"/"Heizen" ohne
aktuelle Heizleistung ist). `hvac_action: heating` ist für die Farbgebung
nicht mehr relevant. `climate_color`, falls gesetzt, überschreibt diese
Hervorhebung weiterhin wie bisher.

### Nicht umsetzen
Ein Auf-/Zuklappen der Karte (collapsible) war zwischenzeitlich im
Gespräch, wurde vom Nutzer aber wieder verworfen – **nicht** umsetzen,
kein entsprechendes Config-Feld einbauen.

## Betroffene Dateien (voraussichtlich)

- `src/advanced-room-card.ts` – neues In-Card-Overlay (Rendering,
  Zustandsverwaltung „welche Gruppe ist gerade als Liste geöffnet“),
  kompaktere Kachel-Templates.
- `src/styles.ts` – neue Styles für Overlay (abgedunkelter Hintergrund,
  Panel, Listenzeilen, Sammel-Buttons) sowie angepasste, kompaktere
  Kachel-Styles (kleinere Schrift/Icons).
- `src/data.ts` – ggf. Hilfsfunktionen für Toggle-Aktionen einzelner
  Entitäten in der Liste (Licht/Rollladen); Auslesen des `moisture`-
  Attributs für die Pflanzenliste.
- `src/localize.ts` – neue Strings (de/en): „Alle an“, „Alles aus“, „Alle
  auf“, „Alle zu“, „Antippen schaltet einzeln.“
- `README.md` – Screenshot-Beschreibung ggf. aktualisieren.

## Abschluss

Wie gewohnt: `npm run build` ausführen, auf offensichtliche Fehler prüfen,
alles in einem sinnvollen Commit (oder wenigen Commits) committen.
