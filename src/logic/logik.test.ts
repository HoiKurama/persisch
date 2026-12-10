import { describe, expect, it } from 'vitest'
import { plusTage } from './datum'
import { bewerte, faelligeKarten, neueKarten, type Karte } from './leitner'
import { kartenLimit, stelleWiederholungZusammen, verteile, vorschlag } from './sitzung'
import { serie } from './serie'
import { ablenker, antworten, bausteine, eignetSichZumBauen, istRichtigGebaut, mische, zufall } from './quiz'
import { rolleFuerDich, rollenspielText } from './rollenspiel'
import { ALLE_AUSDRUECKE, LEKTIONEN } from '../inhalt'

const HEUTE = '2026-12-09'

describe('Datum', () => {
  it('rechnet über Monats- und Jahresgrenzen', () => {
    expect(plusTage('2026-12-31', 1)).toBe('2027-01-01')
    expect(plusTage('2026-03-01', -1)).toBe('2026-02-28')
    expect(plusTage('2026-10-24', 2)).toBe('2026-10-26') // Zeitumstellung
  })
})

describe('Karteikasten', () => {
  it('neue Karten: zwei Richtungen, Fach 1, ab morgen fällig', () => {
    const k = neueKarten('l01-salam', HEUTE)
    expect(k.map((x) => x.id)).toEqual(['l01-salam:hoeren', 'l01-salam:sprechen'])
    expect(k.every((x) => x.fach === 1 && x.faellig === '2026-12-10')).toBe(true)
  })

  it('gut: ein Fach weiter, Abstand wächst', () => {
    let k = neueKarten('a', HEUTE)[0]
    k = bewerte(k, 'gut', HEUTE)
    expect(k.fach).toBe(2)
    expect(k.faellig).toBe('2026-12-11')
    k = bewerte(k, 'gut', k.faellig)
    expect(k.fach).toBe(3)
    expect(k.faellig).toBe('2026-12-15')
  })

  it('gut im letzten Fach bleibt in Fach 5', () => {
    const k: Karte = { ...neueKarten('a', HEUTE)[0], fach: 5 }
    const neu = bewerte(k, 'gut', HEUTE)
    expect(neu.fach).toBe(5)
    expect(neu.faellig).toBe(plusTage(HEUTE, 16))
  })

  it('schwer: Fach bleibt, nochmal: zurück auf 1 und heute fällig', () => {
    const k: Karte = { ...neueKarten('a', HEUTE)[0], fach: 3 }
    expect(bewerte(k, 'schwer', HEUTE)).toMatchObject({ fach: 3, faellig: plusTage(HEUTE, 4), wiederholungen: 1 })
    expect(bewerte(k, 'nochmal', HEUTE)).toMatchObject({ fach: 1, faellig: HEUTE, zuletzt: HEUTE })
  })

  it('fällige Karten: überfällige zuerst, dann niedrige Fächer', () => {
    const basis = neueKarten('a', HEUTE)[0]
    const karten: Karte[] = [
      { ...basis, id: 'x', fach: 3, faellig: HEUTE },
      { ...basis, id: 'y', fach: 1, faellig: HEUTE },
      { ...basis, id: 'z', fach: 4, faellig: '2026-12-01' },
      { ...basis, id: 'spaeter', fach: 1, faellig: '2026-12-20' },
    ]
    expect(faelligeKarten(karten, HEUTE).map((k) => k.id)).toEqual(['z', 'y', 'x'])
  })
})

describe('Sitzung', () => {
  const viele = Array.from({ length: 50 }, (_, i) => neueKarten(`a${i}`, '2026-12-01')).flat()

  it('richtet sich nach dem Tagesziel', () => {
    expect(stelleWiederholungZusammen(viele, HEUTE, 5)).toHaveLength(kartenLimit(5))
    expect(stelleWiederholungZusammen(viele, HEUTE, 15)).toHaveLength(40)
    expect(stelleWiederholungZusammen(viele, HEUTE, 30)).toHaveLength(80)
  })

  it('zwei Karten desselben Ausdrucks kommen nicht direkt hintereinander', () => {
    const s = verteile(neueKarten('a', HEUTE).concat(neueKarten('b', HEUTE)))
    for (let i = 1; i < s.length; i++) expect(s[i].ausdruckId).not.toBe(s[i - 1].ausdruckId)
  })

  it('Vorschlag: erst Wiederholen, dann Lektion, gelobt wird nach dem Ziel', () => {
    expect(vorschlag({ faellig: 3, naechsteLektionId: 'l02', sekundenHeute: 0, ziel: 5 })).toEqual({ art: 'wiederholen', anzahl: 3 })
    expect(vorschlag({ faellig: 0, naechsteLektionId: 'l02', sekundenHeute: 0, ziel: 5 })).toEqual({ art: 'lektion', lektionId: 'l02' })
    expect(vorschlag({ faellig: 0, naechsteLektionId: 'l02', sekundenHeute: 300, ziel: 5 })).toEqual({ art: 'geschafft' })
    expect(vorschlag({ faellig: 0, naechsteLektionId: null, sekundenHeute: 0, ziel: 15 })).toEqual({ art: 'alles-fertig' })
  })
})

