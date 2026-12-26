import type { Lektion } from './typen.ts'

export const lektion30: Lektion = {
  id: 'l30',
  nr: 30,
  titel: 'Zu Hause helfen',
  kurz: 'Anbieten zu helfen und Aufträge im Haushalt verstehen.',
  einleitung:
    'Als Gast sollst du sitzen bleiben. Bietest du trotzdem Hilfe an, freuen sich alle.',
  dialog: {
    szene: 'Kurz vor dem Abendessen in Omas Küche.',
    zeilen: [
      { id: 'd30-1', sprecher: 'Sâm', stimme: 'farid', fa: 'مامان‌بزرگ، کمک نمی‌خواین؟', um: 'mâmân-bozorg, komak nemikhâin?', de: 'Oma, brauchen Sie keine Hilfe?' },
      { id: 'd30-2', sprecher: 'Oma', stimme: 'dilara', fa: 'نه عزیزم، تو مهمونی، بشین!', um: 'na azizam, to mehmuni, beshin!', de: 'Nein, mein Lieber, du bist Gast, setz dich!' },
      { id: 'd30-3', sprecher: 'Sâm', stimme: 'farid', fa: 'نه، می‌خوام کمک کنم. ظرفا رو بشورم؟', um: 'na, mikhâm komak konam. zarfâ-ro beshuram?', de: 'Doch, ich will helfen. Soll ich abwaschen?' },
      { id: 'd30-4', sprecher: 'Oma', stimme: 'dilara', fa: 'خب، پس سفره رو بنداز.', um: 'khob, pas sofre-ro bendâz.', de: 'Na gut, dann deck den Tisch.' },
      { id: 'd30-5', sprecher: 'Sâm', stimme: 'farid', fa: 'باشه. قاشقا کجان؟', um: 'bâshe. ghâshoghâ kojân?', de: 'Okay. Wo sind die Löffel?' },
      { id: 'd30-6', sprecher: 'Oma', stimme: 'dilara', fa: 'تو آشپزخونه، روی میز. لیوانا رو هم بیار.', um: 'tu âshpazkhune, ru-ye miz. livânâ-ro ham biâr.', de: 'In der Küche, auf dem Tisch. Bring auch die Gläser mit.' },
      { id: 'd30-7', sprecher: 'Sâm', stimme: 'farid', fa: 'تموم شد! دیگه چی کار کنم؟', um: 'tamum shod! dige chi kâr konam?', de: 'Fertig! Was soll ich noch machen?' },
    ],
  },
  ausdruecke: [
    { id: 'l30-komak', fa: 'کمک نمی‌خواین؟', um: 'komak nemikhâin?', de: 'Brauchen Sie keine Hilfe?' },
    { id: 'l30-sofre', fa: 'سفره رو بنداز.', um: 'sofre-ro bendâz.', de: 'Deck den Tisch.', woertlich: 'Breite das Tischtuch aus.', tipp: 'Die sofre ist das Tuch, auf dem gegessen wird, oft auf dem Boden.' },
    { id: 'l30-zarfa', fa: 'ظرفا رو من می‌شورم.', um: 'zarfâ-ro man mishuram.', de: 'Ich wasche ab.' },
    { id: 'l30-otagham', fa: 'اتاقم رو جمع می‌کنم.', um: 'otâgham-o jam’ mikonam.', de: 'Ich räume mein Zimmer auf.' },
    { id: 'l30-bezaram', fa: 'اینو کجا بذارم؟', um: 'in-o kojâ bezâram?', de: 'Wo soll ich das hinstellen?' },
    { id: 'l30-yakhchal', fa: 'از یخچال بیار.', um: 'az yakhchâl biâr.', de: 'Hol es aus dem Kühlschrank.' },
    { id: 'l30-dar', fa: 'در رو ببند.', um: 'dar-o beband.', de: 'Mach die Tür zu.' },
    { id: 'l30-cheragh', fa: 'چراغ رو خاموش کن.', um: 'cherâgh-o khâmush kon.', de: 'Mach das Licht aus.', tipp: 'An: cherâgh-o roshan kon.' },
    { id: 'l30-tamum', fa: 'تموم شد!', um: 'tamum shod!', de: 'Fertig!' },
    { id: 'l30-khastenabashin', fa: 'خسته نباشین!', um: 'khaste nabâshin!', de: 'Danke für Ihre Arbeit!', woertlich: 'Mögen Sie nicht müde sein!', tipp: 'Sagt man zu jedem, der gerade arbeitet oder fertig ist. Kein direktes deutsches Gegenstück.' },
  ],
  grammatik: [
    {
      titel: 'Mehrzahl: -â',
      text:
        'Beim Sprechen hängt man -â an: ghâshogh, ghâshoghâ (Löffel), livân, livânâ (Glas, Gläser), bachche, bachchehâ (Kind, Kinder).',
    },
    {
      titel: 'Aufträge verstehen',
      text:
        'Aufträge beginnen meist mit be-, bi- oder bo-: beshur (wasch), biâr (bring), bezâr (stell hin), boro (geh). Verneint mit na-: nazâr (stell nicht hin).',
    },
  ],
  rollenspiel: {
    rolle: 'meine Oma, die mich als Gast eigentlich nicht arbeiten lassen will',
    szene: 'Ich bin bei meiner Oma und will vor dem Essen helfen.',
    aufgaben: ['Biete deine Hilfe an und bleib dabei, wenn sie ablehnt', 'Frag, wo etwas ist und wo es hinkommt', 'Sag am Ende khaste nabâshin'],
  },
}
