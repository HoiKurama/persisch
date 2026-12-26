import type { Lektion } from './typen.ts'

export const lektion25: Lektion = {
  id: 'l25',
  nr: 25,
  titel: 'Sich entschuldigen',
  kurz: 'Etwas zugeben, um Verzeihung bitten und sich wieder vertragen.',
  einleitung:
    'Auch in netten Familien gibt es mal Ärger. Sâm hat eine Verabredung vergessen, und Minâ ist enttäuscht.',
  dialog: {
    szene: 'Sâm trifft Minâ am Tag nach der verpassten Verabredung.',
    zeilen: [
      { id: 'd25-1', sprecher: 'Minâ', stimme: 'dilara', fa: 'چرا دیروز نیومدی؟ خیلی منتظرت بودم.', um: 'cherâ diruz nayumadi? kheyli montazeret budam.', de: 'Warum bist du gestern nicht gekommen? Ich habe lange auf dich gewartet.' },
      { id: 'd25-2', sprecher: 'Sâm', stimme: 'farid', fa: 'ببخشید، کاملاً یادم رفت!', um: 'bebakhshid, kâmelan yâdam raft!', de: 'Entschuldigung, ich habe es total vergessen!' },
      { id: 'd25-3', sprecher: 'Minâ', stimme: 'dilara', fa: 'حداقل یه زنگ می‌زدی!', um: 'haddeaghal ye zang mizadi!', de: 'Du hättest wenigstens anrufen können!' },
      { id: 'd25-4', sprecher: 'Sâm', stimme: 'farid', fa: 'حق با توئه. تقصیر من بود.', um: 'hagh bâ to-e. taghsir-e man bud.', de: 'Du hast recht. Es war meine Schuld.' },
      { id: 'd25-5', sprecher: 'Minâ', stimme: 'dilara', fa: 'خیلی ناراحت شدم.', um: 'kheyli nârâhat shodam.', de: 'Ich war echt enttäuscht.' },
      { id: 'd25-6', sprecher: 'Sâm', stimme: 'farid', fa: 'می‌دونم. دیگه تکرار نمی‌شه. آشتی؟', um: 'midunam. dige tekrâr nemishe. âshti?', de: 'Ich weiß. Es kommt nicht wieder vor. Vertragen wir uns?' },
      { id: 'd25-7', sprecher: 'Minâ', stimme: 'dilara', fa: 'باشه، آشتی! ولی باید بستنی بخری.', um: 'bâshe, âshti! vali bâyad bastani bekhari.', de: 'Okay, wir vertragen uns! Aber du musst Eis kaufen.' },
    ],
  },
  ausdruecke: [
    { id: 'l25-mazerat', fa: 'معذرت می‌خوام.', um: 'ma’zerat mikhâm.', de: 'Es tut mir leid.', tipp: 'Ernster als bebakhshid. Passt, wenn du wirklich etwas falsch gemacht hast.' },
    { id: 'l25-taghsir', fa: 'تقصیر من بود.', um: 'taghsir-e man bud.', de: 'Es war meine Schuld.' },
    { id: 'l25-hagh', fa: 'حق با شماست.', um: 'hagh bâ shomâst.', de: 'Sie haben recht.', tipp: 'Zu Gleichaltrigen: hagh bâ to-e.' },
    { id: 'l25-yadamraft', fa: 'یادم رفت.', um: 'yâdam raft.', de: 'Ich habe es vergessen.', woertlich: 'Es ist mir aus dem Gedächtnis gegangen.' },
    { id: 'l25-manzuri', fa: 'منظوری نداشتم.', um: 'manzuri nadâshtam.', de: 'Ich habe es nicht böse gemeint.' },
    { id: 'l25-azdastam', fa: 'از دستم ناراحتی؟', um: 'az dastam nârâhati?', de: 'Bist du sauer auf mich?' },
    { id: 'l25-eyb', fa: 'عیب نداره.', um: 'eyb nadâre.', de: 'Macht nichts.', tipp: 'Damit nimmst du eine Entschuldigung an.' },
    { id: 'l25-tekrar', fa: 'دیگه تکرار نمی‌شه.', um: 'dige tekrâr nemishe.', de: 'Das kommt nicht wieder vor.' },
    { id: 'l25-montazer', fa: 'منتظرت بودم.', um: 'montazeret budam.', de: 'Ich habe auf dich gewartet.' },
    { id: 'l25-ashti', fa: 'آشتی؟', um: 'âshti?', de: 'Vertragen wir uns?' },
  ],
  grammatik: [
    {
      titel: 'Nicht mehr: dige',
      text:
        'dige + Verneinung heißt „nicht mehr“: dige nemikhâm (ich will nicht mehr), dige nemiâd (er kommt nicht mehr). Ohne Verneinung heißt dige „noch, weiter“: ye kam dige (noch ein bisschen).',
    },
    {
      titel: 'Du hättest …',
      text:
        'Ein Vorwurf geht mit mi- + Vergangenheit: zang mizadi! (Du hättest anrufen können!), migofti! (Du hättest es sagen können!).',
    },
  ],
  rollenspiel: {
    rolle: 'meine Cousine Minâ, die auf mich gewartet hat und enttäuscht ist',
    szene: 'Ich habe unsere Verabredung vergessen und will mich entschuldigen.',
    aufgaben: ['Entschuldige dich und gib deinen Fehler zu', 'Erklär kurz, was passiert ist', 'Frag, ob ihr euch vertragt (âshti?)'],
  },
}
