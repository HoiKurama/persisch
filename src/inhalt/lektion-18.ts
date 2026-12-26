import type { Lektion } from './typen.ts'

export const lektion18: Lektion = {
  id: 'l18',
  nr: 18,
  titel: 'Einkaufen',
  kurz: 'Preise verstehen, handeln und bezahlen.',
  einleitung:
    'Auf dem Basar gehört Handeln dazu. Und Achtung, Taarof: Sagt die Verkäuferin ghâbel nadâre, ist das höflich gemeint. Du bezahlst trotzdem.',
  dialog: {
    szene: 'Sâm steht auf dem Basar vor einem Stand mit Tüchern.',
    zeilen: [
      { id: 'd18-1', sprecher: 'Sâm', stimme: 'farid', fa: 'ببخشید، این چنده؟', um: 'bebakhshid, in chande?', de: 'Entschuldigung, was kostet das?' },
      { id: 'd18-2', sprecher: 'Verkäuferin', stimme: 'dilara', fa: 'پونصد هزار تومن. قابل نداره.', um: 'punsad hezâr toman. ghâbel nadâre.', de: 'Fünfhunderttausend Toman. Nicht der Rede wert.' },
      { id: 'd18-3', sprecher: 'Sâm', stimme: 'farid', fa: 'خیلی گرونه! ارزون‌تر هم دارین؟', um: 'kheyli gerun-e! arzuntar ham dârin?', de: 'Das ist sehr teuer! Haben Sie auch etwas Günstigeres?' },
      { id: 'd18-4', sprecher: 'Verkäuferin', stimme: 'dilara', fa: 'اون یکی ارزون‌تره. چه رنگی می‌خواین؟', um: 'un yeki arzuntar-e. che rangi mikhâin?', de: 'Das andere ist günstiger. Welche Farbe möchten Sie?' },
      { id: 'd18-5', sprecher: 'Sâm', stimme: 'farid', fa: 'آبی، لطفاً. می‌شه یه کم تخفیف بدین؟', um: 'âbi, lotfan. mishe ye kam takhfif bedin?', de: 'Blau, bitte. Können Sie ein bisschen Rabatt geben?' },
      { id: 'd18-6', sprecher: 'Verkäuferin', stimme: 'dilara', fa: 'چشم، برای شما چهارصد.', um: 'chashm, barâ-ye shomâ chahârsad.', de: 'Gern, für Sie vierhundert.' },
      { id: 'd18-7', sprecher: 'Sâm', stimme: 'farid', fa: 'مرسی! همین رو می‌برم.', um: 'mersi! hamin-o mibaram.', de: 'Danke! Das nehme ich.' },
    ],
  },
  ausdruecke: [
    { id: 'l18-chande', fa: 'این چنده؟', um: 'in chande?', de: 'Was kostet das?' },
    { id: 'l18-gerune', fa: 'خیلی گرونه!', um: 'kheyli gerun-e!', de: 'Das ist sehr teuer!' },
    { id: 'l18-arzuntar', fa: 'ارزون‌تر هم دارین؟', um: 'arzuntar ham dârin?', de: 'Haben Sie auch etwas Günstigeres?' },
    { id: 'l18-takhfif', fa: 'می‌شه تخفیف بدین؟', um: 'mishe takhfif bedin?', de: 'Können Sie Rabatt geben?', tipp: 'mishe …? heißt „Geht es, dass …?“ und macht jede Bitte höflich.' },
    { id: 'l18-mibaram', fa: 'همین رو می‌برم.', um: 'hamin-o mibaram.', de: 'Das nehme ich.' },
    { id: 'l18-negah', fa: 'فقط نگاه می‌کنم.', um: 'faghat negâh mikonam.', de: 'Ich schaue nur.' },
    { id: 'l18-kart', fa: 'با کارت می‌شه؟', um: 'bâ kârt mishe?', de: 'Geht es mit Karte?' },
    { id: 'l18-farben', fa: 'قرمز، آبی، سبز، سفید، سیاه', um: 'ghermez, âbi, sabz, sefid, siâh', de: 'rot, blau, grün, weiß, schwarz' },
    { id: 'l18-groesse', fa: 'کوچیک‌تر، بزرگ‌تر', um: 'kuchiktar, bozorgtar', de: 'kleiner, größer' },
    { id: 'l18-tausend', fa: 'هزار، صد هزار، یه میلیون', um: 'hezâr, sad hezâr, ye milyun', de: 'tausend, hunderttausend, eine Million' },
  ],
  grammatik: [
    {
      titel: 'Preise im Iran',
      text:
        'Man rechnet in Toman, und die Zahlen sind groß. Das Wort hezâr (tausend) lässt man beim Handeln oft weg: chahârsad kann vierhunderttausend heißen. Auf Geldscheinen steht der Rial. Zehn Rial sind ein Toman.',
    },
    {
      titel: 'Höflich bitten mit mishe',
      text:
        'mishe + Verb mit be-: mishe komakam konin? (Könnten Sie mir helfen?), mishe âb bedin? (Könnten Sie mir Wasser geben?).',
    },
  ],
  rollenspiel: {
    rolle: 'eine Verkäuferin auf dem Basar, die gern handelt',
    szene: 'Ich suche ein Geschenk für meine Mutter.',
    aufgaben: ['Frag nach dem Preis', 'Sag, dass es zu teuer ist, und bitte um Rabatt', 'Frag nach einer anderen Farbe', 'Kauf etwas (hamin-o mibaram)'],
  },
}
