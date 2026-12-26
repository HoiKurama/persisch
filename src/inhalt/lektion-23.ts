import type { Lektion } from './typen.ts'

export const lektion23: Lektion = {
  id: 'l23',
  nr: 23,
  titel: 'Zukunft und Beruf',
  kurz: 'Die Lieblingsfragen aller Verwandten beantworten.',
  einleitung:
    'Was willst du mal werden? Diese Frage kommt sicher. Sâm versucht, seiner Tante zu antworten, ohne sich festzulegen.',
  dialog: {
    szene: 'Nach dem Essen, die Tante schenkt Tee nach.',
    zeilen: [
      { id: 'd23-1', sprecher: 'Tante', stimme: 'dilara', fa: 'بعد از مدرسه می‌خوای چی کار کنی؟', um: 'ba’d az madrese mikhâi chi kâr koni?', de: 'Was willst du nach der Schule machen?' },
      { id: 'd23-2', sprecher: 'Sâm', stimme: 'farid', fa: 'می‌خوام برم دانشگاه.', um: 'mikhâm beram dâneshgâh.', de: 'Ich will zur Uni gehen.' },
      { id: 'd23-3', sprecher: 'Tante', stimme: 'dilara', fa: 'به سلامتی! چی می‌خوای بخونی؟', um: 'be salâmati! chi mikhâi bekhuni?', de: 'Wie schön! Was willst du studieren?' },
      { id: 'd23-4', sprecher: 'Sâm', stimme: 'farid', fa: 'هنوز مطمئن نیستم. شاید فیزیک یا مهندسی.', um: 'hanuz motma’en nistam. shâyad fizik yâ mohandesi.', de: 'Ich bin noch nicht sicher. Vielleicht Physik oder Ingenieurwesen.' },
      { id: 'd23-5', sprecher: 'Tante', stimme: 'dilara', fa: 'چرا دکتر نمی‌شی؟', um: 'cherâ doktor nemishi?', de: 'Warum wirst du nicht Arzt?' },
      { id: 'd23-6', sprecher: 'Sâm', stimme: 'farid', fa: 'خون دوست ندارم! مهندسی رو بیشتر دوست دارم.', um: 'khun dust nadâram! mohandesi-ro bishtar dust dâram.', de: 'Ich mag kein Blut! Ingenieurwesen mag ich lieber.' },
      { id: 'd23-7', sprecher: 'Tante', stimme: 'dilara', fa: 'هر چی خودت دوست داری. ایشالا موفق باشی!', um: 'har chi khodet dust dâri. ishâllâ movaffagh bâshi!', de: 'Was du selbst magst. Hoffentlich hast du Erfolg!' },
    ],
  },
  ausdruecke: [
    { id: 'l23-daneshgah', fa: 'می‌خوام برم دانشگاه.', um: 'mikhâm beram dâneshgâh.', de: 'Ich will zur Uni gehen.' },
    { id: 'l23-fizikbekhunam', fa: 'می‌خوام فیزیک بخونم.', um: 'mikhâm fizik bekhunam.', de: 'Ich will Physik studieren.', woertlich: 'Ich will Physik lesen.' },
    { id: 'l23-motmaen', fa: 'هنوز مطمئن نیستم.', um: 'hanuz motma’en nistam.', de: 'Ich bin noch nicht sicher.' },
    { id: 'l23-shoghlet', fa: 'شغلت چیه؟', um: 'shoghlet chiye?', de: 'Was bist du von Beruf?' },
    { id: 'l23-sherkat', fa: 'تو یه شرکت کار می‌کنم.', um: 'tu ye sherkat kâr mikonam.', de: 'Ich arbeite in einer Firma.' },
    { id: 'l23-saledige', fa: 'سال دیگه', um: 'sâl-e dige', de: 'nächstes Jahr' },
    { id: 'l23-gharare', fa: 'قراره برم سفر.', um: 'gharâr-e beram safar.', de: 'Es ist geplant, dass ich verreise.' },
    { id: 'l23-omidvaram', fa: 'امیدوارم.', um: 'omidvâram.', de: 'Ich hoffe es.' },
    { id: 'l23-movafagh', fa: 'موفق باشی!', um: 'movaffagh bâshi!', de: 'Viel Erfolg!' },
    { id: 'l23-tamumshod', fa: 'مدرسه‌م تموم شد.', um: 'madresam tamum shod.', de: 'Ich bin mit der Schule fertig.' },
  ],
  grammatik: [
    {
      titel: 'Berufe',
      text:
        'mo’allem (Lehrer), doktor (Arzt), mohandes (Ingenieur), parastâr (Krankenpfleger), rânande (Fahrer). Alle gelten für Männer und Frauen. Man sagt es ohne „ein“: mâmânam mo’allem-e (Meine Mama ist Lehrerin).',
    },
    {
      titel: 'werden: shodan',
      text:
        'mikhâm mohandes besham (Ich will Ingenieur werden). Du kennst das Verb aus bidâr misham (ich wache auf) und chi shode? (Was ist los?).',
    },
  ],
  rollenspiel: {
    rolle: 'meine Tante (khâle), die genaue Vorstellungen von meiner Zukunft hat',
    szene: 'Wir trinken Tee und meine Tante fragt nach meinen Plänen.',
    aufgaben: ['Sag, was du nach der Schule machen willst', 'Begründe es (chon … dust dâram)', 'Reagiere höflich auf einen Vorschlag, den du nicht willst', 'Frag nach ihrem Beruf'],
  },
}
