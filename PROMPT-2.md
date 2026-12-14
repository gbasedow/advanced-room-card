# Folgeprompt für Claude Code – Runde 2

Die erste Version der Advanced Room Card ist bereits implementiert und gebaut
(`src/`, `dist/advanced-room-card.js`). `SPEC.md` wurde seitdem aktualisiert
und enthält jetzt zusätzliche Anforderungen. Setze **nur die folgenden
Änderungen** gegenüber dem aktuellen Stand um (keine Neuimplementierung von
Grund auf):

1. **Standardbreite 12 Spalten:** `getGridOptions()` in
   `src/advanced-room-card.ts` liefert aktuell `{ columns: 6, min_columns: 3 }`.
   Ändere den Standard auf volle Breite (`columns: 12`), passend zur
   aktualisierten SPEC.md.

2. **Temperatur neu herleiten:** Statt wie bisher Raumtemperatursensoren
   (`device_class: temperature`) im Bereich zu suchen und notfalls auf
   Thermostate zurückzufallen, verwende ausschließlich die Entität, die
   Home Assistant selbst in der Bereichskonfiguration als Temperatursensor
   hinterlegt hat: `hass.areas[area].temperature_entity_id`. Ist das Feld
   leer, wird das Temperatur-Element komplett weggelassen (kein
   Platzhalter, kein Rückgriff auf Sensoren/Thermostate). Tipp öffnet immer
   direkt den Detaildialog dieser einen Entität (kein Auswahldialog mehr
   nötig, da es nur eine Quelle gibt). Die Heizungs-Hervorhebung (Orange,
   wenn ein Thermostat im Bereich `hvac_action: heating` meldet) bleibt
   unabhängig davon bestehen, sofern der Bereich Thermostate hat.

3. **Neues Element Luftfeuchtigkeit:** Analog zur Temperatur, aus
   `hass.areas[area].humidity_entity_id`. Ist das Feld leer, wird das
   Element weggelassen. Reihenfolge: direkt nach Temperatur, vor Fenster
   (siehe aktualisierte SPEC.md: Licht, Temperatur, Luftfeuchtigkeit,
   Fenster, Rollladen, Szenen, Pflanzen). Passendes Icon (z. B.
   `mdi:water-percent`), Wert in Prozent, Tipp öffnet direkt den
   Detaildialog der konfigurierten Entität. Keine Zustandsfarben-Logik
   nötig (neutral).

4. **Icon konfigurierbar:** Neues optionales Konfigurationsfeld `icon`.
   Gesetzt → wird statt des Bereichs-Icons neben dem Kartentitel
   angezeigt. Leer → Fallback auf `area.icon` (bereits vorhanden). Auch
   dieses leer → kein Icon. Ergänze im visuellen Editor
   (`src/editor.ts`) ein entsprechendes Icon-Auswahlfeld (`selector: {
   icon: {} }`), analog zu `name`.

Passe `src/types.ts` (u. a. `AreaRegistryEntry` um `temperature_entity_id`
und `humidity_entity_id`, `AdvancedRoomCardConfig` um `icon`),
`src/data.ts`, `src/advanced-room-card.ts`, `src/editor.ts`,
`src/localize.ts` (neue Strings für Luftfeuchtigkeit, de/en) sowie
`README.md` entsprechend an. Build am Ende (`npm run build`), auf
offensichtliche Fehler prüfen, alles in diesem Repository committen.
