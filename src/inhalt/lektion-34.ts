import type { Lektion } from './typen.ts'

export const lektion34: Lektion = {
  id: 'l34',
  nr: 34,
  titel: 'Trost und Beileid',
  kurz: 'In traurigen Momenten das Richtige sagen.',
  einleitung:
    'Es gibt Momente, in denen man auf keinen Fall nach Worten suchen will. Ein paar feste Sätze helfen dir und den anderen.',
  dialog: {
    szene: 'Oma hat eine alte Freundin verloren. Sâm setzt sich zu ihr.',
    zeilen: [
      { id: 'd34-1', sprecher: 'Sâm', stimme: 'farid', fa: 'مامان‌بزرگ، شنیدم دوستتون فوت کرده. خیلی متأسفم.', um: 'mâmân-bozorg, shenidam dustetun fot karde. kheyli mota’assefam.', de: 'Oma, ich habe gehört, dass Ihre Freundin gestorben ist. Es tut mir sehr leid.' },
      { id: 'd34-2', sprecher: 'Oma', stimme: 'dilara', fa: 'مرسی عزیزم. پنجاه سال دوست بودیم.', um: 'mersi azizam. panjâ sâl dust budim.', de: 'Danke, mein Lieber. Wir waren fünfzig Jahre befreundet.' },
      { id: 'd34-3', sprecher: 'Sâm', stimme: 'farid', fa: 'تسلیت می‌گم.', um: 'tasliyat migam.', de: 'Mein Beileid.' },
      { id: 'd34-4', sprecher: 'Oma', stimme: 'dilara', fa: 'خیلی مهربون بود. دلم براش تنگ می‌شه.', um: 'kheyli mehrabun bud. delam barâsh tang mishe.', de: 'Sie war sehr lieb. Ich werde sie vermissen.' },
      { id: 'd34-5', sprecher: 'Sâm', stimme: 'farid', fa: 'می‌خواین ازش تعریف کنین؟', um: 'mikhâin azash ta’rif konin?', de: 'Möchten Sie von ihr erzählen?' },
      { id: 'd34-6', sprecher: 'Oma', stimme: 'dilara', fa: 'آره، بشین پیشم. با هم می‌رفتیم مدرسه.', um: 'âre, beshin pisham. bâ ham miraftim madrese.', de: 'Ja, setz dich zu mir. Wir sind zusammen zur Schule gegangen.' },
      { id: 'd34-7', sprecher: 'Sâm', stimme: 'farid', fa: 'خدا رحمتش کنه.', um: 'khodâ rahmatesh kone.', de: 'Gott hab sie selig.' },
    ],
  },
  ausdruecke: [
    { id: 'l34-tasliyat', fa: 'تسلیت می‌گم.', um: 'tasliyat migam.', de: 'Mein Beileid.', tipp: 'Der wichtigste Satz bei einem Todesfall. Er reicht auch allein.' },
    { id: 'l34-motaasefam', fa: 'خیلی متأسفم.', um: 'kheyli mota’assefam.', de: 'Es tut mir sehr leid.', tipp: 'Für Mitgefühl. Hast du selbst einen Fehler gemacht, sag ma’zerat mikhâm.' },
    { id: 'l34-rahmat', fa: 'خدا رحمتش کنه.', um: 'khodâ rahmatesh kone.', de: 'Gott hab ihn selig. / Gott hab sie selig.', tipp: 'Sagt man auch, wenn man nur den Namen eines Verstorbenen erwähnt.' },
    { id: 'l34-ghameakhar', fa: 'غم آخرتون باشه.', um: 'gham-e âkharetun bâshe.', de: 'Ich wünsche Ihnen, dass Sie keinen Kummer mehr erleben.', woertlich: 'Möge es Ihr letzter Kummer sein.' },
    { id: 'l34-fot', fa: 'فوت کرده.', um: 'fot karde.', de: 'Er ist gestorben. / Sie ist gestorben.' },
    { id: 'l34-barash', fa: 'دلم براش تنگ شده.', um: 'delam barâsh tang shode.', de: 'Ich vermisse ihn. / Ich vermisse sie.' },
    { id: 'l34-pishetunam', fa: 'من پیشتونم.', um: 'man pishetunam.', de: 'Ich bin bei Ihnen.' },
    { id: 'l34-gerye', fa: 'گریه نکن.', um: 'gerye nakon.', de: 'Wein nicht.' },
    { id: 'l34-dorostmishe', fa: 'درست می‌شه.', um: 'dorost mishe.', de: 'Das wird schon wieder.', tipp: 'Für Pech und Probleme, nicht bei einem Todesfall.' },
    { id: 'l34-kari', fa: 'کاری از دستم برمیاد؟', um: 'kâri az dastam bar miâd?', de: 'Kann ich etwas für Sie tun?', woertlich: 'Kommt eine Arbeit aus meiner Hand?' },
  ],
  grammatik: [
    {
      titel: 'Von ihm, für sie, mit ihm',
      text:
        'Kleine Wörter bekommen -sh: azash (von ihm oder ihr), barâsh (für ihn oder sie), bâhâsh (mit ihm oder ihr). Persisch unterscheidet nicht zwischen er und sie.',
    },
    {
      titel: 'Trauer in der Familie',
      text:
        'Bei einem Todesfall trifft sich die Familie mehrmals, oft am dritten, siebten und vierzigsten Tag. Man trägt Schwarz. Du musst nicht viel sagen, da sein zählt.',
    },
  ],
  rollenspiel: {
    rolle: 'meine Oma, die traurig ist, weil eine alte Freundin gestorben ist',
    szene: 'Ich setze mich zu meiner Oma und tröste sie.',
    aufgaben: ['Sprich dein Beileid aus', 'Frag sie nach schönen Erinnerungen', 'Biete an, etwas für sie zu tun'],
  },
}
