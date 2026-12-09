// Aufbau der Lerninhalte. Jeder Ausdruck und jede Dialogzeile hat eine eigene Tondatei: public/audio/<id>.m4a

export type Stimme = 'farid' | 'dilara'

export interface Ausdruck {
  /** Eindeutig über alle Lektionen, z. B. "l01-salam". Wird auch als Dateiname der Tondatei genutzt. */
  id: string
  /** Persische Schrift (so, wie man es umgangssprachlich schreibt) */
  fa: string
  /** Lateinische Umschrift, siehe config/umschrift.ts */
  um: string
  /** Deutsche Bedeutung */
  de: string
  /** Wörtliche Übersetzung, wenn sie hilft, den Ausdruck zu verstehen */
  woertlich?: string
  /** Kurzer Tipp zur Verwendung */
  tipp?: string
  /** Text für die Sprachausgabe, falls er von `fa` abweichen muss (z. B. mit Vokalzeichen) */
  tts?: string
}

export interface DialogZeile {
  id: string
  sprecher: string
  stimme: Stimme
  fa: string
  um: string
  de: string
  tts?: string
}

export interface Rollenspiel {
  /** Wer ChatGPT im Rollenspiel ist, z. B. "deine Tante (khâle)" */
  rolle: string
  /** Die Situation in einem Satz, aus deiner Sicht */
  szene: string
  /** Was du im Gespräch schaffen sollst */
  aufgaben: string[]
}

export interface Lektion {
  id: string
  nr: number
  titel: string
  /** Ein Satz, worum es geht */
  kurz: string
  /** Kurze Einführung, bevor der Dialog startet */
  einleitung: string
  dialog: { szene: string; zeilen: DialogZeile[] }
  ausdruecke: Ausdruck[]
  grammatik: { titel: string; text: string }[]
  rollenspiel: Rollenspiel
}

/** Lektionen, die noch nicht geschrieben sind, erscheinen nur als Vorschau. */
export interface LektionVorschau {
  nr: number
  titel: string
  kurz: string
}
