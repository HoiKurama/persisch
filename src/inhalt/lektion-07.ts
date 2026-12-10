import type { Lektion } from './typen.ts'

export const lektion07: Lektion = {
  id: 'l07',
  nr: 7,
  titel: 'Fragen stellen',
  kurz: 'Wer, was, wo, wann, warum? Und: Was heißt das?',
  einleitung:
    'Mit ein paar Fragewörtern hältst du jedes Gespräch am Laufen. Sâm entdeckt bei Minâ etwas, das er nicht kennt.',
  dialog: {
    szene: 'In der Küche steht ein großes Gerät aus Metall.',
    zeilen: [
      { id: 'd07-1', sprecher: 'Sâm', stimme: 'farid', fa: 'مینا، این چیه؟', um: 'Minâ, in chiye?', de: 'Minâ, was ist das?' },
      { id: 'd07-2', sprecher: 'Minâ', stimme: 'dilara', fa: 'این سماوره.', um: 'in samâvar-e.', de: 'Das ist ein Samowar.' },
      { id: 'd07-3', sprecher: 'Sâm', stimme: 'farid', fa: 'سماور یعنی چی؟', um: 'samâvar ya’ni chi?', de: 'Was heißt Samowar?' },
      { id: 'd07-4', sprecher: 'Minâ', stimme: 'dilara', fa: 'باهاش چایی درست می‌کنیم. تو آلمان سماور ندارین؟', um: 'bâhâsh châyi dorost mikonim. tu âlmân samâvar nadârin?', de: 'Damit machen wir Tee. Habt ihr in Deutschland keinen Samowar?' },
      { id: 'd07-5', sprecher: 'Sâm', stimme: 'farid', fa: 'نه، ما کتری داریم. چرا این‌قدر بزرگه؟', um: 'na, mâ ketri dârim. cherâ inghadr bozorg-e?', de: 'Nein, wir haben einen Wasserkessel. Warum ist er so groß?' },
      { id: 'd07-6', sprecher: 'Minâ', stimme: 'dilara', fa: 'چون خانواده‌ی ما خیلی بزرگه!', um: 'chon khânevâde-ye mâ kheyli bozorg-e!', de: 'Weil unsere Familie sehr groß ist!' },
    ],
  },
  ausdruecke: [
    { id: 'l07-inchiye', fa: 'این چیه؟', um: 'in chiye?', de: 'Was ist das?' },
    { id: 'l07-yanichi', fa: 'یعنی چی؟', um: 'ya’ni chi?', de: 'Was heißt das?', tipp: 'Mit einem Wort davor: samâvar ya’ni chi? (Was heißt Samowar?)' },
    { id: 'l07-befarsi', fa: 'به فارسی چی می‌گن؟', um: 'be fârsi chi migan?', de: 'Wie sagt man das auf Persisch?', woertlich: 'Auf Persisch, was sagen sie?' },
    { id: 'l07-kojai', fa: 'کجایی؟', um: 'kojâi?', de: 'Wo bist du?' },
    { id: 'l07-kojazendegi', fa: 'کجا زندگی می‌کنی؟', um: 'kojâ zendegi mikoni?', de: 'Wo wohnst du?' },
    { id: 'l07-key', fa: 'کی میای؟', um: 'key miâi?', de: 'Wann kommst du?', tipp: 'key (wann) und ki (wer) schreibt man gleich: کی. Man hört den Unterschied.' },
    { id: 'l07-chera', fa: 'چرا نمیای؟', um: 'cherâ nemiâi?', de: 'Warum kommst du nicht?', tipp: 'ne- vor dem Verb heißt „nicht“: miâi (du kommst), nemiâi (du kommst nicht).' },
    { id: 'l07-chikar', fa: 'چی کار می‌کنی؟', um: 'chi kâr mikoni?', de: 'Was machst du?' },
    { id: 'l07-chimikhai', fa: 'چی می‌خوای؟', um: 'chi mikhâi?', de: 'Was möchtest du?' },
    { id: 'l07-kodum', fa: 'کدوم رو می‌خوای؟', um: 'kodum-o mikhâi?', de: 'Welches möchtest du?' },
  ],
  grammatik: [
    {
      titel: 'Die wichtigsten Fragewörter',
      text:
        'ki (wer), chi (was), kojâ (wo), key (wann), cherâ (warum), chetori (wie), kodum (welche), chand (wie viel). ' +
        'Das Fragewort steht meist da, wo im Satz die Antwort stehen würde: kojâ zendegi mikoni? – tu âlmân zendegi mikonam.',
    },
    {
      titel: 'Fragen ohne Fragewort',
      text: 'Für eine Ja-Nein-Frage ändert sich nichts am Satz, nur die Stimme geht am Ende hoch: miâi? (Kommst du?) – miâi. (Du kommst.)',
    },
  ],
  rollenspiel: {
    rolle: 'meine Cousine Minâ, die mir ihre Wohnung in Teheran zeigt',
    szene: 'Ich bin zum ersten Mal bei ihr und frage nach allem, was ich sehe.',
    aufgaben: ['Frag nach mindestens drei Dingen (in chiye?)', 'Frag, was ein Wort heißt (ya’ni chi?)', 'Frag, wie man etwas auf Persisch sagt', 'Frag, wann ihr euch wiederseht'],
  },
}
