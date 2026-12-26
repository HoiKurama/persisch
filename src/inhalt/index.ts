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
import { lektion13 } from './lektion-13.ts'
import { lektion14 } from './lektion-14.ts'
import { lektion15 } from './lektion-15.ts'
import { lektion16 } from './lektion-16.ts'
import { lektion17 } from './lektion-17.ts'
import { lektion18 } from './lektion-18.ts'
import { lektion19 } from './lektion-19.ts'
import { lektion20 } from './lektion-20.ts'
import { lektion21 } from './lektion-21.ts'
import { lektion22 } from './lektion-22.ts'
import { lektion23 } from './lektion-23.ts'
import { lektion24 } from './lektion-24.ts'
import { lektion25 } from './lektion-25.ts'
import { lektion26 } from './lektion-26.ts'
import { lektion27 } from './lektion-27.ts'
import { lektion28 } from './lektion-28.ts'
import { lektion29 } from './lektion-29.ts'
import { lektion30 } from './lektion-30.ts'
import { lektion31 } from './lektion-31.ts'
import { lektion32 } from './lektion-32.ts'
import { lektion33 } from './lektion-33.ts'
import { lektion34 } from './lektion-34.ts'
import { lektion35 } from './lektion-35.ts'
import { lektion36 } from './lektion-36.ts'
import { SCHNELLFRAGEN } from './antworten.ts'
import { GESCHICHTEN } from './geschichten.ts'
import { SCHRIFT, schriftTonId } from './schrift.ts'
import type { Ausdruck, DialogZeile, Lektion, Stimme } from './typen.ts'
import { VERBEN } from './verben.ts'

export const LEKTIONEN: Lektion[] = [
  lektion01, lektion02, lektion03, lektion04, lektion05, lektion06, lektion07, lektion08, lektion09, lektion10, lektion11, lektion12,
  lektion13, lektion14, lektion15, lektion16, lektion17, lektion18, lektion19, lektion20, lektion21, lektion22, lektion23, lektion24,
  lektion25, lektion26, lektion27, lektion28, lektion29, lektion30, lektion31, lektion32, lektion33, lektion34, lektion35, lektion36,
]

export const ALLE_AUSDRUECKE: Ausdruck[] = LEKTIONEN.flatMap((l) => l.ausdruecke)
const NACH_ID = new Map(ALLE_AUSDRUECKE.map((a) => [a.id, a]))

export function ausdruck(id: string): Ausdruck | undefined {
  return NACH_ID.get(id)
}

const VERBFORMEN = new Map(VERBEN.flatMap((v) => v.formen).map((f) => [f.id, f]))

/** Was auf einer Karte im Karteikasten steht: Ausdruck, Verbform oder eigenes Wort (ohne Tondatei). */
export function kartenInhalt(id: string, eigene: Ausdruck[]): { a: Ausdruck; ton: boolean } | undefined {
  const a = ausdruck(id) ?? VERBFORMEN.get(id)
  if (a) return { a, ton: true }
  const wort = eigene.find((w) => w.id === id)
  return wort && { a: wort, ton: false }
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
    GESCHICHTEN.flatMap((g) => g.saetze).find((s) => s.id === id) ??
    VERBEN.flatMap((v) => v.formen).find((f) => f.id === id) ??
    SCHNELLFRAGEN.flatMap((q) => [q.frage, q.antwort]).find((s) => s.id === id) ??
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
    ...GESCHICHTEN.flatMap((g) => g.saetze.map((s) => ({ id: s.id, text: s.tts ?? s.fa, stimme: g.stimme }))),
    ...VERBEN.flatMap((v) => v.formen.map((f) => ({ id: f.id, text: f.fa, stimme: 'farid' as const }))),
    ...SCHNELLFRAGEN.flatMap((q) => [
      { id: q.frage.id, text: q.frage.fa, stimme: 'dilara' as const },
      { id: q.antwort.id, text: q.antwort.fa, stimme: 'farid' as const },
    ]),
    ...SCHRIFT.flatMap((e) => [
      ...e.buchstaben.map((b) => ({ id: schriftTonId(b), text: b.tts, stimme: 'farid' as const })),
      ...e.woerter.map((w) => ({ id: schriftTonId(w), text: w.tts ?? w.fa, stimme: 'farid' as const })),
    ]),
  ]
}
