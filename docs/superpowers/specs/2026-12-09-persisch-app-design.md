# Entwurf: Persisch-Lern-App „Goftogu“ (2026-12-09)

## Warum
Der Nutzer will Persisch verstehen und sprechen, um mit seiner Familie (Iran, Farsi) zu reden. Er fängt bei null
an und lernt allein, ohne Aufnahmen von Verwandten. Lernzeit soll wählbar sein (5, 15 oder 30 Minuten pro Tag).

## Ziele, Nicht-Ziele
- Ziel: Hören und Sprechen von gesprochenem Teheraner Alltagspersisch für Familiensituationen.
- Ziel: läuft offline auf dem iPhone (PWA), kein Konto, kein Server, kein API-Schlüssel.
- Nicht-Ziele: eingebaute KI, Spracherkennung, Sync zwischen Geräten (Backup als JSON reicht).
- Anti-Ziel: Schriftsprache statt Umgangssprache, lange Grammatik-Kapitel.

## Ansätze (gewählt: 1)
1. **PWA wie „Mein Tag“** (Vite, React, Dexie, GitHub Pages, öffentliches Repo): offline, Ton und Aufnahme möglich.
2. Einzelne HTML-Seite als Claude-Artifact: schnell und privat, aber nicht offline und knapp bei Tondateien.
3. Native iPhone-App: am mächtigsten, aber viel Aufwand und ohne bezahltes Apple-Konto alle 7 Tage neu installieren.

## Entscheidungen
- Umschrift zuerst (lateinisch), persische Schrift darunter, abschaltbar. Schrift-Modul später.
- Stimmen: Piper (frei, lokal) klang dem Nutzer zu künstlich. Gewählt: Microsoft-Stimme **Farid** über edge-tts,
  einmal erzeugt und als Dateien in die App gepackt; weibliche Dialogfiguren mit Dilara.
  Haken (dem Nutzer erklärt): kein offizieller Zugang; fällt er weg, bleiben die vorhandenen Dateien nutzbar.
- Sprechen ohne Partner: Nachsprechen mit eigener Aufnahme und direktem Vergleich, dazu Rollenspiel-Text für den
  Sprachmodus von ChatGPT (der Nutzer hat ChatGPT Plus).
- Lektion = 6 Schritte: Dialog, Wörter, Hören-Quiz, Sätze bauen, Nachsprechen, Rollenspiel.
- Wiederholen: Leitner-Kasten mit 5 Fächern (1, 2, 4, 8, 16 Tage), Richtungen „hören → verstehen“ und
  „Deutsch → sagen“, Selbstbewertung nochmal/schwer/gut. Tagesziel begrenzt die Kartenzahl (15/40/80).
- Inhalte von Claude geschrieben, Knopf „Melden“ sammelt Fehler zum Kopieren.

## Dem Bauenden überlassen
Gestaltung (Fliesenfarben, Stern als Abspielknopf), genaue Texte der Lektionen, Reihenfolge der Lektionen 5–12.
