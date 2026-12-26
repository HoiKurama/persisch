import Dexie, { type EntityTable } from 'dexie'
import type { Karte } from '../logic/leitner'
import type { Lerntag } from '../logic/serie'
import type { Tagesziel } from '../logic/sitzung'

export interface Einstellungen {
  id: 'app'
  eingerichtet: boolean
  tagesziel: Tagesziel
  /** persische Schrift unter der Umschrift zeigen */
  schrift: boolean
  /** Abspieltempo: 1 = normal, 0.75 = langsam */
  tempo: 1 | 0.75
  theme: 'system' | 'hell' | 'dunkel'
}

export const SCHRITTE = ['dialog', 'woerter', 'quiz', 'bauen', 'sprechen', 'rollenspiel'] as const
export type Schritt = (typeof SCHRITTE)[number]

export interface LektionStand {
  /** Lektions-ID, z. B. "l01" */
  id: string
  erledigt: Schritt[]
  fertigAm?: string
}

/** Abgeschlossene Einheit im Schrift-Kurs */
export interface SchriftStand {
  /** Einheiten-ID, z. B. "s1" */
  id: string
  fertigAm: string
}

/** Gehörte Geschichte, bei der alle Fragen beantwortet sind */
export interface GeschichteStand {
  id: string
  fertigAm: string
}

/** Selbst eingetragenes Wort. Passt auf `Ausdruck`, hat aber keine Tondatei. */
export interface EigenesWort {
  /** `e-<uuid>` */
  id: string
  um: string
  de: string
  /** Persische Schrift, darf leer sein */
  fa: string
  /** Notiz, z. B. wer das sagt */
  tipp?: string
  am: string
}

export interface Aufnahme {
  /** Ausdruck-ID */
  id: string
  blob: Blob
  typ: string
  am: string
}

export interface Meldung {
  id: string
  eintragId: string
  art: 'aussprache' | 'uebersetzung' | 'anderes'
  notiz: string
  am: string
}

export class GoftoguDB extends Dexie {
  einstellungen!: EntityTable<Einstellungen, 'id'>
  karten!: EntityTable<Karte, 'id'>
  lektionen!: EntityTable<LektionStand, 'id'>
  tage!: EntityTable<Lerntag, 'id'>
  aufnahmen!: EntityTable<Aufnahme, 'id'>
  meldungen!: EntityTable<Meldung, 'id'>
  schrift!: EntityTable<SchriftStand, 'id'>
  geschichten!: EntityTable<GeschichteStand, 'id'>
  eigene!: EntityTable<EigenesWort, 'id'>

  constructor(name = 'goftogu') {
    super(name)
    this.version(1).stores({
      einstellungen: 'id',
      karten: 'id, faellig, ausdruckId',
      lektionen: 'id',
      tage: 'id',
      aufnahmen: 'id',
      meldungen: 'id, eintragId',
    })
    // v0.3: Schrift-Kurs
    this.version(2).stores({ schrift: 'id' })
    // v1.1: Hörgeschichten
    this.version(3).stores({ geschichten: 'id' })
    // v1.2: eigene Wörter
    this.version(4).stores({ eigene: 'id' })
  }
}

/** Tabellen im Backup. Aufnahmen fehlen absichtlich (zu groß, nur fürs eigene Vergleichen). */
export const BACKUP_TABELLEN = ['einstellungen', 'karten', 'lektionen', 'tage', 'meldungen', 'schrift', 'geschichten', 'eigene'] as const
export type BackupTabelle = (typeof BACKUP_TABELLEN)[number]

export const db = new GoftoguDB()

export function standardEinstellungen(): Einstellungen {
  return { id: 'app', eingerichtet: false, tagesziel: 15, schrift: true, tempo: 1, theme: 'system' }
}
