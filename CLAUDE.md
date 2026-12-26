# Goftogu (Persisch lernen)

Lern-App (PWA) für einen Schüler, der Persisch **verstehen und sprechen** lernen will, um mit seiner Familie
(Iran, Farsi) zu reden. Er fängt bei null an und lernt allein. Der Nutzer ist kein Entwickler: Deutsch,
Alltagssprache, Fachbegriffe kurz erklären.

## Wichtig
- **Öffentliches Repo** (`HoiKurama/persisch`, GitHub Pages: https://hoikurama.github.io/persisch/).
  Nur Lerninhalte, nie persönliche Daten (keine echten Namen von Verwandten, keine Lernstände).
- Pushen ist erlaubt. Vor jedem Push `git diff --cached` auf persönliche Daten prüfen.
- Node liegt in `~/.local/node/bin`: Befehle mit `export PATH="$HOME/.local/node/bin:$PATH";` beginnen.
- `ton-test/` ist ein lokaler Stimmen-Vergleich und nicht im Repo.

## Sprache und Inhalte
- **Gesprochenes Teheraner Alltagspersisch** (mikham, umadam, -in statt -id), nicht Schriftsprache.
- Umschrift-Regeln in `src/config/umschrift.ts` (â, kh, gh, sh, ch, zh, ’). Einheitlich halten.
- Ältere Verwandte werden mit shomâ angesprochen, Gleichaltrige mit to.
- Figuren in den Dialogen: Sâm (Lernender aus Deutschland, 17), Tante (khâle), Cousine Minâ. Sâm spricht mit Farid,
  weibliche Figuren (auch Oma) mit Dilara, Opa in den Hörgeschichten mit Farid.
- Rollen im Rollenspiel aus Sicht des Lernenden schreiben („meine Tante, die mich …“), ohne „ich“;
  die App macht daraus „deine Tante, die dich …“ (`rolleFuerDich`).
- Inhalte schreibt Claude. Gemeldete Fehler kommen als kopierter Text aus der App (Mehr → Gemeldete Fehler).

## Technik
Vite 8, React 19, TypeScript 7, Tailwind 4, Dexie 4 (IndexedDB), react-router 8 (HashRouter), vite-plugin-pwa, Vitest.

- Lektionen: `src/inhalt/lektion-NN.ts`, eingetragen in `src/inhalt/index.ts` (Imports dort mit `.ts`-Endung,
  weil `scripts/ton-erzeugen.ts` sie direkt mit Node lädt). 6–10 Ausdrücke je Lektion, IDs eindeutig (`lNN-…`, `dNN-n`).
- **Tondateien:** `npm run ton` erzeugt fehlende oder geänderte Dateien in `public/audio/` mit edge-tts
  (Stimmen `fa-IR-FaridNeural`, `fa-IR-DilaraNeural`, vom Nutzer gewählt) und `afconvert`. edge-tts liegt per
  `pip --user` in `~/Library/Python/3.9/bin`. Weicht die Aussprache ab, Feld `tts` mit Vokalzeichen setzen.
  Der Test `inhalt.test.ts` meldet fehlende Tondateien.
- **Abspielen** (`src/ton/ton.ts`): genau ein `<audio>`-Element, Dateien werden erst ganz geholt und dann gespielt.
  Beides ist wegen Safari auf dem iPhone nötig, nicht „vereinfachen“. `spiele()` liefert false, wenn abgebrochen wurde.
- **Schrift-Kurs:** Lesewörter dürfen nur Buchstaben enthalten, die schon dran waren (Test prüft das). Fortschritt in
  der Tabelle `schrift`, Tondateien `s-<id>`.
- **Hörgeschichten:** `src/inhalt/geschichten.ts` (Sätze `hNN-n`, erste Antwort ist die richtige, Titel dürfen keine
  Antwort verraten), Fortschritt in der Tabelle `geschichten`. **Verb-Trainer:** `src/inhalt/verben.ts` bildet die Formen
  aus Stamm + Endung (Ton `v-<verb>-j1…f6`), Fragen in `src/logic/verben.ts`. Beide nutzen `AuswahlQuiz.tsx`.
- **Schnell antworten:** `src/inhalt/antworten.ts` (Ton `qNN-nf` Frage, `qNN-na` Beispielantwort; neue Fragen hinten an ihre
  Lektion anhängen), Auswahl in `src/logic/antworten.ts`, Ablauf in `AntwortenSeite.tsx`. Speichert keinen Fortschritt.
- **Karteikasten:** `karten.ausdruckId` zeigt auf einen Ausdruck, eine Verbform (`v-…`, landet dort nach einem Fehler im
  Verb-Trainer, nur in der falschen Richtung) oder ein eigenes Wort (`e-…`, Tabelle `eigene`, ohne Ton).
  Was auf der Karte steht, liefert `kartenInhalt()` in `src/inhalt/index.ts`.
- Lernlogik als reine Funktionen mit Tests in `src/logic/` (Leitner-Kasten, Sitzung nach Tagesziel, Serie, Quiz,
  Rollenspiel-Text). Datenänderungen in `src/db/aktionen.ts`.
- Datenbank-Schema `src/db/db.ts`: bei Änderungen neue `version()` anlegen, nie die alte ändern.
  Backup (`src/db/backup.ts`) enthält keine Aufnahmen.
- Gestaltung „Kāshi“: Farben als CSS-Variablen in `src/index.css` (Hell und Dunkel). Türkis = anfassen/hören,
  Safran = Fortschritt, Granatapfel = nochmal/Fehler. Abspielknopf ist der achtzackige Stern (`src/ui/Stern.tsx`).
  Persisch in Vazirmatn (Klasse `fa`), Umschrift fett (Klasse `um`). Tap-Flächen mindestens 44 px.
- Im Entwicklungsmodus ist die Datenbank als `window.goftoguDb` erreichbar.

## Prüfen vor „fertig“
`npm test`, `npm run build`, `npm run lint` (nur Warnungen erlaubt). Vorschau `persisch` (Port 5175) und
`persisch-build` (Port 4175) in `../../.claude/launch.json`, bei 375 px in Hell und Dunkel, Konsole ohne Fehler.
Veröffentlichen mit `npm run veroeffentlichen` (Zweig gh-pages).

## Stand und Phasen
1. ✅ v0.1.0 (2026-12-09): Lektion 1–4, sechs Schritte je Lektion (Dialog, Wörter, Hören-Quiz, Sätze bauen,
   Nachsprechen mit Aufnahme, Rollenspiel-Text für ChatGPT), Wiederholen (Leitner, zwei Richtungen),
   Tagesziel 5/15/30 Min., Serie, Meldungen, Backup, offline.
2. ✅ v0.2.0 (2026-12-10): Lektion 5–8 (Essen, Zahlen/Uhrzeit, Fragen, Familie und Gefühle).
3. ✅ v1.0.0 (2026-12-26): Lektion 9–12 (Hobbys, Schule, Telefonieren, Feste), Schrift-Kurs (32 Buchstaben, 8 Einheiten,
   `src/inhalt/schrift.ts`), Nachschlagen, Dialog mit verteilten Rollen vor dem Rollenspiel. Tonfehler behoben.
4. ✅ v1.1.0 (2026-12-26): Lektion 13–24 (Vergangenheit, Können/Müssen, Früher, Meinung, Wege, Einkaufen, Kochen,
   Gesundheit, Wetter/Reisen, Menschen, Zukunft, im Gespräch bleiben), acht Hörgeschichten, Verb-Trainer.
5. ✅ v1.2.0 (2026-12-26): eigene Wörter (`EigeneSeite.tsx`) und falsch beantwortete Verbformen im Karteikasten.
6. ✅ v1.3.0 (2026-12-26): „Schnell antworten“ mit 55 Fragen und Fünf-Sekunden-Uhr.
7. ✅ v1.4.0 (2026-12-26): Lektion 25–36 (Entschuldigen, Verabreden, Kleidung, Restaurant, Auto, Haushalt, Gefühle, Handy,
   Musik, Beileid, Träume/Bedingungen, Erzählen), 24 weitere Schnellfragen (79).
   Weiteres nach Meldungen oder Wünschen des Nutzers.
