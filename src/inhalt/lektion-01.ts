import type { Lektion } from './typen.ts'

export const lektion01: Lektion = {
  id: 'l01',
  nr: 1,
  titel: 'Begrüßen und verabschieden',
  kurz: 'Hallo sagen, fragen, wie es geht, und Tschüss sagen.',
  einleitung:
    'Sâm kommt aus Deutschland und besucht seine Tante (khâle). Hör zuerst nur zu. Du musst noch nicht alles verstehen.',
  dialog: {
    szene: 'Sâm klingelt bei seiner Tante.',
    zeilen: [
      { id: 'd01-1', sprecher: 'Tante', stimme: 'dilara', fa: 'سلام عزیزم! خوبی؟', um: 'salâm azizam! khubi?', de: 'Hallo, mein Schatz! Geht’s dir gut?' },
      { id: 'd01-2', sprecher: 'Sâm', stimme: 'farid', fa: 'سلام خاله! خوبم، مرسی. شما چطورین؟', um: 'salâm khâle! khubam, mersi. shomâ chetorin?', de: 'Hallo, Tante! Mir geht’s gut, danke. Wie geht es Ihnen?' },
      { id: 'd01-3', sprecher: 'Tante', stimme: 'dilara', fa: 'مرسی، بد نیستم. بیا تو!', um: 'mersi, bad nistam. biâ tu!', de: 'Danke, nicht schlecht. Komm rein!' },
      { id: 'd01-4', sprecher: 'Sâm', stimme: 'farid', fa: 'خداحافظ خاله! شب بخیر.', um: 'khodâhâfez khâle! shab bekheyr.', de: '(Am Abend) Tschüss, Tante! Gute Nacht.' },
      { id: 'd01-5', sprecher: 'Tante', stimme: 'dilara', fa: 'خداحافظ عزیزم. شب بخیر.', um: 'khodâhâfez azizam. shab bekheyr.', de: 'Tschüss, mein Schatz. Gute Nacht.' },
    ],
  },
  ausdruecke: [
    { id: 'l01-salam', fa: 'سلام', um: 'salâm', de: 'Hallo', tipp: 'Passt immer, zu jeder Tageszeit und zu allen Menschen.' },
    { id: 'l01-khubi', fa: 'خوبی؟', um: 'khubi?', de: 'Geht’s dir gut?', woertlich: 'Bist du gut?', tipp: 'Für Freunde, Geschwister und Jüngere.' },
    { id: 'l01-khubin', fa: 'خوبین؟', um: 'khubin?', de: 'Geht es Ihnen gut?', woertlich: 'Sind Sie gut?', tipp: 'Höflich, für Ältere wie Tanten, Onkel und Großeltern.' },
    { id: 'l01-chetori', fa: 'چطوری؟', um: 'chetori?', de: 'Wie geht’s dir?', tipp: 'Locker, unter Gleichaltrigen.' },
    { id: 'l01-khubam', fa: 'خوبم، مرسی.', um: 'khubam, mersi.', de: 'Mir geht’s gut, danke.', woertlich: 'Ich bin gut, danke.' },
    { id: 'l01-badnistam', fa: 'بد نیستم.', um: 'bad nistam.', de: 'Nicht schlecht.', woertlich: 'Ich bin nicht schlecht.' },
    { id: 'l01-shomachetorin', fa: 'شما چطورین؟', um: 'shomâ chetorin?', de: 'Und wie geht es Ihnen?', tipp: 'Die höfliche Rückfrage an Ältere.' },
    { id: 'l01-sobh', fa: 'صبح بخیر', um: 'sobh bekheyr', de: 'Guten Morgen' },
    { id: 'l01-shab', fa: 'شب بخیر', um: 'shab bekheyr', de: 'Gute Nacht' },
    { id: 'l01-khodahafez', fa: 'خداحافظ', um: 'khodâhâfez', de: 'Tschüss / Auf Wiedersehen', woertlich: 'Gott schütze (dich)' },
  ],
  grammatik: [
    {
      titel: 'Du oder Sie?',
      text:
        'Wie im Deutschen gibt es „du“ (to) und „Sie“ (shomâ). Ältere Verwandte sprichst du meistens mit shomâ an. ' +
        'Man hört es an der Endung: khub-i? (bist du gut?) und khub-in? (sind Sie gut?).',
    },
    {
      titel: '-am heißt „ich bin“',
      text: 'khub-am = ich bin gut. bad nist-am = ich bin nicht schlecht. Die Endung -am wirst du ständig hören.',
    },
  ],
  rollenspiel: {
    rolle: 'meine Tante (khâle), die mich zu Hause empfängt',
    szene: 'Ich komme bei meiner Tante an, wir begrüßen uns, und am Abend verabschiede ich mich.',
    aufgaben: ['Begrüße deine Tante', 'Antworte, wie es dir geht', 'Frag höflich zurück (shomâ)', 'Verabschiede dich mit „Gute Nacht“'],
  },
}
