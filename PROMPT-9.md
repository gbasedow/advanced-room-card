# Runde 9: Tipp-/Gesten-Verhalten bei Licht und Rollladen überarbeitet

Siehe `SPEC.md` für den vollständigen, aktuellen Stand. Diese Runde ändert
ausschließlich das Tap-/Gesten-Verhalten der Licht- und Rollladen-Kachel
(Abschnitte „Licht (`light.*`) – Kachel“ und „Rollladen (`cover.*`) –
Kachel“ in `SPEC.md`). Alles andere bleibt unverändert.

## Ausgangslage (bisheriges Verhalten)

- `light_tap_action`/`cover_tap_action: toggle` (Standard): Ein einfacher
  Tipp schaltet immer **alle** Lampen/Rollläden der Gruppe gemeinsam um,
  unabhängig von der Anzahl. Langes Drücken/Doppelklick öffnet bei genau
  einer Entität deren Detaildialog, bei mehreren die In-Card-Auswahlliste.
- `light_tap_action`/`cover_tap_action: list`: Ein einfacher Tipp folgt dem
  allgemeinen Tap-Prinzip (bei einer Entität Detaildialog, bei mehreren
  Auswahlliste). Kein gemeinsames Schalten per Geste vorgesehen.

## Neues Verhalten (diese Runde)

### 1. `toggle`: bei mehreren Entitäten öffnet der Tipp jetzt die Liste statt zu schalten

Bisher hat ein einfacher Tipp bei `toggle` **immer** alle Lampen/Rollläden
gemeinsam geschaltet, auch wenn mehrere in der Gruppe sind. Das wird
umgedreht:

- Genau **eine** Lampe/ein Rollladen: Tipp schaltet weiterhin direkt um
  (unverändert).
- **Mehrere** Lampen/Rollläden: Ein einfacher Tipp schaltet **nicht mehr**
  alle gemeinsam, sondern öffnet stattdessen die In-Card-Auswahlliste
  (dieselbe Liste wie bei `list`). Innerhalb der Liste kann weiterhin
  einzeln geschaltet werden oder über die vorhandenen Sammel-Buttons („Alle
  an“/„Alle aus“ bzw. „Alle auf“/„Alle zu“) alle gemeinsam.

### 2. Langes Drücken/Doppelklick schalten jetzt alle gemeinsam (bei beiden Einstellungen)

Sowohl bei `toggle` (im Mehrere-Entitäten-Fall) als auch bei `list` gilt ab
sofort einheitlich: **Langes Drücken oder Doppelklick** (beide Gesten lösen
dieselbe Aktion aus) schalten alle Lampen bzw. alle Rollläden der Gruppe
gemeinsam um – bei Licht also „alle an“/„alle aus“ je nach aktuellem
Gesamtstatus, bei Rollladen „alle auf“/„alle zu“ je nach aktuellem
Gesamtstatus. Das ist die **Umkehrung** des bisherigen Verhaltens: bisher
öffnete Langdrücken/Doppelklick die Liste (zusätzlich zum Tipp), jetzt löst
es stattdessen das gemeinsame Schalten aus, während der Tipp die Liste öffnet
bzw. (bei einer Entität) direkt schaltet.

### Ergebnis: `toggle` und `list` unterscheiden sich nur noch bei genau einer Entität

- Genau **eine** Lampe/ein Rollladen:
  - `toggle`: Tipp schaltet direkt um.
  - `list`: Tipp öffnet den Detaildialog.
  - Langes Drücken/Doppelklick schalten bei beiden Einstellungen die (einzige)
    Entität um – entspricht hier demselben Effekt wie das einzelne
    Umschalten.
- **Mehrere** Lampen/Rollläden: `toggle` und `list` verhalten sich **identisch**
  – Tipp öffnet die In-Card-Auswahlliste, langes Drücken/Doppelklick schaltet
  alle gemeinsam.

Die Einstellung `light_tap_action`/`cover_tap_action` bleibt als Feld
erhalten (keine Entfernung aus Editor/Typen), auch wenn sich `toggle` und
`list` bei mehreren Entitäten jetzt gleich verhalten – der Unterschied bleibt
bei genau einer Entität bestehen.

## Nicht umsetzen
- Keine Änderungen an Fenster, Thermostat, Pflanzen, Szenen, Temperatur/
  Luftfeuchtigkeit/Leistung oder an sonstigen Farben/Layouts.
- Keine unterschiedliche Behandlung von langem Drücken vs. Doppelklick –
  beide lösen immer dieselbe Aktion aus.
