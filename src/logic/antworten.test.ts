import { describe, expect, it } from 'vitest'
import { SCHNELLFRAGEN } from '../inhalt/antworten'
import { antwortRunde, passendeFragen } from './antworten'
import { zufall } from './quiz'

describe('Schnell antworten', () => {
  it('fragt nur, was schon dran war, am Anfang nur Lektion 1', () => {
    expect(new Set(passendeFragen(SCHNELLFRAGEN, new Set([2, 5])).map((f) => f.lektion))).toEqual(new Set([2, 5]))
    expect(new Set(passendeFragen(SCHNELLFRAGEN, new Set()).map((f) => f.lektion))).toEqual(new Set([1]))
  })
  it('eine Runde hat höchstens acht verschiedene Fragen', () => {
    for (let s = 1; s <= 20; s++) {
      const r = antwortRunde(SCHNELLFRAGEN, 8, zufall(s))
      expect(new Set(r.map((f) => f.id)).size).toBe(8)
    }
    expect(antwortRunde(passendeFragen(SCHNELLFRAGEN, new Set([1]))).length).toBe(4)
  })
})
