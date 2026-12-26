import { describe, expect, it } from 'vitest'
import { ALLE_AUSDRUECKE } from '../inhalt'
import { suche } from './suche'

const ids = (frage: string) => suche(frage, ALLE_AUSDRUECKE).map((a) => a.id)

describe('Nachschlagen', () => {
  it('findet auf Deutsch, in Umschrift ohne Sonderzeichen und in persischer Schrift', () => {
    expect(ids('tschüss')).toContain('l01-khodahafez')
    expect(ids('khodahafez')).toContain('l01-khodahafez')
    expect(ids('خداحافظ')).toContain('l01-khodahafez')
    expect(ids('saat chande')).toEqual(['l06-saat'])
  })
  it('Groß- und Kleinschreibung und Satzzeichen sind egal', () => {
    expect(ids('GUTE nacht!')).toEqual(['l01-shab'])
  })
  it('leere Suche zeigt alles, Unsinn nichts', () => {
    expect(ids('  ').length).toBe(ALLE_AUSDRUECKE.length)
    expect(ids('xyzxyz')).toEqual([])
  })
})
