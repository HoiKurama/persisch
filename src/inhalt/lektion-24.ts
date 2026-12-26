import type { Lektion } from './typen.ts'

export const lektion24: Lektion = {
  id: 'l24',
  nr: 24,
  titel: 'Im Gespräch bleiben',
  kurz: 'Nachfragen, umschreiben und weiterreden, auch wenn dir ein Wort fehlt.',
  einleitung:
    'Du wirst nie jedes Wort verstehen, und das macht nichts. Wichtig ist, dass das Gespräch nicht abbricht. Diese Sätze halten dich drin.',
  dialog: {
    szene: 'Großes Familienessen, alle reden durcheinander.',
    zeilen: [
      { id: 'd24-1', sprecher: 'Tante', stimme: 'dilara', fa: 'سام، شنیدی چی گفتم؟', um: 'Sâm, shenidi chi goftam?', de: 'Sâm, hast du gehört, was ich gesagt habe?' },
      { id: 'd24-2', sprecher: 'Sâm', stimme: 'farid', fa: 'ببخشید، یه بار دیگه می‌گین؟', um: 'bebakhshid, ye bâr-e dige migin?', de: 'Entschuldigung, sagen Sie es noch einmal?' },
      { id: 'd24-3', sprecher: 'Tante', stimme: 'dilara', fa: 'گفتم فردا همه می‌ریم باغ دایی.', um: 'goftam fardâ hame mirim bâgh-e dâyi.', de: 'Ich habe gesagt, morgen fahren wir alle in den Garten vom Onkel.' },
      { id: 'd24-4', sprecher: 'Sâm', stimme: 'farid', fa: 'یعنی من هم بیام؟', um: 'ya’ni man ham biâm?', de: 'Heißt das, ich soll auch mitkommen?' },
      { id: 'd24-5', sprecher: 'Tante', stimme: 'dilara', fa: 'معلومه! بدون تو که نمی‌شه.', um: 'ma’lum-e! bedun-e to ke nemishe.', de: 'Na klar! Ohne dich geht es doch nicht.' },
      { id: 'd24-6', sprecher: 'Sâm', stimme: 'farid', fa: 'چه خوب! راستی خاله، فارسیم بهتر شده؟', um: 'che khub! râsti khâle, fârsim behtar shode?', de: 'Wie schön! Übrigens, Tante, ist mein Persisch besser geworden?' },
      { id: 'd24-7', sprecher: 'Tante', stimme: 'dilara', fa: 'خیلی! مثل بلبل حرف می‌زنی!', um: 'kheyli! mesl-e bolbol harf mizani!', de: 'Sehr! Du sprichst wie eine Nachtigall!' },
    ],
  },
  ausdruecke: [
    { id: 'l24-yebardige', fa: 'یه بار دیگه بگین، لطفاً.', um: 'ye bâr-e dige begin, lotfan.', de: 'Sagen Sie es bitte noch einmal.' },
    { id: 'l24-manzuretun', fa: 'منظورتون چیه؟', um: 'manzuretun chiye?', de: 'Was meinen Sie?' },
    { id: 'l24-yanibiam', fa: 'یعنی من هم بیام؟', um: 'ya’ni man ham biâm?', de: 'Heißt das, ich soll auch mitkommen?', tipp: 'Mit ya’ni … prüfst du, ob du richtig verstanden hast.' },
    { id: 'l24-fahmidam', fa: 'حالا فهمیدم.', um: 'hâlâ fahmidam.', de: 'Jetzt habe ich es verstanden.' },
    { id: 'l24-yadamraft', fa: 'کلمه‌ش یادم رفت.', um: 'kalamash yâdam raft.', de: 'Mir fällt das Wort nicht ein.', woertlich: 'Das Wort ist mir aus dem Gedächtnis gegangen.' },
    { id: 'l24-rasti', fa: 'راستی!', um: 'râsti!', de: 'Übrigens! / Ach ja!', tipp: 'So wechselst du das Thema.' },
    { id: 'l24-dashtammigoftam', fa: 'داشتم می‌گفتم…', um: 'dâshtam migoftam…', de: 'Wie ich gerade sagte …', tipp: 'Damit holst du dir das Wort zurück, wenn dich jemand unterbricht.' },
    { id: 'l24-chifekr', fa: 'شما چی فکر می‌کنین؟', um: 'shomâ chi fekr mikonin?', de: 'Was denken Sie?' },
    { id: 'l24-behtarshode', fa: 'فارسیم بهتر شده؟', um: 'fârsim behtar shode?', de: 'Ist mein Persisch besser geworden?' },
    { id: 'l24-harfbezanim', fa: 'بیا فارسی حرف بزنیم!', um: 'biâ fârsi harf bezanim!', de: 'Lass uns Persisch sprechen!' },
  ],
  grammatik: [
    {
      titel: 'Wenn dir ein Wort fehlt',
      text:
        'Umschreib es: un chizi ke bâhâsh … (das Ding, mit dem man …). Beispiel: un chizi ke bâhâsh châyi mikhorim (das Ding, mit dem wir Tee trinken) für „Tasse“.',
    },
    {
      titel: 'Sätze verbinden',
      text:
        'Mit chon (weil), vali (aber), pas (also), ke (dass), age (wenn) und vaghti (als, wenn) werden aus kurzen Sätzen Geschichten: vaghti umadam, hame khune budan (Als ich kam, waren alle zu Hause).',
    },
  ],
  rollenspiel: {
    rolle: 'meine Tante (khâle) beim großen Familienessen, die schnell redet und Themen wechselt',
    szene: 'Alle reden durcheinander. Ich will im Gespräch bleiben, auch wenn ich nicht alles verstehe.',
    aufgaben: ['Frag mindestens zweimal nach (ye bâr-e dige, ya’ni …?)', 'Erzähl etwas von gestern und etwas von früher', 'Sag deine Meinung und frag nach ihrer', 'Wechsle einmal das Thema (râsti!)'],
  },
}
