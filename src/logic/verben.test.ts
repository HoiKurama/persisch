import { describe, expect, it } from 'vitest'
import { GESCHICHTEN } from '../inhalt/geschichten'
import { VERBEN } from '../inhalt/verben'
import { zufall } from './quiz'
import { verbFragen } from './verben'

const formen = (id: string) => VERBEN.find((v) => v.id === id)!.formen.map((f) => f.um)

describe('Verb-Trainer', () => {
  it('bildet die Formen richtig, auch die Ausnahmen', () => {
    expect(formen('raftan')).toEqual([
      'man miram', 'to miri', 'un mire', 'mâ mirim', 'shomâ mirin', 'unâ miran',
      'man raftam', 'to rafti', 'un raft', 'mâ raftim', 'shomâ raftin', 'unâ raftan',
    ])
    expect(formen('khastan').slice(0, 6)).toEqual(['man mikhâm', 'to mikhâi', 'un mikhâd', 'mâ mikhâim', 'shomâ mikhâin', 'unâ mikhân'])
    expect(formen('budan').slice(0, 3)).toEqual(['man hastam', 'to hasti', 'un hast'])
    const kommen = VERBEN.find((v) => v.id === 'umadan')!.formen
    expect(kommen.slice(0, 6).map((f) => f.fa)).toEqual(['من میام', 'تو میای', 'اون میاد', 'ما میایم', 'شما میاین', 'اونا میان'])
    expect(kommen[6].de).toBe('ich bin gekommen')
  })
  it('jede Form hat ein eigenes Deutsch, sonst wären zwei Antworten richtig', () => {
    for (const v of VERBEN) for (const feld of ['um', 'de'] as const) expect(new Set(v.formen.map((f) => f[feld])).size, v.id).toBe(12)
  })
  it('Fragen haben vier verschiedene Antworten, darunter die richtige', () => {
    for (let s = 1; s <= 30; s++) {
      const fragen = verbFragen(VERBEN, 12, zufall(s))
      expect(fragen.length).toBe(12)
      for (const f of fragen) {
        expect(f.optionen).toContain(f.richtig)
        expect(new Set(f.optionen).size).toBe(4)
      }
    }
  })
  it('„nur Gegenwart“ fragt keine Vergangenheit ab', () => {
    for (const f of verbFragen(VERBEN, 50, zufall(3), 'jetzt')) {
      expect(f.tonId).toMatch(/-j\d$/)
      expect(new Set(f.optionen).size).toBe(4)
    }
  })
})

describe('Hörgeschichten', () => {
  it('haben drei Fragen mit je vier verschiedenen Antworten', () => {
    for (const g of GESCHICHTEN) {
      expect(g.saetze.length, g.id).toBeGreaterThanOrEqual(6)
      expect(g.fragen.length, g.id).toBe(3)
      for (const f of g.fragen) expect(new Set(f.antworten).size, f.frage).toBe(4)
    }
  })
})
