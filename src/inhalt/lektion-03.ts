import type { Lektion } from './typen.ts'

export const lektion03: Lektion = {
  id: 'l03',
  nr: 3,
  titel: 'Die Familie',
  kurz: 'Wer ist wer? Für Tante und Onkel gibt es je zwei Wörter.',
  einleitung:
    'Minâ zeigt Sâm Familienfotos. Achte darauf, wie genau Persisch zwischen den Seiten der Familie unterscheidet.',
  dialog: {
    szene: 'Minâ und Sâm schauen Fotos auf dem Handy an.',
    zeilen: [
      { id: 'd03-1', sprecher: 'Minâ', stimme: 'dilara', fa: 'این مامان‌بزرگه.', um: 'in mâmân-bozorg-e.', de: 'Das ist Oma.' },
      { id: 'd03-2', sprecher: 'Sâm', stimme: 'farid', fa: 'این کیه؟', um: 'in ki-ye?', de: 'Wer ist das?' },
      { id: 'd03-3', sprecher: 'Minâ', stimme: 'dilara', fa: 'این دایی رضاست، برادر مامانم.', um: 'in dâyi Rezâ-st, barâdar-e mâmânam.', de: 'Das ist Onkel Rezâ, der Bruder meiner Mama.' },
      { id: 'd03-4', sprecher: 'Sâm', stimme: 'farid', fa: 'تو برادر داری؟', um: 'to barâdar dâri?', de: 'Hast du einen Bruder?' },
      { id: 'd03-5', sprecher: 'Minâ', stimme: 'dilara', fa: 'نه، یه خواهر دارم. تو چی؟', um: 'na, ye khâhar dâram. to chi?', de: 'Nein, ich habe eine Schwester. Und du?' },
      { id: 'd03-6', sprecher: 'Sâm', stimme: 'farid', fa: 'من یه برادر و یه خواهر دارم.', um: 'man ye barâdar o ye khâhar dâram.', de: 'Ich habe einen Bruder und eine Schwester.' },
    ],
  },
  ausdruecke: [
    { id: 'l03-mamanbaba', fa: 'مامان و بابا', um: 'mâmân o bâbâ', de: 'Mama und Papa', tipp: 'Fast wie im Deutschen. „o“ heißt „und“.' },
    { id: 'l03-baradar', fa: 'برادر', um: 'barâdar', de: 'Bruder' },
    { id: 'l03-khahar', fa: 'خواهر', um: 'khâhar', de: 'Schwester', tipp: 'Das w in der Schrift spricht man nicht mit.' },
    { id: 'l03-mamanbozorg', fa: 'مامان‌بزرگ', um: 'mâmân-bozorg', de: 'Oma', woertlich: 'große Mama' },
    { id: 'l03-bababozorg', fa: 'بابابزرگ', um: 'bâbâ-bozorg', de: 'Opa', woertlich: 'großer Papa' },
    { id: 'l03-khale', fa: 'خاله', um: 'khâle', de: 'Tante (Schwester der Mutter)' },
    { id: 'l03-amme', fa: 'عمه', um: 'amme', de: 'Tante (Schwester des Vaters)' },
    { id: 'l03-dayi', fa: 'دایی', um: 'dâyi', de: 'Onkel (Bruder der Mutter)' },
    { id: 'l03-amu', fa: 'عمو', um: 'amu', de: 'Onkel (Bruder des Vaters)' },
    { id: 'l03-daram', fa: 'یه برادر و یه خواهر دارم.', um: 'ye barâdar o ye khâhar dâram.', de: 'Ich habe einen Bruder und eine Schwester.', tipp: 'ye = ein/eine, dâram = ich habe.' },
  ],
  grammatik: [
    {
      titel: 'Merkhilfe für Tante und Onkel',
      text:
        'Mamas Seite: khâle (Tante) und dâyi (Onkel). Papas Seite: amme (Tante) und amu (Onkel). ' +
        'Vor den Namen gesetzt werden sie zur Anrede: khâle Maryam, amu Ali.',
    },
    {
      titel: 'Das verbindende -e',
      text:
        'barâdar-e mâmânam = der Bruder meiner Mama. Das -e verbindet zwei Wörter wie „von“. ' +
        'Es heißt Ezâfe und taucht sehr oft auf, auch bei Beschreibungen: ketâb-e khub = ein gutes Buch.',
    },
  ],
  rollenspiel: {
    rolle: 'meine Oma (mâmân-bozorg), die neugierig nach meiner Familie fragt',
    szene: 'Meine Oma fragt mich, wer zu meiner Familie in Deutschland gehört.',
    aufgaben: ['Sag, ob du Geschwister hast', 'Nenne Mama und Papa', 'Frag nach einem Foto: „Wer ist das?“ (in ki-ye?)'],
  },
}
