# Advanced Room Card – Spezifikation

Eine Home-Assistant-Lovelace-Custom-Card, die sich allein durch Angabe eines
**Bereichs (Area)** automatisch mit den passenden Entitäten füllt.

## Konfiguration

| Feld | Pflicht | Beschreibung |
|---|---|---|
| `area` | ja | Area-ID, deren Entitäten die Karte darstellt |
| `label` | nein | Label-ID; alle Entitäten des Bereichs mit diesem Label werden auf der Karte ausgeblendet |
| `name` | nein | Überschreibt den Kartentitel; bleibt das Feld leer, wird der Home-Assistant-Bereichsname verwendet |
| `icon` | nein | Überschreibt das Icon neben dem Kartentitel; bleibt das Feld leer, wird das in Home Assistant für den Bereich hinterlegte Icon (`area.icon`) verwendet. Ist auch dieses leer, wird kein Icon angezeigt |
| `light_tap_action` | nein | `toggle` (Standard) oder `list` – siehe Abschnitt Licht |
| `cover_tap_action` | nein | `toggle` (Standard) oder `list` – siehe Abschnitt Rollladen |

Die Karte besitzt einen **visuellen Editor** in Home Assistant mit Auswahlfeldern
für Bereich (Area-Picker), Label (Label-Picker), Name (Textfeld), Icon
(Icon-Picker) und den beiden Tap-Action-Optionen (Auswahl toggle/list). Kein
manuelles YAML notwendig.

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
  Luftfeuchtigkeit, Fenster, Rollladen, Szenen, Pflanzen. Nicht konfigurierbar
  (v1).
- **Darstellung:** Raumkachel-Stil. Icon (siehe `icon`-Konfiguration) und
  Bereichsname (bzw. `name`) als Überschrift oben, nebeneinander. Darunter
  eine Zeile mit den Status-Symbolen, darunter – falls vorhanden – eine Zeile
  mit den Szenen-Buttons.
- **Theme:** Farben und Typografie leiten sich aus den Home-Assistant-Theme-
  Variablen ab (keine hartkodierten Farben, die das Theme ignorieren).
- **Responsive:** Die Karte passt sich automatisch an die verfügbare Breite an
  (volle Breite auf dem Handy, Symbole brechen bei Bedarf um). Kein festes
  Höhen-Layout.
- **Standardbreite:** In einer `sections`-Ansicht belegt die Karte ohne
  explizite `grid_options` standardmäßig die volle Sektionsbreite (12
  Spalten), nicht nur die Hälfte. Der Nutzer kann das weiterhin über eigene
  `grid_options` auf der Karteninstanz verkleinern.

## Elemente im Detail

Allgemeines Tap-Prinzip, das für Fenster und Pflanzen **immer** gilt, und für
Licht/Rollladen gilt, wenn deren `*_tap_action` auf `list` steht:
- Genau **eine** Entität in der Gruppe → Tipp öffnet direkt deren
  Detaildialog (more-info).
- **Mehrere** Entitäten → Tipp öffnet eine Auswahlliste der Entitäten; Tippen
  auf einen Listeneintrag öffnet dessen Detaildialog.

Temperatur und Luftfeuchtigkeit sind davon ausgenommen: Sie beziehen sich
nicht auf eine Gruppe automatisch gefundener Entitäten, sondern immer auf
genau eine, in der Home-Assistant-Bereichskonfiguration hinterlegte Sensor-
Entität (siehe die beiden Abschnitte unten) – Tipp öffnet daher immer direkt
deren Detaildialog, nie eine Auswahlliste.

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
- Quelle: die Entität, die in der Home-Assistant-**Bereichskonfiguration**
  selbst als Temperatursensor hinterlegt ist (`area.temperature_entity_id`,
  das Feld "Temperatursensor" in den Bereichseinstellungen) – nicht mehr
  automatisch anhand von `device_class` im Bereich gesucht.
- Ist dort **kein** Temperatursensor hinterlegt, wird das Element komplett
  weggelassen (keine Anzeige, kein Platzhalter, kein Rückgriff auf
  Thermostate oder andere Sensoren).
- Ist einer hinterlegt, zeigt die Karte dessen aktuellen Wert; ist die
  Entität gerade nicht verfügbar, wird ein neutraler Platzhalterwert
  angezeigt (Element bleibt aber sichtbar).
- Farbe neutral; leichter Warnton/Orange, sobald mindestens ein Thermostat
  (`climate.*`) des Bereichs aktiv heizt (`hvac_action: heating`) – diese
  Hervorhebung bleibt unabhängig von der Temperaturquelle bestehen, sofern
  der Bereich Thermostate hat.
- Tipp öffnet immer direkt den Detaildialog des konfigurierten
  Temperatursensors (siehe Hinweis zum Tap-Prinzip oben).

### Luftfeuchtigkeit
- Quelle: die Entität, die in der Home-Assistant-**Bereichskonfiguration**
  als Luftfeuchtigkeitssensor hinterlegt ist (`area.humidity_entity_id`, das
  Feld "Luftfeuchtigkeitssensor" in den Bereichseinstellungen).
- Ist dort **kein** Sensor hinterlegt, wird das Element komplett
  weggelassen.
- Ist einer hinterlegt, zeigt die Karte dessen aktuellen Wert in Prozent;
  bei nicht verfügbarer Entität ein neutraler Platzhalterwert.
- Farbe neutral (kein Zustands-/Warnfarben-Konzept in v1).
- Tipp öffnet immer direkt den Detaildialog des konfigurierten
  Luftfeuchtigkeitssensors.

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
- Temperatur und Luftfeuchtigkeit lesen `hass.areas[area].temperature_entity_id`
  bzw. `hass.areas[area].humidity_entity_id` (Felder der Home-Assistant-
  Bereichsregistrierung); diese beiden Elemente ignorieren den Label-Filter,
  da sie nicht aus der automatischen Entitäts-Gruppierung stammen, sondern
  direkt vom Nutzer im Bereich festgelegt werden.
- Icon-Fallback-Kette für die Kartenüberschrift: `config.icon` → `area.icon`
  → kein Icon.
- Installation/Vertrieb: als Dashboard-Ressource (manuell) sowie über HACS /
  den Home-Assistant-Marketplace (daher `hacs.json` im Repo-Root vorsehen).
- Ziel-Dateiname der gebauten Ressource: `dist/advanced-room-card.js`
  (gebündelt, eine Datei, die HA als Dashboard-Ressource einbindet).
