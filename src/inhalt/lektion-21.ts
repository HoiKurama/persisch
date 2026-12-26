import type { Lektion } from './typen.ts'

export const lektion21: Lektion = {
  id: 'l21',
  nr: 21,
  titel: 'Wetter und Reisen',
  kurz: 'Über das Wetter reden und einen Besuch planen.',
  einleitung:
    'Das Wetter ist das sicherste Thema für jedes Telefonat. Sâm hat außerdem gute Nachrichten für seine Oma.',
  dialog: {
    szene: 'Es ist Winter. Sâm ruft seine Oma an.',
    zeilen: [
      { id: 'd21-1', sprecher: 'Oma', stimme: 'dilara', fa: 'اونجا هوا چطوره؟', um: 'unjâ havâ chetor-e?', de: 'Wie ist das Wetter dort?' },
      { id: 'd21-2', sprecher: 'Sâm', stimme: 'farid', fa: 'سرده، برف میاد. اونجا چی؟', um: 'sard-e, barf miâd. unjâ chi?', de: 'Es ist kalt, es schneit. Und dort?' },
      { id: 'd21-3', sprecher: 'Oma', stimme: 'dilara', fa: 'اینجا آفتابیه. تابستون میای پیش ما؟', um: 'injâ âftâbiye. tâbestun miâi pish-e mâ?', de: 'Hier ist es sonnig. Kommst du im Sommer zu uns?' },
      { id: 'd21-4', sprecher: 'Sâm', stimme: 'farid', fa: 'آره، بلیت گرفتم! دو هفته می‌مونم.', um: 'âre, belit gereftam! do hafte mimunam.', de: 'Ja, ich habe ein Ticket gekauft! Ich bleibe zwei Wochen.' },
      { id: 'd21-5', sprecher: 'Oma', stimme: 'dilara', fa: 'به به! می‌برمت شمال، کنار دریا.', um: 'bah bah! mibaramet shomâl, kenâr-e daryâ.', de: 'Wie schön! Ich nehme dich mit in den Norden, ans Meer.' },
      { id: 'd21-6', sprecher: 'Sâm', stimme: 'farid', fa: 'عالیه! دلم می‌خواد اصفهان رو هم ببینم.', um: 'âliye! delam mikhâd esfahân-o ham bebinam.', de: 'Super! Ich möchte auch gern Isfahan sehen.' },
    ],
  },
  ausdruecke: [
    { id: 'l21-hava', fa: 'هوا چطوره؟', um: 'havâ chetor-e?', de: 'Wie ist das Wetter?' },
    { id: 'l21-garme', fa: 'خیلی گرمه.', um: 'kheyli garm-e.', de: 'Es ist sehr heiß.' },
    { id: 'l21-sarde', fa: 'بیرون سرده.', um: 'birun sard-e.', de: 'Draußen ist es kalt.' },
    { id: 'l21-barun', fa: 'بارون میاد.', um: 'bârun miâd.', de: 'Es regnet.', woertlich: 'Regen kommt.', tipp: 'Genauso: barf miâd (es schneit).' },
    { id: 'l21-aftabi', fa: 'امروز آفتابیه.', um: 'emruz âftâbiye.', de: 'Heute ist es sonnig.' },
    { id: 'l21-belit', fa: 'بلیت گرفتم.', um: 'belit gereftam.', de: 'Ich habe ein Ticket gekauft.', woertlich: 'Ich habe ein Ticket genommen.' },
    { id: 'l21-mimunam', fa: 'دو هفته می‌مونم.', um: 'do hafte mimunam.', de: 'Ich bleibe zwei Wochen.' },
    { id: 'l21-miresam', fa: 'ساعت سه می‌رسم.', um: 'sâ’at se miresam.', de: 'Ich komme um drei an.' },
    { id: 'l21-residam', fa: 'رسیدم!', um: 'residam!', de: 'Ich bin angekommen!', tipp: 'Diese Nachricht erwartet die Familie nach jeder Fahrt.' },
    { id: 'l21-safar', fa: 'سفر خوبی داشته باشی!', um: 'safar-e khubi dâshte bâshi!', de: 'Gute Reise!' },
  ],
  grammatik: [
    {
      titel: 'Pläne ohne eigene Zukunft',
      text:
        'Für Pläne reicht die Gegenwart mit einer Zeitangabe: tâbestun miâm (Ich komme im Sommer), fardâ miram (Ich fahre morgen). Eine besondere Zukunftsform brauchst du im Gespräch kaum.',
    },
    {
      titel: 'dich, ihn, euch ans Verb gehängt',
      text:
        'mibaram-et (ich nehme dich mit), mibinam-et (ich sehe dich), didam-esh (ich habe ihn oder sie gesehen), mibinam-etun (ich sehe euch oder Sie).',
    },
  ],
  rollenspiel: {
    rolle: 'meine Oma (mâmân-bozorg), die sich auf meinen Besuch freut',
    szene: 'Wir telefonieren und planen meine Reise im Sommer.',
    aufgaben: ['Sag, wie das Wetter bei dir ist', 'Sag, wann du kommst und wie lange du bleibst', 'Sag, was du sehen möchtest (delam mikhâd … bebinam)'],
  },
}
