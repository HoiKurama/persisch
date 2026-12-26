// Prüft die Lerninhalte auf Tippfehler im Aufbau: doppelte IDs, leere Felder, fehlende Tondateien.
import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { alleTonEintraege, LEKTIONEN } from '.'
import { SCHNELLFRAGEN } from './antworten'
import { saetzeZumBauen } from '../logic/quiz'

describe('Lerninhalte', () => {
  it('alle IDs sind eindeutig', () => {
    const ids = alleTonEintraege().map((e) => e.id)
    expect(new Set(ids).size).toBe(ids.length)
    expect(new Set(LEKTIONEN.map((l) => l.id)).size).toBe(LEKTIONEN.length)
  })

  it('jeder Eintrag hat Schrift, Umschrift und Deutsch', () => {
    for (const l of LEKTIONEN) {
      for (const z of [...l.ausdruecke, ...l.dialog.zeilen]) {
        expect(z.fa.trim(), z.id).not.toBe('')
        expect(z.um.trim(), z.id).not.toBe('')
        expect(z.de.trim(), z.id).not.toBe('')
        expect(/[a-z]/.test(z.fa), `${z.id}: lateinische Buchstaben in der persischen Schrift`).toBe(false)
      }
    }
  })

  it('jede Lektion hat 6–10 Ausdrücke, einen Dialog und mindestens einen Satz zum Bauen', () => {
    for (const l of LEKTIONEN) {
      expect(l.ausdruecke.length, l.id).toBeGreaterThanOrEqual(6)
      expect(l.ausdruecke.length, l.id).toBeLessThanOrEqual(10)
      expect(l.dialog.zeilen.length, l.id).toBeGreaterThan(2)
      expect(saetzeZumBauen(l.ausdruecke, l.dialog.zeilen).length, l.id).toBeGreaterThanOrEqual(2)
    }
  })

  it('jede Lektion hat mindestens zwei Schnellfragen mit vollständigem Text', () => {
    for (const l of LEKTIONEN) expect(SCHNELLFRAGEN.filter((q) => q.lektion === l.nr).length, l.id).toBeGreaterThanOrEqual(2)
    for (const s of SCHNELLFRAGEN.flatMap((q) => [q.frage, q.antwort])) {
      for (const feld of ['fa', 'um', 'de'] as const) expect(s[feld].trim(), s.id).not.toBe('')
      expect(/[a-z]/i.test(s.fa), s.id).toBe(false)
      expect(/[\u0600-\u06ff]/.test(s.um + s.de), s.id).toBe(false)
    }
  })

  it('zu jedem Eintrag gibt es eine Tondatei (sonst: npm run ton)', () => {
    const fehlen = alleTonEintraege().filter((e) => !existsSync(`public/audio/${e.id}.m4a`))
    expect(fehlen.map((e) => e.id)).toEqual([])
  })
})
