import { describe, expect, it } from 'vitest'
import { ALLE_BUCHSTABEN, formen, SCHRIFT } from '../inhalt/schrift'
import { fragenFuerEinheit, gemischteFragen } from './schrift'
import { zufall } from './quiz'

describe('Schrift-Kurs: Inhalt', () => {
  it('enthält alle 32 Buchstaben genau einmal', () => {
    expect(ALLE_BUCHSTABEN.map((b) => b.zeichen).sort()).toEqual([...'ابپتثجچحخدذرزژسشصضطظعغفقکگلمنوهی'].sort())
  })

  it('Lesewörter benutzen nur Buchstaben, die schon dran waren', () => {
    const bekannt = new Set(['آ'])
    for (const e of SCHRIFT) {
      e.buchstaben.forEach((b) => bekannt.add(b.zeichen))
      for (const w of e.woerter) for (const z of w.fa) expect(bekannt.has(z), `${e.id} ${w.id}: ${z}`).toBe(true)
    }
  })

  it('jeder neue Buchstabe kommt in einem Lesewort bis zum Ende des Kurses vor', () => {
    const text = SCHRIFT.flatMap((e) => e.woerter.map((w) => w.fa)).join('')
    // غ in غذا, ذ in غذا, ض in حاضر …
    expect(ALLE_BUCHSTABEN.filter((b) => !text.includes(b.zeichen)).map((b) => b.id)).toEqual([])
  })

  it('genau sieben Buchstaben verbinden sich nicht nach links', () => {
    expect(ALLE_BUCHSTABEN.filter((b) => !b.verbindet).map((b) => b.zeichen).sort()).toEqual([...'ادذرزژو'].sort())
    const dal = ALLE_BUCHSTABEN.find((b) => b.id === 'dal')!
    expect(formen(dal).map((f) => f.form)).toEqual(['د', 'د', '\u200dد', '\u200dد'])
  })
})

describe('Schrift-Kurs: Fragen', () => {
  const pruefe = (fragen: ReturnType<typeof gemischteFragen>) => {
    for (const f of fragen) {
      expect(f.optionen, f.tonId).toContain(f.richtig)
      expect(new Set(f.optionen).size, f.tonId).toBe(f.optionen.length)
      expect(f.optionen.length, f.tonId).toBe(4)
    }
  }
  it('jede Einheit fragt alle Buchstaben und jedes Wort zweimal, mit vier verschiedenen Antworten', () => {
    for (let start = 1; start <= 20; start++) {
      for (const e of SCHRIFT) {
        const fragen = fragenFuerEinheit(e, SCHRIFT.slice(0, e.nr), zufall(start))
        expect(fragen.length).toBe(e.buchstaben.length + 2 * e.woerter.length)
        pruefe(fragen)
      }
    }
  })
  it('gemischt: zwölf Fragen, schon nach der ersten Einheit', () => {
    for (let start = 1; start <= 20; start++) {
      for (const n of [1, 3, 8]) {
        const fragen = gemischteFragen(SCHRIFT.slice(0, n), 4, zufall(start))
        expect(fragen.length).toBe(12)
        pruefe(fragen)
      }
    }
  })
})
