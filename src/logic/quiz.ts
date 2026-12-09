// Hilfen für Hören-Quiz und Satz bauen. Zufall mit Startwert, damit Tests immer gleich laufen.

import type { Ausdruck } from '../inhalt/typen'

export type Zufall = () => number

/** Einfacher Zufallsgenerator mit Startwert (mulberry32). */
export function zufall(startwert: number): Zufall {
  let a = startwert >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function mische<T>(liste: readonly T[], z: Zufall = Math.random): T[] {
  const a = [...liste]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(z() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/**
 * Falsche Antwortmöglichkeiten fürs Hören-Quiz: andere Bedeutungen, bevorzugt aus derselben Lektion.
 * Keine doppelten Bedeutungen, nie die richtige.
 */
export function ablenker(ziel: Ausdruck, lektion: Ausdruck[], alle: Ausdruck[], anzahl = 3, z: Zufall = Math.random): Ausdruck[] {
  const gewaehlt: Ausdruck[] = []
  const bedeutungen = new Set([ziel.de])
  for (const quelle of [mische(lektion, z), mische(alle, z)]) {
    for (const a of quelle) {
      if (gewaehlt.length >= anzahl) return gewaehlt
      if (bedeutungen.has(a.de)) continue
      bedeutungen.add(a.de)
      gewaehlt.push(a)
    }
  }
  return gewaehlt
}

/** Antwortmöglichkeiten: richtige plus Ablenker, gemischt. */
export function antworten(ziel: Ausdruck, lektion: Ausdruck[], alle: Ausdruck[], z: Zufall = Math.random): Ausdruck[] {
  return mische([ziel, ...ablenker(ziel, lektion, alle, 3, z)], z)
}

/** Zerlegt die Umschrift in Bausteine ohne Satzzeichen: "khubam, mersi." → ["khubam", "mersi"] */
export function bausteine(umschrift: string): string[] {
  return umschrift
    .split(/\s+/)
    .map((w) => w.replace(/[.,!?;:]+$/u, ''))
    .filter(Boolean)
}

/** Satz bauen lohnt sich erst ab drei Bausteinen (bei zu vielen wird es fummelig). */
export function eignetSichZumBauen(a: { um: string }): boolean {
  const n = bausteine(a.um).length
  return n >= 3 && n <= 7
}

export function istRichtigGebaut(gewaehlt: string[], a: { um: string }): boolean {
  const richtig = bausteine(a.um)
  return gewaehlt.length === richtig.length && gewaehlt.every((w, i) => w === richtig[i])
}

/** Bis zu `anzahl` Sätze zum Bauen: zuerst Ausdrücke der Lektion, dann Dialogzeilen. */
export function saetzeZumBauen<T extends { um: string; id: string }>(ausdruecke: T[], dialog: T[], anzahl = 4): T[] {
  return [...ausdruecke, ...dialog].filter(eignetSichZumBauen).slice(0, anzahl)
}
