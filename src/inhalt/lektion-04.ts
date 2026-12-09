import type { Lektion } from './typen.ts'

export const lektion04: Lektion = {
  id: 'l04',
  nr: 4,
  titel: 'Höflichkeit und Taarof',
  kurz: 'Danke, bitte, Entschuldigung und die persische Kunst, höflich abzulehnen.',
  einleitung:
    'Taarof (ta’ârof) ist die persische Höflichkeit: Man bietet an, lehnt zuerst ab, und der Gastgeber besteht darauf. Sâm erlebt das beim Tee.',
  dialog: {
    szene: 'Die Tante bringt Tee und Gebäck.',
    zeilen: [
      { id: 'd04-1', sprecher: 'Tante', stimme: 'dilara', fa: 'بفرمایید، چایی!', um: 'befarmâyid, châyi!', de: 'Bitte schön, Tee!' },
      { id: 'd04-2', sprecher: 'Sâm', stimme: 'farid', fa: 'خیلی ممنون خاله جون. دستتون درد نکنه.', um: 'kheyli mamnun, khâle jun. dastetun dard nakone.', de: 'Vielen Dank, liebe Tante. Danke für die Mühe.' },
      { id: 'd04-3', sprecher: 'Tante', stimme: 'dilara', fa: 'خواهش می‌کنم عزیزم. شیرینی هم بخور!', um: 'khâhesh mikonam, azizam. shirini ham bokhor!', de: 'Gern geschehen, mein Schatz. Iss auch Gebäck!' },
      { id: 'd04-4', sprecher: 'Sâm', stimme: 'farid', fa: 'نه مرسی، سیر شدم.', um: 'na mersi, sir shodam.', de: 'Nein danke, ich bin satt.' },
      { id: 'd04-5', sprecher: 'Tante', stimme: 'dilara', fa: 'تعارف نکن! بخور!', um: 'ta’ârof nakon! bokhor!', de: 'Keine falsche Höflichkeit! Iss!' },
      { id: 'd04-6', sprecher: 'Sâm', stimme: 'farid', fa: 'چشم!', um: 'chashm!', de: 'Mach ich!' },
    ],
  },
  ausdruecke: [
    { id: 'l04-mamnun', fa: 'ممنون', um: 'mamnun', de: 'Danke', tipp: 'Etwas höflicher als mersi.' },
    { id: 'l04-kheylimamnun', fa: 'خیلی ممنون', um: 'kheyli mamnun', de: 'Vielen Dank', woertlich: 'sehr dankbar' },
    { id: 'l04-khahesh', fa: 'خواهش می‌کنم', um: 'khâhesh mikonam', de: 'Gern geschehen / Bitte sehr', woertlich: 'Ich bitte (dich)' },
    { id: 'l04-befarmayid', fa: 'بفرمایید', um: 'befarmâyid', de: 'Bitte schön (beim Anbieten)', tipp: 'Wenn man etwas anbietet, jemanden hereinbittet oder ihm den Vortritt lässt.' },
    { id: 'l04-bebakhshid', fa: 'ببخشید', um: 'bebakhshid', de: 'Entschuldigung' },
    { id: 'l04-dastet', fa: 'دستت درد نکنه', um: 'dastet dard nakone', de: 'Danke (für deine Mühe)', woertlich: 'Deine Hand soll nicht schmerzen', tipp: 'Wenn jemand für dich gekocht oder etwas gemacht hat.' },
    { id: 'l04-dastetun', fa: 'دستتون درد نکنه', um: 'dastetun dard nakone', de: 'Danke (für Ihre Mühe)', tipp: 'Die höfliche Form für Ältere.' },
    { id: 'l04-ghabel', fa: 'قابل نداره', um: 'ghâbel nadâre', de: 'Nicht der Rede wert', woertlich: 'Es ist (deiner) nicht würdig', tipp: 'Typische Taarof-Antwort, wenn man etwas schenkt oder anbietet.' },
    { id: 'l04-chashm', fa: 'چشم', um: 'chashm', de: 'Mach ich! / Gern!', woertlich: 'Auge', tipp: 'Die freundliche Antwort, wenn Ältere dich um etwas bitten.' },
    { id: 'l04-sir', fa: 'نه مرسی، سیر شدم.', um: 'na mersi, sir shodam.', de: 'Nein danke, ich bin satt.', tipp: 'Rechne damit, dass man dir trotzdem nachlegt.' },
  ],
  grammatik: [
    {
      titel: 'So läuft Taarof',
      text:
        'Bietet dir jemand etwas an, lehnst du oft erst einmal höflich ab. Der Gastgeber bietet nochmal an. ' +
        'Beim zweiten oder dritten Mal nimmst du an. In der Familie sagt man aber auch: ta’ârof nakon! (Keine falsche Höflichkeit!)',
    },
    {
      titel: 'jun heißt „lieb“',
      text: 'Hinter einem Namen oder einer Anrede macht jun alles herzlicher: khâle jun (liebe Tante), mâmân jun.',
    },
  ],
  rollenspiel: {
    rolle: 'meine Tante (khâle), die mir Tee, Obst und Gebäck anbietet',
    szene: 'Ich bin zu Besuch, meine Tante bietet mir ständig etwas an und ich übe Taarof.',
    aufgaben: ['Bedanke dich höflich für den Tee', 'Lehne einmal höflich ab (sir shodam)', 'Nimm beim zweiten Mal an', 'Bedanke dich für die Mühe (dastetun dard nakone)'],
  },
}
