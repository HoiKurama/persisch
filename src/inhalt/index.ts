// Alle Lektionen an einem Ort. Neue Lektion: Datei anlegen, hier eintragen, `npm run ton` ausführen.
import { lektion01 } from './lektion-01.ts'
import { lektion02 } from './lektion-02.ts'
import { lektion03 } from './lektion-03.ts'
import { lektion04 } from './lektion-04.ts'
import { lektion05 } from './lektion-05.ts'
import { lektion06 } from './lektion-06.ts'
import { lektion07 } from './lektion-07.ts'
import { lektion08 } from './lektion-08.ts'
import { lektion09 } from './lektion-09.ts'
import { lektion10 } from './lektion-10.ts'
import { lektion11 } from './lektion-11.ts'
import { lektion12 } from './lektion-12.ts'
import { SCHRIFT, schriftTonId } from './schrift.ts'
import type { Ausdruck, DialogZeile, Lektion, Stimme } from './typen.ts'

export const LEKTIONEN: Lektion[] = [
  lektion01, lektion02, lektion03, lektion04, lektion05, lektion06, lektion07, lektion08, lektion09, lektion10, lektion11, lektion12,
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

/** Text zu einer Ton-ID, egal ob Ausdruck, Dialogzeile, Buchstabe oder Lesewort. */
export function tonEintrag(id: string): { fa: string; um: string; de: string } | undefined {
  return (
    ausdruck(id) ??
    LEKTIONEN.flatMap((l) => l.dialog.zeilen).find((z) => z.id === id) ??
    SCHRIFT.flatMap((e) => [
      ...e.woerter,
      ...e.buchstaben.map((b) => ({ id: b.id, fa: b.zeichen, um: b.name, de: `Buchstabe, Laut ${b.laut}` })),
    ]).find((x) => schriftTonId(x) === id)
  )
}

/** Alles, was eine Tondatei braucht (für scripts/ton-erzeugen.ts und Tests). */
export function alleTonEintraege(): { id: string; text: string; stimme: Stimme }[] {
  const zeilen: (Ausdruck | DialogZeile)[] = LEKTIONEN.flatMap((l) => [...l.ausdruecke, ...l.dialog.zeilen])
  return [
    ...zeilen.map((z) => ({ id: z.id, text: z.tts ?? z.fa, stimme: 'stimme' in z ? z.stimme : ('farid' as const) })),
    ...SCHRIFT.flatMap((e) => [
      ...e.buchstaben.map((b) => ({ id: schriftTonId(b), text: b.tts, stimme: 'farid' as const })),
      ...e.woerter.map((w) => ({ id: schriftTonId(w), text: w.tts ?? w.fa, stimme: 'farid' as const })),
    ]),
  ]
}
