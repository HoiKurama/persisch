// Fragen für den Schrift-Kurs: Laut erkennen, Wort lesen, gehörtes Wort finden.

import { schriftTonId, type Buchstabe, type LeseWort, type SchriftEinheit } from '../inhalt/schrift'
import { mische, type Zufall } from './quiz'

export interface SchriftFrage {
  /** laut: Buchstabe → Laut, lesen: Wort → Umschrift, finden: hören → Wort in persischer Schrift */
  art: 'laut' | 'lesen' | 'finden'
  tonId: string
  /** Persische Schrift, um die es geht */
  fa: string
  /** Auflösung nach der Antwort */
  um: string
  de: string
  optionen: string[]
  richtig: string
}

/** Richtige Antwort plus bis zu drei andere. Zuerst aus `nah`, dann aus `weit`, ohne gleiche Texte. */
function optionen(richtig: string, nah: string[], weit: string[], z: Zufall): string[] {
  const alle = [...mische(nah, z), ...mische(weit, z)].filter((x) => x !== richtig)
  return mische([richtig, ...[...new Set(alle)].slice(0, 3)], z)
}

function lautFrage(b: Buchstabe, nah: Buchstabe[], weit: Buchstabe[], z: Zufall): SchriftFrage {
  return {
    art: 'laut',
    tonId: schriftTonId(b),
    fa: b.zeichen,
    um: b.laut,
    de: `Der Buchstabe heißt ${b.name}.`,
    // Nach Lauten statt Namen, damit gleich klingende Buchstaben (ز ذ ض ظ) nie als falsche Antwort auftauchen
    optionen: optionen(b.laut, nah.map((x) => x.laut), weit.map((x) => x.laut), z),
    richtig: b.laut,
  }
}

function wortFrage(art: 'lesen' | 'finden', w: LeseWort, nah: LeseWort[], weit: LeseWort[], z: Zufall): SchriftFrage {
  const feld = art === 'lesen' ? 'um' : 'fa'
  return {
    art,
    tonId: schriftTonId(w),
    fa: w.fa,
    um: w.um,
    de: w.de,
    optionen: optionen(w[feld], nah.map((x) => x[feld]), weit.map((x) => x[feld]), z),
    richtig: w[feld],
  }
}

/** Übung am Ende einer Einheit: erst alle Buchstaben, dann alle Wörter lesen und finden. */
export function fragenFuerEinheit(e: SchriftEinheit, bisher: SchriftEinheit[], z: Zufall = Math.random): SchriftFrage[] {
  const alleB = bisher.flatMap((x) => x.buchstaben)
  const alleW = bisher.flatMap((x) => x.woerter)
  return [
    ...mische(e.buchstaben, z).map((b) => lautFrage(b, e.buchstaben, alleB, z)),
    ...mische(e.woerter, z).map((w) => wortFrage('lesen', w, e.woerter, alleW, z)),
    ...mische(e.woerter, z).map((w) => wortFrage('finden', w, e.woerter, alleW, z)),
  ]
}

/** Gemischte Übung über alles, was schon gelernt ist: je `anzahl` Fragen pro Art. */
export function gemischteFragen(gelernt: SchriftEinheit[], anzahl = 4, z: Zufall = Math.random): SchriftFrage[] {
  const b = gelernt.flatMap((x) => x.buchstaben)
  const w = gelernt.flatMap((x) => x.woerter)
  const woerter = mische(w, z)
  return [
    ...mische(b, z).slice(0, anzahl).map((x) => lautFrage(x, b, [], z)),
    ...woerter.slice(0, anzahl).map((x) => wortFrage('lesen', x, w, [], z)),
    ...woerter.slice(-anzahl).map((x) => wortFrage('finden', x, w, [], z)),
  ]
}
