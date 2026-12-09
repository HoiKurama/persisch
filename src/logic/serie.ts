// Serie: wie viele Tage am Stück gelernt wurde. Heute zählt mit, sobald gelernt wurde.
// Wurde heute noch nicht gelernt, bleibt die Serie von gestern stehen (sie reißt erst morgen).

import { plusTage } from './datum'

export interface Lerntag {
  /** JJJJ-MM-TT */
  id: string
  sekunden: number
}

/** Ab so vielen Sekunden zählt ein Tag als Lerntag. */
export const MIN_SEKUNDEN = 60

export function serie(tage: Lerntag[], heute: string, min = MIN_SEKUNDEN): number {
  const gelernt = new Set(tage.filter((t) => t.sekunden >= min).map((t) => t.id))
  let tag = gelernt.has(heute) ? heute : plusTage(heute, -1)
  let anzahl = 0
  while (gelernt.has(tag)) {
    anzahl++
    tag = plusTage(tag, -1)
  }
  return anzahl
}
