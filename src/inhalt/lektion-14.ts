import type { Lektion } from './typen.ts'

export const lektion14: Lektion = {
  id: 'l14',
  nr: 14,
  titel: 'Können, müssen, wollen',
  kurz: 'Pläne machen, zusagen, absagen und Hilfe anbieten.',
  einleitung:
    'Mit drei Wörtern sagst du fast alles, was du vorhast: mikhâm (ich will), bâyad (ich muss) und mitunam (ich kann). Minâ plant einen Ausflug. Im Iran ist der Freitag frei.',
  dialog: {
    szene: 'Minâ schreibt Sâm nicht, sie ruft gleich an.',
    zeilen: [
      { id: 'd14-1', sprecher: 'Minâ', stimme: 'dilara', fa: 'جمعه می‌خوایم بریم کوه. تو هم میای؟', um: 'jom’e mikhâim berim kuh. to ham miâi?', de: 'Am Freitag wollen wir in die Berge. Kommst du mit?' },
      { id: 'd14-2', sprecher: 'Sâm', stimme: 'farid', fa: 'دوست دارم بیام، ولی باید درس بخونم.', um: 'dust dâram biâm, vali bâyad dars bekhunam.', de: 'Ich würde gern mitkommen, aber ich muss lernen.' },
      { id: 'd14-3', sprecher: 'Minâ', stimme: 'dilara', fa: 'نمی‌تونی پنجشنبه بخونی؟', um: 'nemituni panjshanbe bekhuni?', de: 'Kannst du nicht am Donnerstag lernen?' },
      { id: 'd14-4', sprecher: 'Sâm', stimme: 'farid', fa: 'چرا، می‌تونم. ساعت چند باید بریم؟', um: 'cherâ, mitunam. sâ’at chand bâyad berim?', de: 'Doch, das kann ich. Um wie viel Uhr müssen wir los?' },
      { id: 'd14-5', sprecher: 'Minâ', stimme: 'dilara', fa: 'صبح زود. باید ساعت شیش بیدار بشی!', um: 'sobh zud. bâyad sâ’at shish bidâr beshi!', de: 'Früh am Morgen. Du musst um sechs aufstehen!' },
      { id: 'd14-6', sprecher: 'Sâm', stimme: 'farid', fa: 'وای! باشه، سعی می‌کنم.', um: 'vây! bâshe, sa’y mikonam.', de: 'Oje! Okay, ich versuche es.' },
    ],
  },
  ausdruecke: [
    { id: 'l14-mikhamberam', fa: 'می‌خوام برم خونه.', um: 'mikhâm beram khune.', de: 'Ich will nach Hause gehen.' },
    { id: 'l14-bayadberam', fa: 'باید برم.', um: 'bâyad beram.', de: 'Ich muss los.' },
    { id: 'l14-komakkonam', fa: 'می‌تونم کمک کنم؟', um: 'mitunam komak konam?', de: 'Kann ich helfen?', tipp: 'Damit machst du bei jedem Besuch einen guten Eindruck.' },
    { id: 'l14-nemitunam', fa: 'نمی‌تونم بیام.', um: 'nemitunam biâm.', de: 'Ich kann nicht kommen.' },
    { id: 'l14-komakamkoni', fa: 'می‌تونی کمکم کنی؟', um: 'mituni komakam koni?', de: 'Kannst du mir helfen?', tipp: 'Zu Älteren: mitunin komakam konin?' },
    { id: 'l14-biaberim', fa: 'بیا بریم!', um: 'biâ berim!', de: 'Komm, wir gehen!' },
    { id: 'l14-darsbekhunam', fa: 'باید درس بخونم.', um: 'bâyad dars bekhunam.', de: 'Ich muss lernen.', woertlich: 'Ich muss Unterricht lesen.' },
    { id: 'l14-shayad', fa: 'شاید بیام.', um: 'shâyad biâm.', de: 'Vielleicht komme ich.' },
    { id: 'l14-say', fa: 'سعی می‌کنم.', um: 'sa’y mikonam.', de: 'Ich versuche es.' },
    { id: 'l14-doch', fa: 'چرا، می‌تونم.', um: 'cherâ, mitunam.', de: 'Doch, ich kann.', tipp: 'cherâ heißt „warum?“, als Antwort auf eine verneinte Frage aber „doch“.' },
  ],
  grammatik: [
    {
      titel: 'Nach will, muss und kann',
      text:
        'Das zweite Verb bekommt be- statt mi-, die Endung bleibt: miram (ich gehe), mikhâm beram (ich will gehen), bâyad beram (ich muss gehen), mitunam beram (ich kann gehen). Beide Verben zeigen, wer gemeint ist: mikhâi beri? (Willst du gehen?).',
    },
    {
      titel: 'Ausnahmen beim be-',
      text:
        'Bei Verben aus zwei Teilen lässt man be- bei kardan weg: komak mikonam (ich helfe), mitunam komak konam (ich kann helfen). Aus miâm wird biâm. bâyad und shâyad ändern sich nie.',
    },
  ],
  rollenspiel: {
    rolle: 'meine Cousine Minâ, die einen Ausflug plant',
    szene: 'Minâ will, dass ich am Freitag mitkomme, aber ich habe viel zu tun.',
    aufgaben: ['Sag, was du tun musst (bâyad)', 'Sag, was du gern möchtest (mikhâm, dust dâram)', 'Einigt euch auf Tag und Uhrzeit', 'Biete deine Hilfe an (mitunam komak konam?)'],
  },
}
