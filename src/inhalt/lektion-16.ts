import type { Lektion } from './typen.ts'

export const lektion16: Lektion = {
  id: 'l16',
  nr: 16,
  titel: 'Meinung und Reaktion',
  kurz: 'Sagen, was du denkst, und zeigen, dass du zuhörst.',
  einleitung:
    'Wer nur antwortet, wirkt schnell wie im Verhör. Mit kurzen Reaktionen bist du richtig im Gespräch. Minâ und Sâm haben denselben Film gesehen.',
  dialog: {
    szene: 'Sâm und Minâ kommen aus dem Kino.',
    zeilen: [
      { id: 'd16-1', sprecher: 'Minâ', stimme: 'dilara', fa: 'به نظرت فیلمش چطور بود؟', um: 'be nazaret filmesh chetor bud?', de: 'Wie fandest du den Film?' },
      { id: 'd16-2', sprecher: 'Sâm', stimme: 'farid', fa: 'به نظرم یه کم طولانی بود. تو چی فکر می‌کنی؟', um: 'be nazaram ye kam tulâni bud. to chi fekr mikoni?', de: 'Ich fand ihn ein bisschen lang. Was denkst du?' },
      { id: 'd16-3', sprecher: 'Minâ', stimme: 'dilara', fa: 'راست می‌گی، ولی آخرش خیلی قشنگ بود.', um: 'râst migi, vali âkharesh kheyli ghashang bud.', de: 'Du hast recht, aber das Ende war sehr schön.' },
      { id: 'd16-4', sprecher: 'Sâm', stimme: 'farid', fa: 'آره، موافقم. راستی، مامان‌بزرگ هم این فیلم رو دیده!', um: 'âre, movâfegham. râsti, mâmân-bozorg ham in film-o dide!', de: 'Ja, stimmt. Übrigens, Oma hat den Film auch gesehen!' },
      { id: 'd16-5', sprecher: 'Minâ', stimme: 'dilara', fa: 'جدی؟ شوخی می‌کنی!', um: 'jeddi? shukhi mikoni!', de: 'Echt? Du machst Witze!' },
      { id: 'd16-6', sprecher: 'Sâm', stimme: 'farid', fa: 'نه به خدا! خودش گفت.', um: 'na be khodâ! khodesh goft.', de: 'Nein, wirklich! Sie hat es selbst gesagt.' },
    ],
  },
  ausdruecke: [
    { id: 'l16-benazaram', fa: 'به نظرم خوبه.', um: 'be nazaram khub-e.', de: 'Ich finde es gut.', woertlich: 'Meiner Ansicht nach ist es gut.' },
    { id: 'l16-benazaret', fa: 'به نظرت چطوره؟', um: 'be nazaret chetor-e?', de: 'Wie findest du es?' },
    { id: 'l16-fekrmikonam', fa: 'فکر می‌کنم آره.', um: 'fekr mikonam âre.', de: 'Ich glaube ja.' },
    { id: 'l16-rastmigi', fa: 'راست می‌گی.', um: 'râst migi.', de: 'Du hast recht.', woertlich: 'Du sagst Wahres.', tipp: 'Zu Älteren: râst migin.' },
    { id: 'l16-movafegham', fa: 'موافقم.', um: 'movâfegham.', de: 'Ich bin einverstanden.' },
    { id: 'l16-jeddi', fa: 'جدی؟', um: 'jeddi?', de: 'Echt? / Im Ernst?' },
    { id: 'l16-shukhi', fa: 'شوخی کردم!', um: 'shukhi kardam!', de: 'War nur Spaß!' },
    { id: 'l16-nemidunam', fa: 'نمی‌دونم.', um: 'nemidunam.', de: 'Ich weiß es nicht.' },
    { id: 'l16-farghi', fa: 'فرقی نداره.', um: 'farghi nadâre.', de: 'Das ist egal.', woertlich: 'Es hat keinen Unterschied.' },
    { id: 'l16-chejaleb', fa: 'چه جالب!', um: 'che jâleb!', de: 'Wie interessant!', tipp: 'Mit che baust du viele Ausrufe: che khub! (Wie gut!), che bad! (Wie schade!).' },
  ],
  grammatik: [
    {
      titel: 'Meinung sagen',
      text:
        'be nazar-am (meiner Meinung nach), be nazar-et (deiner), be nazar-etun (Ihrer). Danach kommt ein ganz normaler Satz: be nazaram sakht-e (Ich finde es schwer).',
    },
    {
      titel: 'Vergleichen mit -tar',
      text:
        'behtar (besser), bozorgtar (größer), ghashangtar (schöner). „Als“ heißt az: in az un behtar-e (Das ist besser als das andere).',
    },
  ],
  rollenspiel: {
    rolle: 'meine Cousine Minâ, die zu allem eine Meinung hat',
    szene: 'Wir reden über Filme, Musik und Essen und sind nicht immer einer Meinung.',
    aufgaben: ['Sag zweimal deine Meinung (be nazaram)', 'Frag nach Minâs Meinung (be nazaret)', 'Reagiere mit jeddi?, râst migi oder che jâleb!'],
  },
}
