// Stellt eine Runde „Schnell antworten“ zusammen.

import type { SchnellFrage } from '../inhalt/antworten'
import { mische, type Zufall } from './quiz'

/** Sekunden zum Antworten. So lange wartet auch die Tante ungefähr. */
export const ANTWORT_SEKUNDEN = 5

/** Fragen aus Lektionen, deren Wörter schon dran waren. Ganz am Anfang: Lektion 1. */
export function passendeFragen(fragen: SchnellFrage[], gelernt: ReadonlySet<number>): SchnellFrage[] {
  const passend = fragen.filter((f) => gelernt.has(f.lektion))
  return passend.length ? passend : fragen.filter((f) => f.lektion === 1)
}

export function antwortRunde(fragen: SchnellFrage[], anzahl = 8, z: Zufall = Math.random): SchnellFrage[] {
  return mische(fragen, z).slice(0, anzahl)
}
