// Alle Lektionen an einem Ort. Neue Lektion: Datei anlegen, hier eintragen, `npm run ton` ausführen.
import { lektion01 } from './lektion-01.ts'
import { lektion02 } from './lektion-02.ts'
import { lektion03 } from './lektion-03.ts'
import { lektion04 } from './lektion-04.ts'
import { lektion05 } from './lektion-05.ts'
import { lektion06 } from './lektion-06.ts'
import { lektion07 } from './lektion-07.ts'
import { lektion08 } from './lektion-08.ts'
import type { Ausdruck, DialogZeile, Lektion, LektionVorschau } from './typen.ts'

export const LEKTIONEN: Lektion[] = [
  lektion01, lektion02, lektion03, lektion04, lektion05, lektion06, lektion07, lektion08,
]

export const DEMNAECHST: LektionVorschau[] = [
  { nr: 9, titel: 'Hobbys', kurz: 'Volleyball, Laufen, Klavier, Kochen.' },
  { nr: 10, titel: 'Schule und Alltag', kurz: 'Was du den ganzen Tag machst.' },
  { nr: 11, titel: 'Telefonieren', kurz: 'Ein Anruf bei Verwandten.' },
  { nr: 12, titel: 'Feste', kurz: 'Nowruz, Yaldâ und Geburtstag.' },
]

export const ALLE_AUSDRUECKE: Ausdruck[] = LEKTIONEN.flatMap((l) => l.ausdruecke)
const NACH_ID = new Map(ALLE_AUSDRUECKE.map((a) => [a.id, a]))

export function ausdruck(id: string): Ausdruck | undefined {
  return NACH_ID.get(id)
}

export function lektion(id: string): Lektion | undefined {
  return LEKTIONEN.find((l) => l.id === id)
}

export function lektionVon(ausdruckId: string): Lektion | undefined {
  return LEKTIONEN.find((l) => l.ausdruecke.some((a) => a.id === ausdruckId))
}

/** Alles, was eine Tondatei braucht (für scripts/ton-erzeugen.ts und Tests). */
export function alleTonEintraege(): { id: string; text: string; stimme: 'farid' | 'dilara' }[] {
  const zeilen: (Ausdruck | DialogZeile)[] = LEKTIONEN.flatMap((l) => [...l.ausdruecke, ...l.dialog.zeilen])
  return zeilen.map((z) => ({ id: z.id, text: z.tts ?? z.fa, stimme: 'stimme' in z ? z.stimme : 'farid' }))
}
