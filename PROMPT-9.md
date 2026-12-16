# Runde 9: Tipp-Verhalten bei Licht/Rollladen (mehrere Geräte) + neue Kopfbereich-Aktionen

Siehe `SPEC.md` für den vollständigen, aktuellen Stand. Diese Runde hat zwei
unabhängige Teile: (1) eine Anpassung am Tap-Verhalten der Licht- und
Rollladen-Kachel, (2) eine neue, konfigurierbare Tippaktion für das
Kopf-Icon/den Kartentitel. Alles andere bleibt unverändert.

## Teil 1: Licht/Rollladen – Tipp bei mehreren Geräten öffnet jetzt die Liste

Betrifft die Abschnitte „Licht (`light.*`) – Kachel“ und „Rollladen
(`cover.*`) – Kachel“ in `SPEC.md`.

**Ausgangslage (bisher):** Bei `light_tap_action`/`cover_tap_action: toggle`
(Standard) schaltet ein einfacher Tipp immer **alle** Lampen/Rollläden der
Gruppe gemeinsam um, unabhängig von der Anzahl. Langes Drücken/Doppelklick
öffnet bei genau einer Entität deren Detaildialog, bei mehreren die
In-Card-Auswahlliste.

**Neu:**

- Genau **eine** Lampe/ein Rollladen: Tipp schaltet weiterhin direkt um
  (unverändert). Langes Drücken/Doppelklick öffnet weiterhin deren
  Detaildialog (unverändert).
- **Mehrere** Lampen/Rollläden: Ein einfacher Tipp schaltet **nicht mehr**
  alle gemeinsam, sondern öffnet stattdessen die In-Card-Auswahlliste
  (dieselbe Liste wie bei `list`). Langes Drücken/Doppelklick öffnet bei
  mehreren weiterhin ebenfalls diese Liste – **unverändert**, schaltet bei
  `toggle` **nicht** alle gemeinsam.

**Wichtig – Abgrenzung zu `light_tap_action`/`cover_tap_action: list`:** Bei
`list` gilt weiterhin (wie in der vorherigen Fassung von Runde 9 geplant):
Tipp folgt dem allgemeinen Tap-Prinzip (Detail/Auswahl), und zusätzlich
schalten langes Drücken **oder** Doppelklick unabhängig von der Anzahl alle
Lampen/Rollläden der Gruppe gemeinsam um. **Dieses Gemeinsam-Schalten per
Geste gilt ausschließlich bei `list`, nicht bei `toggle`.** Das war in der
ursprünglichen Fassung dieses Prompts irrtümlich auch für `toggle`
vorgesehen – falls das bereits so umgesetzt wurde, bitte für `toggle`
zurücknehmen (langes Drücken/Doppelklick öffnet dort bei mehreren Geräten
nur die Liste, schaltet aber nicht alle gemeinsam).

**Ergebnis:** Bei mehreren Geräten unterscheiden sich `toggle` und `list` nur
noch im Verhalten von langem Drücken/Doppelklick (`toggle`: öffnet die
Liste; `list`: schaltet alle gemeinsam) – der Tipp selbst öffnet bei beiden
Einstellungen die Liste. Bei genau einem Gerät bleibt der bekannte
Unterschied bestehen (`toggle`: Tipp schaltet direkt; `list`: Tipp öffnet
den Detaildialog).

Die Felder `light_tap_action`/`cover_tap_action` bleiben unverändert
erhalten.

## Teil 2: Neue Tippaktionen für Kopf-Icon und Kartentitel

Betrifft den Kopfbereich (Abschnitt „Layout“, Punkt 1) und drei neue
Konfigurationsfelder.

- Icon und Titel (Kartenname) teilen sich **eine gemeinsame** Tippaktion für
  einfachen Tipp – **kein** separates Verhalten für Icon vs. Titel.
- Drei neue, unabhängig voneinander konfigurierbare Felder, jeweils im
  üblichen Home-Assistant-Aktionsschema (wie `tap_action`/
  `double_tap_action`/`hold_action` bei nativen Karten):
  - `header_tap_action` – einfacher Tipp
  - `header_double_tap_action` – Doppelklick
  - `header_hold_action` – langes Drücken
- Verfügbare Aktionstypen je Feld:
  - `none` (Standard, keine Aktion – entspricht dem bisherigen Verhalten
    ohne jegliche Reaktion auf Tipp/Doppelklick/Langdrücken)
  - `navigate` – Navigation zu einem Dashboard/einer Ansicht (Pfad
    konfigurierbar)
  - `more-info` – Detaildialog einer frei wählbaren Entität (Entity-Picker)
  - `toggle` – eine frei wählbare Entität umschalten (Entity-Picker)
  - `perform-action` – eine beliebige Home-Assistant-Aktion/einen Service
    ausführen (z. B. Skript oder Szene), mit Ziel-Entität/-Daten
    konfigurierbar
- Im visuellen Editor: drei Aktions-Picker (z. B. `ha-selector` vom Typ
  `ui_action`, wie bei anderen Karten für `tap_action` üblich) in einer
  eigenen Editor-Gruppe „Kopfbereich-Aktionen“, mit Hinweistext, dass sie für
  Icon und Titel gemeinsam gelten.
- `src/types.ts`: drei neue optionale Config-Felder vom üblichen
  Action-Config-Typ (wie ihn Home Assistant für `tap_action` etc. verwendet).
- Standard für alle drei: keine Aktion gesetzt → Kopfbereich reagiert wie
  bisher nicht auf Tipp/Doppelklick/Langdrücken.

## Nicht umsetzen
- Keine Änderungen an Fenster, Thermostat, Pflanzen, Szenen, Temperatur/
  Luftfeuchtigkeit/Leistung oder an sonstigen Farben/Layouts.
- Keine unterschiedliche Aktion für Icon vs. Titel – beide teilen sich
  dieselbe Konfiguration.
