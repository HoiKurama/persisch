import type { Lektion } from './typen.ts'

export const lektion09: Lektion = {
  id: 'l09',
  nr: 9,
  titel: 'Hobbys',
  kurz: 'Volleyball, Laufen, Klavier, Kochen: Was machst du gern?',
  einleitung:
    'Nach der Begrüßung kommt oft die Frage, was du in deiner Freizeit machst. Minâ fragt Sâm aus.',
  dialog: {
    szene: 'Sâm und Minâ sitzen nach dem Tee zusammen.',
    zeilen: [
      { id: 'd09-1', sprecher: 'Minâ', stimme: 'dilara', fa: 'تو وقت آزادت چی کار می‌کنی؟', um: 'tu vaght-e âzâdet chi kâr mikoni?', de: 'Was machst du in deiner Freizeit?' },
      { id: 'd09-2', sprecher: 'Sâm', stimme: 'farid', fa: 'والیبال بازی می‌کنم. بعضی وقتا هم می‌دوم.', um: 'vâlibâl bâzi mikonam. ba’zi vaghtâ ham midoam.', de: 'Ich spiele Volleyball. Manchmal gehe ich auch laufen.' },
      { id: 'd09-3', sprecher: 'Minâ', stimme: 'dilara', fa: 'چه جالب! ساز هم می‌زنی؟', um: 'che jâleb! sâz ham mizani?', de: 'Wie interessant! Spielst du auch ein Instrument?' },
      { id: 'd09-4', sprecher: 'Sâm', stimme: 'farid', fa: 'آره، پیانو می‌زنم. تو چی دوست داری؟', um: 'âre, piâno mizanam. to chi dust dâri?', de: 'Ja, ich spiele Klavier. Was magst du?' },
      { id: 'd09-5', sprecher: 'Minâ', stimme: 'dilara', fa: 'من آشپزی دوست دارم. می‌خوای با هم غذا درست کنیم؟', um: 'man âshpazi dust dâram. mikhâi bâ ham ghazâ dorost konim?', de: 'Ich koche gern. Wollen wir zusammen kochen?' },
      { id: 'd09-6', sprecher: 'Sâm', stimme: 'farid', fa: 'آره، حتماً! ولی من زیاد بلد نیستم.', um: 'âre, hatman! vali man ziâd balad nistam.', de: 'Ja, unbedingt! Aber ich kann es nicht so gut.' },
    ],
  },
  ausdruecke: [
    { id: 'l09-vaghteazad', fa: 'تو وقت آزادت چی کار می‌کنی؟', um: 'tu vaght-e âzâdet chi kâr mikoni?', de: 'Was machst du in deiner Freizeit?', woertlich: 'In deiner freien Zeit, was machst du?' },
    { id: 'l09-valibal', fa: 'والیبال بازی می‌کنم.', um: 'vâlibâl bâzi mikonam.', de: 'Ich spiele Volleyball.', tipp: 'Für andere Spiele tauschst du nur das erste Wort: futbâl bâzi mikonam (Ich spiele Fußball).' },
    { id: 'l09-midoam', fa: 'هر روز می‌دوم.', um: 'har ruz midoam.', de: 'Ich laufe jeden Tag.' },
    { id: 'l09-piano', fa: 'پیانو می‌زنم.', um: 'piâno mizanam.', de: 'Ich spiele Klavier.', woertlich: 'Ich schlage Klavier.', tipp: 'Bei Instrumenten sagt man mizanam, nicht bâzi mikonam.' },
    { id: 'l09-ahang', fa: 'آهنگ گوش می‌دم.', um: 'âhang gush midam.', de: 'Ich höre Musik.', woertlich: 'Ich gebe Liedern (mein) Ohr.' },
    { id: 'l09-ashpazi', fa: 'آشپزی دوست دارم.', um: 'âshpazi dust dâram.', de: 'Ich koche gern.', woertlich: 'Kochen mag ich.' },
    { id: 'l09-dustnadaram', fa: 'دویدن دوست ندارم.', um: 'davidan dust nadâram.', de: 'Ich laufe nicht gern.', woertlich: 'Laufen mag ich nicht.' },
    { id: 'l09-baham', fa: 'می‌خوای با هم بازی کنیم؟', um: 'mikhâi bâ ham bâzi konim?', de: 'Wollen wir zusammen spielen?' },
    { id: 'l09-baladnistam', fa: 'زیاد بلد نیستم.', um: 'ziâd balad nistam.', de: 'Ich kann das nicht so gut.', tipp: 'balad kennst du schon: fârsi baladam (Ich kann Persisch).' },
    { id: 'l09-khoshgozasht', fa: 'خیلی خوش گذشت!', um: 'kheyli khosh gozasht!', de: 'Es hat viel Spaß gemacht!', woertlich: 'Es ist sehr schön vergangen.', tipp: 'Passt auch zum Abschied nach einem Besuch.' },
  ],
  grammatik: [
    {
      titel: 'Verben aus zwei Teilen',
      text:
        'Viele Verben bestehen aus einem Wort und einem kleinen Verb: bâzi mikonam (ich spiele, wörtlich „ich mache Spiel“), piâno mizanam (ich spiele Klavier). ' +
        'Nur der zweite Teil ändert sich: bâzi mikoni? (Spielst du?), piâno mizani? (Spielst du Klavier?).',
    },
    {
      titel: 'Was du magst',
      text:
        'dust dâram = ich mag, dust nadâram = ich mag nicht, dust dâri? = magst du? Was du magst, steht davor: châyi dust dâram (Ich mag Tee).',
    },
  ],
  rollenspiel: {
    rolle: 'meine Cousine Minâ, die mich noch nicht gut kennt',
    szene: 'Wir unterhalten uns darüber, was wir in unserer Freizeit machen.',
    aufgaben: ['Erzähl von zwei Hobbys (bâzi mikonam, mizanam)', 'Sag etwas, das du nicht magst (dust nadâram)', 'Frag, was Minâ gern macht', 'Schlag vor, etwas zusammen zu machen (bâ ham)'],
  },
}
