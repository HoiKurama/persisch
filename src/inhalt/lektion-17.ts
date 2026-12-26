import type { Lektion } from './typen.ts'

export const lektion17: Lektion = {
  id: 'l17',
  nr: 17,
  titel: 'Wo ist was?',
  kurz: 'Nach dem Weg fragen und beschreiben, wo etwas liegt.',
  einleitung:
    'Sâm will Minâ besuchen und findet das Haus nicht. Die Richtungswörter hörst du auch zu Hause oft, zum Beispiel wenn du etwas holen sollst.',
  dialog: {
    szene: 'Sâm steht mit dem Handy am Straßenrand.',
    zeilen: [
      { id: 'd17-1', sprecher: 'Sâm', stimme: 'farid', fa: 'مینا، خونه‌تون کجاست؟ من گم شدم!', um: 'Minâ, khunatun kojâst? man gom shodam!', de: 'Minâ, wo ist euer Haus? Ich habe mich verlaufen!' },
      { id: 'd17-2', sprecher: 'Minâ', stimme: 'dilara', fa: 'الان کجایی؟ چی می‌بینی؟', um: 'alân kojâi? chi mibini?', de: 'Wo bist du jetzt? Was siehst du?' },
      { id: 'd17-3', sprecher: 'Sâm', stimme: 'farid', fa: 'کنار یه نونوایی. روبه‌روش یه پارکه.', um: 'kenâr-e ye nunvâyi. ruberush ye pârk-e.', de: 'Neben einer Bäckerei. Gegenüber ist ein Park.' },
      { id: 'd17-4', sprecher: 'Minâ', stimme: 'dilara', fa: 'خب، مستقیم بیا، بعد بپیچ دست راست.', um: 'khob, mostaghim biâ, ba’d bepich dast-e râst.', de: 'Gut, komm geradeaus, dann bieg rechts ab.' },
      { id: 'd17-5', sprecher: 'Sâm', stimme: 'farid', fa: 'دوره؟', um: 'dur-e?', de: 'Ist es weit?' },
      { id: 'd17-6', sprecher: 'Minâ', stimme: 'dilara', fa: 'نه، نزدیکه. پنج دقیقه راهه.', um: 'na, nazdik-e. panj daghighe râh-e.', de: 'Nein, es ist nah. Fünf Minuten zu gehen.' },
      { id: 'd17-7', sprecher: 'Sâm', stimme: 'farid', fa: 'آهان، دیدمت!', um: 'âhân, didamet!', de: 'Ah, ich sehe dich!' },
    ],
  },
  ausdruecke: [
    { id: 'l17-dastshuyi', fa: 'دستشویی کجاست؟', um: 'dastshuyi kojâst?', de: 'Wo ist die Toilette?' },
    { id: 'l17-gomshodam', fa: 'گم شدم.', um: 'gom shodam.', de: 'Ich habe mich verlaufen.' },
    { id: 'l17-mostaghim', fa: 'مستقیم برو.', um: 'mostaghim boro.', de: 'Geh geradeaus.', tipp: 'Zu Fremden oder Älteren: mostaghim berin.' },
    { id: 'l17-rast', fa: 'دست راست', um: 'dast-e râst', de: 'rechts', woertlich: 'rechte Hand' },
    { id: 'l17-chap', fa: 'دست چپ', um: 'dast-e chap', de: 'links', woertlich: 'linke Hand' },
    { id: 'l17-kenar', fa: 'کنار خونه', um: 'kenâr-e khune', de: 'neben dem Haus' },
    { id: 'l17-ruberu', fa: 'روبه‌روی پارک', um: 'ruberu-ye pârk', de: 'gegenüber vom Park' },
    { id: 'l17-nazdike', fa: 'نزدیکه.', um: 'nazdik-e.', de: 'Es ist in der Nähe.' },
    { id: 'l17-dure', fa: 'خیلی دوره؟', um: 'kheyli dur-e?', de: 'Ist es sehr weit?' },
    { id: 'l17-ruyemiz', fa: 'روی میزه.', um: 'ru-ye miz-e.', de: 'Es liegt auf dem Tisch.' },
  ],
  grammatik: [
    {
      titel: 'Wörter für den Ort',
      text:
        'ru-ye (auf), zir-e (unter), tu-ye (in), kenâr-e (neben), posht-e (hinter), jelo-ye (vor). Das verbindende -e kennst du schon aus barâdar-e mâmânam. Gesprochen lässt man es oft weg: tu khune (im Haus).',
    },
    {
      titel: 'Wo ist?',
      text:
        'kojâ + ist wird zu kojâst: gushim kojâst? (Wo ist mein Handy?). Wo bist du? heißt kojâi?',
    },
  ],
  rollenspiel: {
    rolle: 'meine Cousine Minâ, die mich zu ihrem Haus lotst',
    szene: 'Ich habe mich verlaufen und rufe Minâ an.',
    aufgaben: ['Sag, dass du dich verlaufen hast', 'Beschreib, was du siehst (kenâr-e, ruberu-ye)', 'Frag, ob es weit ist', 'Wiederhole den Weg, den sie dir sagt'],
  },
}
