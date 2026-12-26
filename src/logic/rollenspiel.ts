// Baut den Text, den man in den Sprachmodus von ChatGPT kopiert.

import type { Ausdruck, Lektion } from '../inhalt/typen'

export function rollenspielText(l: Lektion, bekannt: Ausdruck[]): string {
  const r = l.rollenspiel
  const woerter = bekannt.map((a) => `${a.um} (${a.de})`).join(', ')
  return [
    `Lass uns ein Rollenspiel auf Persisch machen, im gesprochenen Teheraner Alltagspersisch.`,
    `Ich bin Anfänger und lerne Persisch, um mit meiner Familie zu reden.`,
    `Du bist ${r.rolle}. Situation: ${r.szene}`,
    `Regeln:`,
    `- Sprich langsam und in kurzen, einfachen Sätzen.`,
    `- Benutze vor allem Wörter, die ich schon kenne: ${woerter}.${l.nr > 6 ? ' Einfache Grundwörter kenne ich auch.' : ''}`,
    `- Fang du an und warte dann auf meine Antwort.`,
    `- Wenn ich nicht weiterweiß oder einen Fehler mache, hilf mir kurz auf Deutsch und lass mich es nochmal versuchen.`,
    `- Meine Ziele: ${r.aufgaben.join('; ')}.`,
    `- Wenn ich „Stopp“ sage, beende das Rollenspiel und gib mir auf Deutsch eine kurze Rückmeldung: Was war gut, was sollte ich üben?`,
  ].join('\n')
}

/** Die Rolle steht aus Sicht des Lernenden („meine Tante, die mich …“). In der App wird sie ihm vorgelesen: „deine Tante, die dich …“. */
export function rolleFuerDich(rolle: string): string {
  return rolle
    .replace(/\bmein(e|er|em|en|es)?\b/g, 'dein$1')
    .replace(/\bmich\b/g, 'dich')
    .replace(/\bmir\b/g, 'dir')
}
