// Karteikasten nach Leitner: 5 Fächer. Wer eine Karte gut kann, rückt ein Fach weiter und sieht sie später wieder.

import { plusTage } from './datum'

export type Richtung = 'hoeren' | 'sprechen'
export type Bewertung = 'nochmal' | 'schwer' | 'gut'

export interface Karte {
  /** `${ausdruckId}:${richtung}` */
  id: string
  ausdruckId: string
  richtung: Richtung
  fach: number
  /** JJJJ-MM-TT: ab diesem Tag ist die Karte wieder dran */
  faellig: string
  /** wie oft schon geübt */
  wiederholungen: number
  zuletzt?: string
}

export const FAECHER = 5
/** Tage bis zur nächsten Wiederholung, je Fach (Index = Fach) */
export const ABSTAND_TAGE = [0, 1, 2, 4, 8, 16] as const

export function kartenId(ausdruckId: string, richtung: Richtung): string {
  return `${ausdruckId}:${richtung}`
}

/** Neue Karten für einen Ausdruck. Sie sind ab morgen dran, weil die Lektion selbst schon die erste Übung ist. */
export function neueKarten(ausdruckId: string, heute: string): Karte[] {
  return (['hoeren', 'sprechen'] as const).map((richtung) => ({
    id: kartenId(ausdruckId, richtung),
    ausdruckId,
    richtung,
    fach: 1,
    faellig: plusTage(heute, ABSTAND_TAGE[1]),
    wiederholungen: 0,
  }))
}

/**
 * Karte für etwas, das gerade falsch war (Verb-Trainer): Fach 1, ab morgen dran.
 * Eine vorhandene Karte fällt zurück, wird aber nie später dran sein als vorher.
 */
export function karteNachFehler(alt: Karte | undefined, ausdruckId: string, richtung: Richtung, heute: string): Karte {
  const neu = neueKarten(ausdruckId, heute).find((k) => k.richtung === richtung)!
  if (!alt) return neu
  return { ...alt, fach: 1, faellig: alt.faellig < neu.faellig ? alt.faellig : neu.faellig }
}

export function istFaellig(k: Karte, heute: string): boolean {
  return k.faellig <= heute
}

/**
 * Wendet eine Bewertung an.
 * - nochmal: zurück in Fach 1, heute nochmal dran
 * - schwer: bleibt im Fach, kommt nach dessen Abstand wieder
 * - gut: ein Fach weiter (höchstens 5)
 */
export function bewerte(k: Karte, b: Bewertung, heute: string): Karte {
  const basis = { ...k, wiederholungen: k.wiederholungen + 1, zuletzt: heute }
  if (b === 'nochmal') return { ...basis, fach: 1, faellig: heute }
  const fach = b === 'gut' ? Math.min(FAECHER, k.fach + 1) : Math.max(1, k.fach)
  return { ...basis, fach, faellig: plusTage(heute, ABSTAND_TAGE[fach]) }
}

/** Fällige Karten in sinnvoller Reihenfolge: zuerst am längsten überfällig, dann niedrige Fächer. */
export function faelligeKarten(karten: Karte[], heute: string): Karte[] {
  return karten
    .filter((k) => istFaellig(k, heute))
    .sort((a, b) => (a.faellig === b.faellig ? a.fach - b.fach : a.faellig < b.faellig ? -1 : 1))
}