describe('Serie', () => {
  it('zählt Tage am Stück, heute nur wenn gelernt', () => {
    const tage = [
      { id: '2026-12-06', sekunden: 300 },
      { id: '2026-12-07', sekunden: 300 },
      { id: '2026-12-08', sekunden: 300 },
    ]
    expect(serie(tage, HEUTE)).toBe(3)
    expect(serie([...tage, { id: HEUTE, sekunden: 120 }], HEUTE)).toBe(4)
    expect(serie([...tage, { id: HEUTE, sekunden: 20 }], HEUTE)).toBe(3)
  })

  it('reißt nach einem verpassten Tag', () => {
    expect(serie([{ id: '2026-12-07', sekunden: 300 }], HEUTE)).toBe(0)
    expect(serie([], HEUTE)).toBe(0)
  })
})

describe('Quiz', () => {
  const l1 = LEKTIONEN[0].ausdruecke

  it('mischen behält alle Elemente', () => {
    expect(mische([1, 2, 3, 4], zufall(1)).sort()).toEqual([1, 2, 3, 4])
  })

  it('Ablenker: drei andere Bedeutungen, nie die richtige', () => {
    for (let s = 0; s < 20; s++) {
      const a = ablenker(l1[0], l1, ALLE_AUSDRUECKE, 3, zufall(s))
      expect(a).toHaveLength(3)
      expect(a.some((x) => x.de === l1[0].de)).toBe(false)
      expect(new Set(a.map((x) => x.de)).size).toBe(3)
    }
  })

  it('Antworten enthalten die richtige genau einmal', () => {
    const a = antworten(l1[2], l1, ALLE_AUSDRUECKE, zufall(7))
    expect(a.filter((x) => x.id === l1[2].id)).toHaveLength(1)
    expect(a).toHaveLength(4)
  })

  it('Bausteine ohne Satzzeichen, Prüfung der Reihenfolge', () => {
    expect(bausteine('bebakhshid, motevajjeh nashodam.')).toEqual(['bebakhshid', 'motevajjeh', 'nashodam'])
    const a = ALLE_AUSDRUECKE.find((x) => x.id === 'l03-daram')!
    expect(eignetSichZumBauen(a)).toBe(true)
    expect(istRichtigGebaut(['ye', 'barâdar', 'o', 'ye', 'khâhar', 'dâram'], a)).toBe(true)
    expect(istRichtigGebaut(['ye', 'khâhar', 'o', 'ye', 'barâdar', 'dâram'], a)).toBe(false)
    expect(eignetSichZumBauen(ALLE_AUSDRUECKE.find((x) => x.id === 'l01-salam')!)).toBe(false)
  })
})

describe('Rollenspiel', () => {
  it('spricht den Lernenden in der App mit du an', () => {
    expect(rolleFuerDich('meine Oma, die nach meiner Familie fragt und mir Tee gibt, weil sie mich mag')).toBe(
      'deine Oma, die nach deiner Familie fragt und dir Tee gibt, weil sie dich mag',
    )
    for (const l of LEKTIONEN) expect(rolleFuerDich(l.rollenspiel.rolle), l.id).not.toMatch(/\b(ich|mich|mir|mein\w*)\b/)
  })

  it('nennt Rolle, Ziele und bekannte Wörter', () => {
    const t = rollenspielText(LEKTIONEN[0], LEKTIONEN[0].ausdruecke.slice(0, 2))
    expect(t).toContain('meine Tante')
    expect(t).toContain('salâm (Hallo)')
    expect(t).toContain('Verabschiede dich')
  })
})
