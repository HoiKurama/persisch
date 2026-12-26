import type { Lektion } from './typen.ts'

export const lektion12: Lektion = {
  id: 'l12',
  nr: 12,
  titel: 'Feste',
  kurz: 'Nowruz, Yaldâ und Geburtstag: gratulieren und mitfeiern.',
  einleitung:
    'An Nowruz, dem persischen Neujahr am Frühlingsanfang, besucht man die ganze Familie. Ältere schenken Jüngeren Geld oder kleine Geschenke, die eydi. Sâm ist bei seiner Tante.',
  dialog: {
    szene: 'Im Wohnzimmer ist der Neujahrstisch gedeckt, die sofre-ye haft-sin.',
    zeilen: [
      { id: 'd12-1', sprecher: 'Tante', stimme: 'dilara', fa: 'عیدت مبارک، سام جون!', um: 'eydet mobârak, Sâm jun!', de: 'Frohes Fest, lieber Sâm!' },
      { id: 'd12-2', sprecher: 'Sâm', stimme: 'farid', fa: 'عید شما هم مبارک، خاله!', um: 'eyd-e shomâ ham mobârak, khâle!', de: 'Ihnen auch ein frohes Fest, Tante!' },
      { id: 'd12-3', sprecher: 'Tante', stimme: 'dilara', fa: 'این عیدی مال توئه. بفرما!', um: 'in eydi mâl-e to-e. befarmâ!', de: 'Dieses Neujahrsgeschenk ist für dich. Bitte schön!' },
      { id: 'd12-4', sprecher: 'Sâm', stimme: 'farid', fa: 'وای، خیلی ممنون! این سفره چقدر قشنگه! اسمش چیه؟', um: 'vây, kheyli mamnun! in sofre cheghadr ghashang-e! esmesh chiye?', de: 'Wow, vielen Dank! Wie schön dieser Tisch ist! Wie heißt er?' },
      { id: 'd12-5', sprecher: 'Tante', stimme: 'dilara', fa: 'هفت‌سین. هفت تا چیز که با سین شروع می‌شه.', um: 'haft-sin. haft tâ chiz ke bâ sin shoru’ mishe.', de: 'Haft-Sin. Sieben Dinge, die mit dem Buchstaben „Sin“ (S) anfangen.' },
      { id: 'd12-6', sprecher: 'Sâm', stimme: 'farid', fa: 'چه جالب! پس سال نو مبارک!', um: 'che jâleb! pas sâl-e no mobârak!', de: 'Wie interessant! Na dann: Frohes neues Jahr!' },
    ],
  },
  ausdruecke: [
    { id: 'l12-salno', fa: 'سال نو مبارک!', um: 'sâl-e no mobârak!', de: 'Frohes neues Jahr!', woertlich: 'Neues Jahr gesegnet!' },
    { id: 'l12-eydet', fa: 'عیدت مبارک!', um: 'eydet mobârak!', de: 'Frohes Fest! (zu dir)', tipp: 'Sagt man vor allem an Nowruz.' },
    { id: 'l12-eydetun', fa: 'عیدتون مبارک!', um: 'eydetun mobârak!', de: 'Frohes Fest! (zu Ihnen oder euch)', tipp: 'Die Form für Ältere und für mehrere Personen.' },
    { id: 'l12-tavallodet', fa: 'تولدت مبارک!', um: 'tavallodet mobârak!', de: 'Alles Gute zum Geburtstag!', woertlich: 'Deine Geburt gesegnet!' },
    { id: 'l12-cheruzi', fa: 'تولدت چه روزیه؟', um: 'tavallodet che ruziye?', de: 'Wann hast du Geburtstag?', woertlich: 'Dein Geburtstag, welcher Tag ist er?' },
    { id: 'l12-yalda', fa: 'یلدا مبارک!', um: 'yaldâ mobârak!', de: 'Frohe Yaldâ-Nacht!', tipp: 'Die längste Nacht des Jahres (20. oder 21. Dezember). Man isst Granatapfel und Wassermelone und liest Gedichte von Hâfez.' },
    { id: 'l12-mobarak', fa: 'مبارک باشه!', um: 'mobârak bâshe!', de: 'Herzlichen Glückwunsch!', woertlich: 'Es sei gesegnet!', tipp: 'Passt fast immer: bestandene Prüfung, neues Handy, neue Wohnung.' },
    { id: 'l12-kado', fa: 'این کادو مال شماست.', um: 'in kâdo mâl-e shomâst.', de: 'Dieses Geschenk ist für Sie.', tipp: 'Zu Gleichaltrigen: in kâdo mâl-e to-e.' },
    { id: 'l12-ghashange', fa: 'چقدر قشنگه!', um: 'cheghadr ghashang-e!', de: 'Wie schön!', woertlich: 'Wie sehr schön es ist!' },
    { id: 'l12-jatun', fa: 'جاتون خالی!', um: 'jâtun khâli!', de: 'Schade, dass Sie nicht dabei waren!', woertlich: 'Ihr Platz (war) leer!', tipp: 'Sagt man, wenn man von etwas Schönem erzählt, z. B. von einer Reise oder einem Essen.' },
  ],
  grammatik: [
    {
      titel: 'Gratulieren nach Muster',
      text:
        'Der Anlass kommt nach vorne, mobârak dahinter: sâl-e no (neues Jahr), tavallodet (dein Geburtstag), yaldâ. ' +
        'Mit -et sprichst du eine Person an, die du duzt, mit -etun Ältere oder mehrere.',
    },
    {
      titel: 'Haft-Sin: siebenmal S',
      text:
        'Auf dem Neujahrstisch liegen sieben Dinge mit S: sabze (Keimgrün), samanu (süßer Weizenbrei), senjed (Ölweidenfrüchte), sir (Knoblauch), sib (Apfel), somâgh (Sumach) und serke (Essig). ' +
        'sir heißt also „Knoblauch“ und, wie du schon weißt, auch „satt“.',
    },
    {
      titel: 'Wem gehört das?',
      text: 'mâl-e heißt „gehört“ oder „ist für“: mâl-e man (meins), mâl-e to (deins), mâl-e shomâ (Ihres oder eures). Frage: in mâl-e kiye? (Wem gehört das?)',
    },
  ],
  rollenspiel: {
    rolle: 'meine Tante (khâle), die mich zum Neujahrsfest eingeladen hat',
    szene: 'Es ist Nowruz. Ich komme zu Besuch, der Haft-Sin-Tisch ist gedeckt.',
    aufgaben: ['Wünsch ein frohes Fest (eydetun mobârak)', 'Überreiche ein Geschenk (in kâdo mâl-e shomâst)', 'Sag, wie schön der Tisch ist, und frag nach einem Gegenstand (in chiye?)', 'Bedanke und verabschiede dich'],
  },
}
