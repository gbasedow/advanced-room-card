# Startprompt für Claude Code

Lies `SPEC.md` in diesem Repository – sie beschreibt die "Advanced Room
Card", eine Home-Assistant-Lovelace-Custom-Card. Beachte zusätzlich
`CLAUDE.md` für Vorgehen, Build- und Commit-Regeln. Setze die Spezifikation
vollständig um:

1. Projekt-Setup: JavaScript/TypeScript-Custom-Card für Home Assistant,
   gebaut mit `lit`, gebündelt via Rollup (oder vergleichbarem Build) zu
   einer einzelnen Datei `dist/advanced-room-card.js`. `package.json`,
   Build-Konfiguration und `hacs.json` für HACS/Marketplace-Kompatibilität
   anlegen.
2. Die Karte (`advanced-room-card`) gemäß SPEC.md implementieren:
   automatisches Füllen aus `hass.areas`/`hass.devices`/`hass.entities`
   anhand der konfigurierten Area, Label-Filterung, alle Elemente (Licht,
   Temperatur, Fenster, Rollladen, Szenen, Pflanzen) mit ihrer jeweiligen
   Tap-Logik und Farbgebung nach Zustand, Theme-Variablen statt
   hartkodierter Farben, responsives Layout.
3. Einen visuellen Editor (`advanced-room-card-editor`), idealerweise über
   `ha-form` mit Area-, Label- und Tap-Action-Selektoren.
4. `getStubConfig` und `getCardSize` implementieren, Karte über
   `window.customCards` registrieren.
5. Ein `README.md` mit Installationsanleitung (manuelle Dashboard-Ressource
   sowie HACS/Marketplace) ergänzen.

Baue das Projekt am Ende, prüfe es auf offensichtliche Fehler und committe
alles in diesem Repository.
