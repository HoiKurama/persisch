import type { Lektion } from './typen.ts'

export const lektion13: Lektion = {
  id: 'l13',
  nr: 13,
  titel: 'Was hast du gemacht?',
  kurz: 'Von gestern, vom Wochenende und von letzter Woche erzählen.',
  einleitung:
    'Sobald du von gestern erzählen kannst, werden Gespräche richtig interessant. Die Tante will wissen, was Sâm am Wochenende gemacht hat.',
  dialog: {
    szene: 'Sâm telefoniert am Sonntagabend mit seiner Tante.',
    zeilen: [
      { id: 'd13-1', sprecher: 'Tante', stimme: 'dilara', fa: 'دیروز چی کار کردی؟', um: 'diruz chi kâr kardi?', de: 'Was hast du gestern gemacht?' },
      { id: 'd13-2', sprecher: 'Sâm', stimme: 'farid', fa: 'با دوستام رفتم بیرون.', um: 'bâ dustâm raftam birun.', de: 'Ich bin mit meinen Freunden rausgegangen.' },
      { id: 'd13-3', sprecher: 'Tante', stimme: 'dilara', fa: 'خوش گذشت؟ کجا رفتین؟', um: 'khosh gozasht? kojâ raftin?', de: 'War es schön? Wo seid ihr hingegangen?' },
      { id: 'd13-4', sprecher: 'Sâm', stimme: 'farid', fa: 'رفتیم سینما. بعد هم پیتزا خوردیم.', um: 'raftim sinemâ. ba’d ham pitzâ khordim.', de: 'Wir sind ins Kino gegangen. Danach haben wir Pizza gegessen.' },
      { id: 'd13-5', sprecher: 'Tante', stimme: 'dilara', fa: 'فیلمش خوب بود؟', um: 'filmesh khub bud?', de: 'War der Film gut?' },
      { id: 'd13-6', sprecher: 'Sâm', stimme: 'farid', fa: 'آره، عالی بود! شما چی کار کردین؟', um: 'âre, âli bud! shomâ chi kâr kardin?', de: 'Ja, er war super! Was haben Sie gemacht?' },
      { id: 'd13-7', sprecher: 'Tante', stimme: 'dilara', fa: 'من خونه بودم. مهمون داشتیم.', um: 'man khune budam. mehmun dâshtim.', de: 'Ich war zu Hause. Wir hatten Besuch.' },
    ],
  },
  ausdruecke: [
    { id: 'l13-chikarkardi', fa: 'دیروز چی کار کردی؟', um: 'diruz chi kâr kardi?', de: 'Was hast du gestern gemacht?', tipp: 'Zu Älteren: diruz chi kâr kardin?' },
    { id: 'l13-raftam', fa: 'رفتم بیرون.', um: 'raftam birun.', de: 'Ich bin rausgegangen.' },
    { id: 'l13-didam', fa: 'دوستم رو دیدم.', um: 'dustam-o didam.', de: 'Ich habe meinen Freund getroffen.', woertlich: 'Meinen Freund habe ich gesehen.', tipp: 'dust heißt Freund oder Freundin. Persisch unterscheidet das nicht.' },
    { id: 'l13-khordim', fa: 'با هم غذا خوردیم.', um: 'bâ ham ghazâ khordim.', de: 'Wir haben zusammen gegessen.' },
    { id: 'l13-budam', fa: 'خونه بودم.', um: 'khune budam.', de: 'Ich war zu Hause.' },
    { id: 'l13-alibud', fa: 'عالی بود!', um: 'âli bud!', de: 'Es war super!' },
    { id: 'l13-kharidam', fa: 'یه کتاب خریدم.', um: 'ye ketâb kharidam.', de: 'Ich habe ein Buch gekauft.' },
    { id: 'l13-nayumad', fa: 'نیومد.', um: 'nayumad.', de: 'Er ist nicht gekommen. / Sie ist nicht gekommen.', tipp: 'Für er und sie gibt es im Persischen nur ein Wort: un.' },
    { id: 'l13-tazeumadam', fa: 'تازه اومدم.', um: 'tâze umadam.', de: 'Ich bin gerade erst gekommen.' },
    { id: 'l13-haftepish', fa: 'هفته‌ی پیش', um: 'hafte-ye pish', de: 'letzte Woche', tipp: 'Genauso: mâh-e pish (letzten Monat). Letztes Jahr heißt pârsâl.' },
  ],
  grammatik: [
    {
      titel: 'So geht die Vergangenheit',
      text:
        'Du brauchst einen Stamm und die bekannten Endungen: raft-am (ich ging), raft-i (du gingst), raft (er oder sie ging, ohne Endung), raft-im (wir), raft-in (ihr oder Sie), raft-an (sie). Im Verb-Trainer kannst du das üben.',
    },
    {
      titel: 'War und hatte',
      text:
        'budam = ich war, dâshtam = ich hatte. Verneint wird mit na-: naraftam (ich ging nicht), nabudam (ich war nicht), nadâshtam (ich hatte nicht).',
    },
  ],
  rollenspiel: {
    rolle: 'meine Tante (khâle), die mich am Sonntagabend anruft',
    szene: 'Wir erzählen uns gegenseitig, was wir am Wochenende gemacht haben.',
    aufgaben: ['Erzähl zwei Dinge, die du gemacht hast (raftam, didam, khordam)', 'Sag, wie es war (âli bud, khosh gozasht)', 'Frag, was deine Tante gemacht hat'],
  },
}
