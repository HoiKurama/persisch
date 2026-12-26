import type { Lektion } from './typen.ts'

export const lektion11: Lektion = {
  id: 'l11',
  nr: 11,
  titel: 'Telefonieren',
  kurz: 'Ein Anruf bei Verwandten, auch wenn die Verbindung schlecht ist.',
  einleitung:
    'Am Telefon fehlen Gesicht und Hände, deshalb ist Verstehen schwerer. Ein paar feste Sätze retten dich. Sâm ruft aus Deutschland seine Oma im Iran an.',
  dialog: {
    szene: 'Sâm ist wieder zu Hause. Es klingelt bei seiner Oma.',
    zeilen: [
      { id: 'd11-1', sprecher: 'Oma', stimme: 'dilara', fa: 'الو؟ بفرمایید!', um: 'alo? befarmâyid!', de: 'Hallo? Ja, bitte!' },
      { id: 'd11-2', sprecher: 'Sâm', stimme: 'farid', fa: 'الو، سلام مامان‌بزرگ! منم، سام. صدام میاد؟', um: 'alo, salâm mâmân-bozorg! manam, Sâm. sedâm miâd?', de: 'Hallo, Oma! Ich bin’s, Sâm. Hörst du mich?' },
      { id: 'd11-3', sprecher: 'Oma', stimme: 'dilara', fa: 'سلام عزیز دلم! قربونت برم! صدات قطع می‌شه.', um: 'salâm aziz-e delam! ghorbunet beram! sedât ghat’ mishe.', de: 'Hallo, mein Herz! Ich hab dich so lieb! Deine Stimme ist immer wieder weg.' },
      { id: 'd11-4', sprecher: 'Sâm', stimme: 'farid', fa: 'اینترنت ضعیفه. الان بهتر شد؟', um: 'internet za’if-e. alân behtar shod?', de: 'Das Internet ist schwach. Ist es jetzt besser?' },
      { id: 'd11-5', sprecher: 'Oma', stimme: 'dilara', fa: 'آره، حالا خوب می‌شنوم. کی میای ایران؟', um: 'âre, hâlâ khub mishnavam. key miâi irân?', de: 'Ja, jetzt höre ich gut. Wann kommst du in den Iran?' },
      { id: 'd11-6', sprecher: 'Sâm', stimme: 'farid', fa: 'ایشالا تابستون. بعداً دوباره زنگ می‌زنم.', um: 'ishâllâ tâbestun. ba’dan dobâre zang mizanam.', de: 'Hoffentlich im Sommer. Ich rufe später nochmal an.' },
      { id: 'd11-7', sprecher: 'Oma', stimme: 'dilara', fa: 'باشه عزیزم. مواظب خودت باش!', um: 'bâshe azizam. movâzeb-e khodet bâsh!', de: 'Okay, mein Schatz. Pass auf dich auf!' },
    ],
  },
  ausdruecke: [
    { id: 'l11-alo', fa: 'الو؟', um: 'alo?', de: 'Hallo? (am Telefon)', tipp: 'Nur am Telefon. Sonst sagst du salâm.' },
    { id: 'l11-manam', fa: 'منم، سام.', um: 'manam, Sâm.', de: 'Ich bin’s, Sâm.', tipp: 'Setz deinen eigenen Namen ein. manam heißt je nach Satz „ich bin’s“ oder „ich auch“.' },
    { id: 'l11-minahast', fa: 'مینا هست؟', um: 'Minâ hast?', de: 'Ist Minâ da?' },
    { id: 'l11-sedam', fa: 'صدام میاد؟', um: 'sedâm miâd?', de: 'Hörst du mich?', woertlich: 'Kommt meine Stimme (an)?' },
    { id: 'l11-nemishnavam', fa: 'خوب نمی‌شنوم.', um: 'khub nemishnavam.', de: 'Ich höre nicht gut.' },
    { id: 'l11-ghat', fa: 'صداتون قطع می‌شه.', um: 'sedâtun ghat’ mishe.', de: 'Ihre Stimme ist immer wieder weg.', woertlich: 'Ihre Stimme wird abgeschnitten.', tipp: 'Zu Gleichaltrigen: sedât ghat’ mishe.' },
    { id: 'l11-gushi', fa: 'یه لحظه گوشی.', um: 'ye lahze gushi.', de: 'Einen Moment, bleib dran.', woertlich: 'Einen Moment, Hörer.' },
    { id: 'l11-zang', fa: 'بعداً زنگ می‌زنم.', um: 'ba’dan zang mizanam.', de: 'Ich rufe später an.' },
    { id: 'l11-ghorbunet', fa: 'قربونت برم!', um: 'ghorbunet beram!', de: 'Ich hab dich so lieb!', woertlich: 'Ich möchte mich für dich opfern.', tipp: 'Klingt wörtlich dramatisch, ist aber ganz normal. Ältere Verwandte sagen es oft zu Jüngeren.' },
    { id: 'l11-movazeb', fa: 'مواظب خودت باش!', um: 'movâzeb-e khodet bâsh!', de: 'Pass auf dich auf!', tipp: 'Zu Älteren: movâzeb-e khodetun bâshin!' },
  ],
  grammatik: [
    {
      titel: 'Mein, dein, sein, Ihr',
      text:
        'Nach einem Vokal werden die Endungen kürzer: sedâ (Stimme), sedâm (meine Stimme), sedât (deine), sedâsh (seine oder ihre), sedâtun (Ihre oder eure). ' +
        'Nach einem Mitlaut: esmam, esmet, esmesh, esmetun.',
    },
    {
      titel: 'Anrufen: zang zadan',
      text:
        'zang mizanam heißt „ich rufe an“, wörtlich „ich schlage die Klingel“. mizanam kennst du von piâno mizanam. ' +
        'zang mizani? = Rufst du an? zang bezan! = Ruf an!',
    },
  ],
  rollenspiel: {
    rolle: 'meine Oma (mâmân-bozorg) im Iran, die sich sehr über meinen Anruf freut',
    szene: 'Ich rufe aus Deutschland an. Die Verbindung ist am Anfang schlecht.',
    aufgaben: ['Melde dich und sag, wer du bist (manam …)', 'Frag, ob sie dich hört (sedâm miâd?)', 'Frag, wie es ihr und der Familie geht', 'Sag, dass du wieder anrufst, und verabschiede dich'],
  },
}
