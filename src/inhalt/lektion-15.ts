import type { Lektion } from './typen.ts'

export const lektion15: Lektion = {
  id: 'l15',
  nr: 15,
  titel: 'Früher',
  kurz: 'Geschichten von früher verstehen und danach fragen.',
  einleitung:
    'Großeltern erzählen gern von früher. Oma zeigt Sâm ein altes Fotoalbum. Achte auf mi- vor der Vergangenheit: Damit sagt man, was man immer wieder getan hat.',
  dialog: {
    szene: 'Oma und Sâm sitzen mit dem Fotoalbum auf dem Sofa.',
    zeilen: [
      { id: 'd15-1', sprecher: 'Oma', stimme: 'dilara', fa: 'این منم، بچه که بودم.', um: 'in manam, bachche ke budam.', de: 'Das bin ich, als ich ein Kind war.' },
      { id: 'd15-2', sprecher: 'Sâm', stimme: 'farid', fa: 'چه خوشگل بودین! کجا زندگی می‌کردین؟', um: 'che khoshgel budin! kojâ zendegi mikardin?', de: 'Wie hübsch Sie waren! Wo haben Sie gewohnt?' },
      { id: 'd15-3', sprecher: 'Oma', stimme: 'dilara', fa: 'اون موقع تو یه روستای کوچیک زندگی می‌کردیم.', um: 'un moghe’ tu ye rustâ-ye kuchik zendegi mikardim.', de: 'Damals haben wir in einem kleinen Dorf gewohnt.' },
      { id: 'd15-4', sprecher: 'Sâm', stimme: 'farid', fa: 'مدرسه هم می‌رفتین؟', um: 'madrese ham miraftin?', de: 'Sind Sie auch zur Schule gegangen?' },
      { id: 'd15-5', sprecher: 'Oma', stimme: 'dilara', fa: 'آره، هر روز پیاده می‌رفتم. زمستونا خیلی سرد بود.', um: 'âre, har ruz piâde miraftam. zemestunâ kheyli sard bud.', de: 'Ja, ich ging jeden Tag zu Fuß. Im Winter war es sehr kalt.' },
      { id: 'd15-6', sprecher: 'Sâm', stimme: 'farid', fa: 'با بابابزرگ چطوری آشنا شدین؟', um: 'bâ bâbâ-bozorg chetori âshnâ shodin?', de: 'Wie haben Sie Opa kennengelernt?' },
      { id: 'd15-7', sprecher: 'Oma', stimme: 'dilara', fa: 'تو عروسی دخترخاله‌م. یادش بخیر!', um: 'tu arusi-ye dokhtar-khâlam. yâdesh bekheyr!', de: 'Auf der Hochzeit meiner Cousine. Das waren schöne Zeiten!' },
    ],
  },
  ausdruecke: [
    { id: 'l15-bachchebudam', fa: 'بچه که بودم', um: 'bachche ke budam', de: 'als ich ein Kind war' },
    { id: 'l15-unmoghe', fa: 'اون موقع', um: 'un moghe’', de: 'damals' },
    { id: 'l15-ghadima', fa: 'قدیما بهتر بود.', um: 'ghadimâ behtar bud.', de: 'Früher war es besser.' },
    { id: 'l15-miraftam', fa: 'هر روز پیاده می‌رفتم.', um: 'har ruz piâde miraftam.', de: 'Ich ging jeden Tag zu Fuß.' },
    { id: 'l15-zendegimikardim', fa: 'قبلاً اینجا زندگی می‌کردیم.', um: 'ghablan injâ zendegi mikardim.', de: 'Früher haben wir hier gewohnt.' },
    { id: 'l15-yadamnist', fa: 'یادم نیست.', um: 'yâdam nist.', de: 'Ich erinnere mich nicht.', woertlich: 'Es ist nicht in meinem Gedächtnis.' },
    { id: 'l15-yadete', fa: 'یادته؟', um: 'yâdete?', de: 'Erinnerst du dich?' },
    { id: 'l15-yadeshbekheyr', fa: 'یادش بخیر!', um: 'yâdesh bekheyr!', de: 'Das waren schöne Zeiten!', woertlich: 'Die Erinnerung daran sei gut!', tipp: 'Hörst du oft, wenn Ältere von früher erzählen.' },
    { id: 'l15-ashnashodin', fa: 'چطوری آشنا شدین؟', um: 'chetori âshnâ shodin?', de: 'Wie habt ihr euch kennengelernt?' },
    { id: 'l15-tarif', fa: 'از قدیما تعریف کنین!', um: 'az ghadimâ ta’rif konin!', de: 'Erzählen Sie von früher!', tipp: 'Mit diesem Satz bringst du Großeltern sicher zum Erzählen.' },
  ],
  grammatik: [
    {
      titel: 'Einmal oder immer wieder',
      text:
        'raftam = ich ging (einmal). miraftam = ich ging immer, ich ging gerade. Du setzt nur mi- vor die Vergangenheit: mikardam, mikhordam, midâdam.',
    },
    {
      titel: 'als: ke',
      text:
        'Das kleine ke steht hinter dem ersten Wort: bachche ke budam (als ich Kind war), Tehrân ke budim (als wir in Teheran waren).',
    },
  ],
  rollenspiel: {
    rolle: 'meine Oma (mâmân-bozorg), die gern von früher erzählt',
    szene: 'Wir sehen uns ein altes Fotoalbum an.',
    aufgaben: ['Bitte sie, von früher zu erzählen', 'Frag, wo sie gewohnt hat und ob sie zur Schule ging', 'Frag, wie sie Opa kennengelernt hat', 'Erzähl etwas aus deiner Kindheit (bachche ke budam)'],
  },
}
