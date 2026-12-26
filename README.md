# Goftogu – Persisch lernen

Eine kleine Lern-App fürs Handy: gesprochenes Alltagspersisch (Teheran) verstehen und sprechen, für Gespräche
mit der Familie. Läuft im Browser und offline als App auf dem Home-Bildschirm.

**App:** https://hoikurama.github.io/persisch/

- Lektionen mit Dialog, Wörtern, Hören-Quiz, Sätze bauen, Nachsprechen und Rollenspiel (im Sprachmodus von ChatGPT)
- Karteikasten zum Wiederholen, auch für eigene Wörter und falsch beantwortete Verbformen
- 24 Lektionen, von der Begrüßung bis zum großen Familienessen
- Hörgeschichten: Verwandte erzählen, danach Verständnisfragen
- Verb-Trainer: zwölf Verben in Gegenwart und Vergangenheit
- Schnell antworten: Frage hören, in fünf Sekunden laut antworten, Beispielantwort hören
- Schrift-Kurs: alle 32 Buchstaben in acht Einheiten
- Nachschlagen: alle Ausdrücke durchsuchen
- Tagesziel und Serie

Die Inhalte wurden mit KI (Claude) erstellt und können Fehler enthalten. Die Tondateien sind Computerstimmen.

## Entwickeln

```sh
npm install
npm run dev        # Vorschau
npm test           # Tests
npm run ton        # Tondateien erzeugen (braucht edge-tts: python3 -m pip install --user edge-tts)
npm run veroeffentlichen
```
