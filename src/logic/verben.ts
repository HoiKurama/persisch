// Fragen für den Verb-Trainer: abwechselnd „sag es auf Persisch“ und „was hörst du?“.

import type { Verb, VerbForm, Zeit } from '../inhalt/verben'
import { mische, type Zufall } from './quiz'

export interface AuswahlFrage {
  aufgabe: string
  /** Text der Frage; fehlt er, wird der Ton automatisch gespielt */
  frage?: string
  tonId?: string
  optionen: string[]
  richtig: string
  /** Wird nach der Antwort gezeigt */
  loesung?: string
}

export function verbFragen(verben: Verb[], anzahl = 12, z: Zufall = Math.random, nur?: Zeit): AuswahlFrage[] {
  const alle = verben.flatMap((v) => v.formen.filter((f) => !nur || f.zeit === nur).map((f) => ({ v, f })))
  return mische(alle, z)
    .slice(0, anzahl)
    .map(({ v, f }, i) => {
      const hoeren = i % 2 === 1
      const feld: keyof VerbForm = hoeren ? 'de' : 'um'
      // Andere Formen desselben Verbs: So entscheidet die Endung, nicht das Wort
      const andere = [...new Set(mische(v.formen.filter((x) => !nur || x.zeit === nur), z).map((x) => x[feld]))].filter((x) => x !== f[feld]).slice(0, 3)
      return {
        aufgabe: hoeren ? 'Was hörst du?' : 'Wie heißt das auf Persisch?',
        frage: hoeren ? undefined : f.de,
        tonId: f.id,
        optionen: mische([f[feld], ...andere], z),
        richtig: f[feld],
        loesung: `${f.um} – ${f.de}`,
      }
    })
}
