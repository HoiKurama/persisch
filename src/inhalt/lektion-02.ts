import type { Lektion } from './typen.ts'

export const lektion02: Lektion = {
  id: 'l02',
  nr: 2,
  titel: 'Sich vorstellen',
  kurz: 'Namen, Alter, wo du lebst, und was du sagst, wenn du nichts verstehst.',
  einleitung:
    'Auf einer Familienfeier lernt Sâm seine Cousine Minâ kennen. Später setzt du deinen eigenen Namen ein.',
  dialog: {
    szene: 'Eine Familienfeier. Minâ spricht Sâm an.',
    zeilen: [
      { id: 'd02-1', sprecher: 'Minâ', stimme: 'dilara', fa: 'سلام! من مینام. اسمت چیه؟', um: 'salâm! man Minâm. esmet chiye?', de: 'Hallo! Ich bin Minâ. Wie heißt du?' },
      { id: 'd02-2', sprecher: 'Sâm', stimme: 'farid', fa: 'سلام مینا! اسمم سامه. خوشبختم.', um: 'salâm Minâ! esmam Sâm-e. khoshbakhtam.', de: 'Hallo, Minâ! Ich heiße Sâm. Freut mich.' },
      { id: 'd02-3', sprecher: 'Minâ', stimme: 'dilara', fa: 'منم خوشبختم. چند سالته؟', um: 'manam khoshbakhtam. chand sâlete?', de: 'Freut mich auch. Wie alt bist du?' },
      { id: 'd02-4', sprecher: 'Sâm', stimme: 'farid', fa: 'هفده سالمه. من تو آلمان زندگی می‌کنم.', um: 'hivdah sâlame. man tu âlmân zendegi mikonam.', de: 'Ich bin 17. Ich lebe in Deutschland.' },
      { id: 'd02-5', sprecher: 'Minâ', stimme: 'dilara', fa: 'وای، فارسی بلدی؟', um: 'vây, fârsi baladi?', de: 'Wow, kannst du Persisch?' },
      { id: 'd02-6', sprecher: 'Sâm', stimme: 'farid', fa: 'یه کم. لطفاً یواش‌تر!', um: 'ye kam. lotfan yavâshtar!', de: 'Ein bisschen. Bitte langsamer!' },
      { id: 'd02-7', sprecher: 'Minâ', stimme: 'dilara', fa: 'باشه!', um: 'bâshe!', de: 'Okay!' },
    ],
  },
  ausdruecke: [
    { id: 'l02-esmet', fa: 'اسمت چیه؟', um: 'esmet chiye?', de: 'Wie heißt du?', woertlich: 'Dein Name, was ist er?' },
    { id: 'l02-esmam', fa: 'اسمم سامه.', um: 'esmam Sâm-e.', de: 'Ich heiße Sâm.', woertlich: 'Mein Name ist Sâm.', tipp: 'Setz deinen eigenen Namen ein: esmam … -e.' },
    { id: 'l02-khoshbakhtam', fa: 'خوشبختم.', um: 'khoshbakhtam.', de: 'Freut mich.', woertlich: 'Ich bin glücklich.' },
    { id: 'l02-chandsal', fa: 'چند سالته؟', um: 'chand sâlete?', de: 'Wie alt bist du?', woertlich: 'Wie viele Jahre hast du?' },
    { id: 'l02-hivdah', fa: 'هفده سالمه.', um: 'hivdah sâlame.', de: 'Ich bin 17.', woertlich: 'Siebzehn Jahre habe ich.', tipp: 'Geschrieben heißt 17 „hefdah“, gesprochen sagt man meist „hivdah“.' },
    { id: 'l02-almanzendegi', fa: 'من تو آلمان زندگی می‌کنم.', um: 'man tu âlmân zendegi mikonam.', de: 'Ich lebe in Deutschland.' },
    { id: 'l02-daneshamuz', fa: 'من دانش‌آموزم.', um: 'man dânesh-âmuzam.', de: 'Ich bin Schüler.' },
    { id: 'l02-yekam', fa: 'یه کم فارسی بلدم.', um: 'ye kam fârsi baladam.', de: 'Ich kann ein bisschen Persisch.' },
    { id: 'l02-motevajeh', fa: 'ببخشید، متوجه نشدم.', um: 'bebakhshid, motevajjeh nashodam.', de: 'Entschuldigung, das habe ich nicht verstanden.', tipp: 'Einer der wichtigsten Sätze am Anfang.' },
    { id: 'l02-yavashtar', fa: 'لطفاً یواش‌تر.', um: 'lotfan yavâshtar.', de: 'Bitte langsamer.' },
  ],
  grammatik: [
    {
      titel: '-am heißt auch „mein“',
      text:
        'esm = Name, esm-am = mein Name. esm-et = dein Name. Dieselbe Endung kennst du schon von khub-am (ich bin gut). ' +
        'Welche Bedeutung gemeint ist, merkst du am Zusammenhang.',
    },
    {
      titel: '-e heißt „ist“',
      text: 'esmam Sâm-e = mein Name ist Sâm. chi-ye? = was ist? Das -e wird einfach hinten angehängt.',
    },
  ],
  rollenspiel: {
    rolle: 'meine Cousine, die mich auf einer Familienfeier kennenlernt',
    szene: 'Wir treffen uns zum ersten Mal und stellen uns gegenseitig vor.',
    aufgaben: ['Sag, wie du heißt', 'Sag, wie alt du bist und wo du lebst', 'Sag, dass du ein bisschen Persisch kannst', 'Bitte einmal darum, langsamer zu sprechen'],
  },
}
