# Advanced Room Card – Spezifikation

Eine Home-Assistant-Lovelace-Custom-Card, die sich allein durch Angabe eines
**Bereichs (Area)** automatisch mit den passenden Entitäten füllt.

## Konfiguration

| Feld | Pflicht | Beschreibung |
|---|---|---|
| `area` | ja | Area-ID, deren Entitäten die Karte darstellt |
| `label` | nein | Label-ID; alle Entitäten des Bereichs mit diesem Label werden auf der Karte ausgeblendet |
| `name` | nein | Überschreibt den Kartentitel; bleibt das Feld leer, wird der Home-Assistant-Bereichsname verwendet |
| `light_tap_action` | nein | `toggle` (Standard) oder `list` – siehe Abschnitt Licht |
| `cover_tap_action` | nein | `toggle` (Standard) oder `list` – siehe Abschnitt Rollladen |

Die Karte besitzt einen **visuellen Editor** in Home Assistant mit Auswahlfeldern
für Bereich (Area-Picker), Label (Label-Picker), Name (Textfeld) und den beiden
Tap-Action-Optionen (Auswahl toggle/list). Kein manuelles YAML notwendig.

## Allgemeine Prinzipien

- **Automatisches Füllen:** Die Karte ermittelt selbst, welche Entitäten zum
  angegebenen Bereich gehören (direkt zugeordnet oder über das Gerät), und
  gruppiert sie nach Domain/Device-Class.
- **Label-Filter:** Ist `label` gesetzt, werden alle Entitäten des Bereichs mit
  diesem Label aus **allen** Gruppen entfernt, unabhängig von ihrer Domain.
- **Fehlendes Element:** Gibt es im Bereich keine Entität einer Gruppe (z. B.
  keine Pflanzen), wird deren Symbol/Bereich auf der Karte einfach weggelassen
  – kein Platzhalter.
- **Reihenfolge:** Feste Standardreihenfolge der Elemente: Licht, Temperatur,
  Fenster, Rollladen, Szenen, Pflanzen. Nicht konfigurierbar (v1).
- **Darstellung:** Raumkachel-Stil. Bereichsname (bzw. `name`) als Überschrift
  oben. Darunter eine Zeile mit den Status-Symbolen, darunter – falls
  vorhanden – eine Zeile mit den Szenen-Buttons.
- **Theme:** Farben und Typografie leiten sich aus den Home-Assistant-Theme-
  Variablen ab (keine hartkodierten Farben, die das Theme ignorieren).
- **Responsive:** Die Karte passt sich automatisch an die verfügbare Breite an
  (volle Breite auf dem Handy, Symbole brechen bei Bedarf um). Kein festes
  Höhen-Layout.

## Elemente im Detail

Allgemeines Tap-Prinzip, das für Fenster, Temperatur und Pflanzen **immer**
gilt, und für Licht/Rollladen gilt, wenn deren `*_tap_action` auf `list` steht:
- Genau **eine** Entität in der Gruppe → Tipp öffnet direkt deren
  Detaildialog (more-info).
- **Mehrere** Entitäten → Tipp öffnet eine Auswahlliste der Entitäten; Tippen
  auf einen Listeneintrag öffnet dessen Detaildialog.

### Licht (`light.*`)
- Ein Symbol, Gesamtstatus: farbig/aktiv, sobald mindestens eine Lampe des
  Bereichs an ist, sonst neutral/grau.
- `light_tap_action: toggle` (Standard): Ein einfacher Tipp schaltet **alle**
  Lichter des Bereichs gemeinsam an/aus (toggle). Langes Drücken (oder
  Doppelklick) öffnet stattdessen den Detaildialog bzw. bei mehreren Lampen
  die Auswahlliste.
- `light_tap_action: list`: folgt dem allgemeinen Tap-Prinzip oben (immer
  Detail/Auswahl, kein Schalten per Tipp).

### Temperatur
- Anzeige: Mittelwert der Raumtemperatursensoren (`sensor` mit
  `device_class: temperature`) im Bereich, falls vorhanden.
- Gibt es **keinen** Raumtemperatursensor, wird stattdessen die
  `current_temperature` der Thermostate (`climate.*`) des Bereichs genutzt
  (bei mehreren ebenfalls Mittelwert).
- Farbe neutral; leichter Warnton/Orange, sobald mindestens ein Thermostat im
  Bereich aktiv heizt (`hvac_action: heating`).
- Tipp folgt dem allgemeinen Tap-Prinzip, bezogen auf die **Thermostate**
  (`climate.*`) des Bereichs (nicht die Sensoren): eine Entität → direkt
  Detaildialog; mehrere → Auswahlliste.

### Fenster (`binary_sensor` mit `device_class: window`)
- Nur **Gesamtstatus**, kein Öffnungsgrad: „alle geschlossen“ oder „mindestens
  eines offen“.
- Farbe: auffällig (orange/rot), sobald mindestens eines offen ist; sonst
  neutral/grau bzw. dezentes Grün.
- Tipp folgt immer dem allgemeinen Tap-Prinzip (reine Anzeige + Navigation zum
  Detail/Liste, kein Schalten – Fenstersensoren sind nicht schaltbar).

### Rollladen (`cover.*`)
- Ein Symbol, Gesamtstatus: ruhiges Blau, sobald mindestens ein Rollladen
  nicht vollständig geschlossen ist, sonst neutral/grau.
- `cover_tap_action: toggle` (Standard): Ein Tipp schaltet **alle** Rollläden
  des Bereichs gemeinsam um – je nach aktuellem Gesamtstatus zwischen „alle
  auf“ und „alle zu“.
- `cover_tap_action: list`: folgt dem allgemeinen Tap-Prinzip (Detail/Auswahl
  statt Schalten).

### Szenen (`scene.*`)
- Alle Szenen-Entitäten des Bereichs erscheinen als eigene Schaltflächen
  nebeneinander (Zeile unterhalb der Symbole).
- Tipp aktiviert die jeweilige Szene (`scene.turn_on`).
- Keine Hervorhebung der zuletzt aktivierten Szene; alle Szenen-Buttons
  bleiben neutral dargestellt und werden höchstens kurz beim Tippen visuell
  hervorgehoben (Tap-Feedback), nicht dauerhaft.

### Pflanzen (`plant.*`)
- Ein Symbol, Gesamtstatus: auffällig/Warnfarbe, sobald mindestens eine
  Pflanze ein Problem meldet (Zustand `problem`), sonst neutral/grün.
- Tipp folgt dem allgemeinen Tap-Prinzip (eine Pflanze → Detaildialog;
  mehrere → Auswahlliste).

## Technische Hinweise

- Reine Frontend-Custom-Card (JavaScript/TypeScript), kein Backend-Code
  nötig. Zugriff auf Area-/Device-/Entity-Registrierung über die vom
  Frontend bereitgestellten `hass.areas`, `hass.devices`, `hass.entities`.
- Entität gehört zum Bereich, wenn `entity.area_id === area` **oder**
  (falls `entity.area_id` leer ist) `hass.devices[entity.device_id]?.area_id
  === area`.
- Deaktivierte oder versteckte Entitäten werden nicht berücksichtigt.
- Installation/Vertrieb: als Dashboard-Ressource (manuell) sowie über HACS /
  den Home-Assistant-Marketplace (daher `hacs.json` im Repo-Root vorsehen).
- Ziel-Dateiname der gebauten Ressource: `dist/advanced-room-card.js`
  (gebündelt, eine Datei, die HA als Dashboard-Ressource einbindet).
