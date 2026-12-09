// Erzeugt fehlende oder geänderte Tondateien in public/audio/ (Aufruf: npm run ton).
// Sprachausgabe: edge-tts (Microsoft-Stimmen Farid und Dilara), umgewandelt mit afconvert (gehört zu macOS).
// Einmal installieren: python3 -m pip install --user edge-tts
//
// In public/audio/liste.json steht, mit welchem Text und welcher Stimme jede Datei entstand.
// Ändert sich der Text, wird die Datei neu erzeugt.

import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { homedir, tmpdir } from 'node:os'
import { join } from 'node:path'
import { alleTonEintraege } from '../src/inhalt/index.ts'

const STIMMEN = { farid: 'fa-IR-FaridNeural', dilara: 'fa-IR-DilaraNeural' } as const
const ORDNER = 'public/audio'
const LISTE = join(ORDNER, 'liste.json')
const EDGE = [join(homedir(), 'Library/Python/3.9/bin/edge-tts'), 'edge-tts'].find((p) => p === 'edge-tts' || existsSync(p))!

type Liste = Record<string, { text: string; stimme: string }>
const liste: Liste = existsSync(LISTE) ? JSON.parse(readFileSync(LISTE, 'utf8')) : {}
const tmp = mkdtempSync(join(tmpdir(), 'goftogu-ton-'))
let neu = 0

for (const e of alleTonEintraege()) {
  const ziel = join(ORDNER, `${e.id}.m4a`)
  const alt = liste[e.id]
  if (existsSync(ziel) && alt?.text === e.text && alt.stimme === e.stimme) continue
  const mp3 = join(tmp, `${e.id}.mp3`)
  execFileSync(EDGE, ['-v', STIMMEN[e.stimme], '-t', e.text, '--write-media', mp3], { stdio: 'pipe' })
  // AAC mit 64 kbit/s reicht für Sprache und hält die App klein
  execFileSync('afconvert', ['-f', 'm4af', '-d', 'aac', '-b', '64000', mp3, ziel])
  liste[e.id] = { text: e.text, stimme: e.stimme }
  neu++
  process.stdout.write(`✓ ${e.id}  ${e.text}\n`)
}

writeFileSync(LISTE, JSON.stringify(liste, null, 2) + '\n')
rmSync(tmp, { recursive: true, force: true })
console.log(neu ? `${neu} Tondatei(en) erzeugt.` : 'Alle Tondateien sind aktuell.')
