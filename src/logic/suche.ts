// Suche in allen Ausdrücken: Deutsch, Umschrift oder persische Schrift. Akzente und Satzzeichen sind egal.

import type { Ausdruck } from '../inhalt/typen'

export function normalisiere(s: string): string {
  return s
    .toLowerCase()
    .replace(/ß/g, 'ss')
    .normalize('NFD')
    .replace(/\p{M}/gu, '') // Akzente: â → a, ü → u
    .replace(/[’'`\u200c-]/gu, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
}

export function suche<T extends Ausdruck>(frage: string, alle: T[]): T[] {
  const teile = normalisiere(frage).split(' ').filter(Boolean)
  if (!teile.length) return alle
  return alle.filter((a) => {
    const text = normalisiere(`${a.um} ${a.de} ${a.fa}`)
    return teile.every((t) => text.includes(t))
  })
}
