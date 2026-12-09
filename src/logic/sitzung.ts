// Stellt die tägliche Lernsitzung passend zum Tagesziel zusammen.

import { faelligeKarten, type Karte } from './leitner'

export const TAGESZIELE = [5, 15, 30] as const
export type Tagesziel = (typeof TAGESZIELE)[number]

/** Grob 15–20 Sekunden pro Karte, dazu etwas Luft. */
export function kartenLimit(ziel: Tagesziel): number {
  return { 5: 15, 15: 40, 30: 80 }[ziel]
}

/** Lektionsschritte, die ungefähr ins Tagesziel passen (ein Schritt dauert 2–3 Minuten). */
export function schritteProTag(ziel: Tagesziel): number {
  return { 5: 2, 15: 6, 30: 12 }[ziel]
}

/** Sorgt dafür, dass die zwei Karten desselben Ausdrucks nicht direkt hintereinander kommen. */
export function verteile(karten: Karte[]): Karte[] {
  const rest = [...karten]
  const ergebnis: Karte[] = []
  while (rest.length) {
    const letzte = ergebnis.at(-1)
    const i = rest.findIndex((k) => k.ausdruckId !== letzte?.ausdruckId)
    ergebnis.push(...rest.splice(i === -1 ? 0 : i, 1))
  }
  return ergebnis
}

export function stelleWiederholungZusammen(karten: Karte[], heute: string, ziel: Tagesziel): Karte[] {
  return verteile(faelligeKarten(karten, heute).slice(0, kartenLimit(ziel)))
}

export type Vorschlag =
  | { art: 'wiederholen'; anzahl: number }
  | { art: 'lektion'; lektionId: string }
  | { art: 'geschafft' }
  | { art: 'alles-fertig' }

/**
 * Was „Weiterlernen“ als Nächstes öffnet: erst fällige Karten, dann die nächste Lektion.
 * Ist das Tagesziel erreicht, wird gelobt, aber weiterlernen bleibt möglich.
 */
export function vorschlag(p: {
  faellig: number
  naechsteLektionId: string | null
  sekundenHeute: number
  ziel: Tagesziel
}): Vorschlag {
  if (p.faellig > 0) return { art: 'wiederholen', anzahl: p.faellig }
  if (p.sekundenHeute >= p.ziel * 60) return { art: 'geschafft' }
  if (p.naechsteLektionId) return { art: 'lektion', lektionId: p.naechsteLektionId }
  return { art: 'alles-fertig' }
}
