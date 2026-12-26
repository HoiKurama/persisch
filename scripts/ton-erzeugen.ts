// Erzeugt fehlende oder geänderte Tondateien in public/audio/ (Aufruf: npm run ton).
// Sprachausgabe: edge-tts (Microsoft-Stimmen Farid und Dilara), umgewandelt mit afconvert (gehört zu macOS).
// Einmal installieren: python3 -m pip install --user edge-tts
//
// In public/audio/liste.json steht, mit welchem Text und welcher Stimme jede Datei entstand.
// Ändert sich der Text, wird die Datei neu erzeugt.

import { execFile } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { homedir, tmpdir } from 'node:os'
import { join } from 'node:path'
import { promisify } from 'node:util'
import { alleTonEintraege } from '../src/inhalt/index.ts'

const STIMMEN = { farid: 'fa-IR-FaridNeural', dilara: 'fa-IR-DilaraNeural' } as const
const ORDNER = 'public/audio'
const LISTE = join(ORDNER, 'liste.json')
const EDGE = [join(homedir(), 'Library/Python/3.9/bin/edge-tts'), 'edge-tts'].find((p) => p === 'edge-tts' || existsSync(p))!

type Liste = Record<string, { text: string; stimme: string }>
const liste: Liste = existsSync(LISTE) ? JSON.parse(readFileSync(LISTE, 'utf8')) : {}
const tmp = mkdtempSync(join(tmpdir(), 'goftogu-ton-'))
const starte = promisify(execFile)
const GLEICHZEITIG = 4

const offen = alleTonEintraege().filter((e) => {
  const alt = liste[e.id]
  return !(existsSync(join(ORDNER, `${e.id}.m4a`)) && alt?.text === e.text && alt.stimme === e.stimme)
})
const fehler: string[] = []
let neu = 0

async function erzeuge(e: (typeof offen)[number]) {
  const mp3 = join(tmp, `${e.id}.mp3`)
  await starte(EDGE, ['-v', STIMMEN[e.stimme], '-t', e.text, '--write-media', mp3], { timeout: 30_000 })
  // AAC mit 64 kbit/s reicht für Sprache und hält die App klein
  await starte('afconvert', ['-f', 'm4af', '-d', 'aac', '-b', '64000', mp3, join(ORDNER, `${e.id}.m4a`)])
  liste[e.id] = { text: e.text, stimme: e.stimme }
  neu++
  process.stdout.write(`✓ ${e.id}  ${e.text}\n`)
}

async function arbeite() {
  for (let e = offen.shift(); e; e = offen.shift()) {
    // Ein Fehler (z. B. kurz kein Netz) soll die anderen Dateien nicht aufhalten
    await erzeuge(e).catch(() => fehler.push(e.id))
  }
}
await Promise.all(Array.from({ length: GLEICHZEITIG }, arbeite))

writeFileSync(LISTE, JSON.stringify(liste, null, 2) + '\n')
rmSync(tmp, { recursive: true, force: true })
if (fehler.length) {
  console.error(`Nicht geklappt: ${fehler.join(', ')}. Einfach nochmal starten.`)
  process.exitCode = 1
}
console.log(neu || fehler.length ? `${neu} Tondatei(en) erzeugt.` : 'Alle Tondateien sind aktuell.')
