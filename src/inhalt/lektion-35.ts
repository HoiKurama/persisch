import type { Lektion } from './typen.ts'

export const lektion35: Lektion = {
  id: 'l35',
  nr: 35,
  titel: 'Wenn ich könnte …',
  kurz: 'Träumen, Bedingungen stellen und etwas versprechen.',
  einleitung:
    'Was würdest du machen, wenn …? Mit age (wenn) und kâsh (ach, wäre doch) kannst du träumen und planen.',
  dialog: {
    szene: 'Minâ und Sâm liegen nachts auf der Dachterrasse und schauen in die Sterne.',
    zeilen: [
      { id: 'd35-1', sprecher: 'Minâ', stimme: 'dilara', fa: 'اگه یه عالمه پول داشتی، چی کار می‌کردی؟', um: 'age ye âlame pul dâshti, chi kâr mikardi?', de: 'Was würdest du machen, wenn du einen Haufen Geld hättest?' },
      { id: 'd35-2', sprecher: 'Sâm', stimme: 'farid', fa: 'یه خونه کنار دریا می‌خریدم.', um: 'ye khune kenâr-e daryâ mikharidam.', de: 'Ich würde ein Haus am Meer kaufen.' },
      { id: 'd35-3', sprecher: 'Minâ', stimme: 'dilara', fa: 'همین؟', um: 'hamin?', de: 'Das ist alles?' },
      { id: 'd35-4', sprecher: 'Sâm', stimme: 'farid', fa: 'نه، برای همه بلیت می‌گرفتم که بیاین آلمان.', um: 'na, barâ-ye hame belit migereftam ke biâyin âlmân.', de: 'Nein, ich würde allen Tickets kaufen, damit ihr nach Deutschland kommt.' },
      { id: 'd35-5', sprecher: 'Minâ', stimme: 'dilara', fa: 'کاش می‌شد! خیلی دوست دارم آلمان رو ببینم.', um: 'kâsh mishod! kheyli dust dâram âlmân-o bebinam.', de: 'Das wäre schön! Ich würde Deutschland so gern sehen.' },
      { id: 'd35-6', sprecher: 'Sâm', stimme: 'farid', fa: 'اگه بیای، همه جا رو نشونت می‌دم.', um: 'age biâi, hame jâ-ro neshunet midam.', de: 'Wenn du kommst, zeige ich dir alles.' },
      { id: 'd35-7', sprecher: 'Minâ', stimme: 'dilara', fa: 'قول می‌دی؟', um: 'ghol midi?', de: 'Versprochen?' },
      { id: 'd35-8', sprecher: 'Sâm', stimme: 'farid', fa: 'قول می‌دم!', um: 'ghol midam!', de: 'Versprochen!' },
    ],
  },
  ausdruecke: [
    { id: 'l35-betunam', fa: 'اگه بتونم، میام.', um: 'age betunam, miâm.', de: 'Wenn ich kann, komme ich.' },
    { id: 'l35-jayeto', fa: 'اگه جای تو بودم…', um: 'age jâ-ye to budam…', de: 'Wenn ich du wäre …' },
    { id: 'l35-kashinja', fa: 'کاش اینجا بودی!', um: 'kâsh injâ budi!', de: 'Wärst du doch hier!' },
    { id: 'l35-kashbiam', fa: 'کاش می‌تونستم بیام.', um: 'kâsh mitunestam biâm.', de: 'Ich wünschte, ich könnte kommen.' },
    { id: 'l35-arezu', fa: 'آرزومه.', um: 'ârezum-e.', de: 'Das ist mein Traum.' },
    { id: 'l35-delammikhad', fa: 'دلم می‌خواد ایران رو ببینم.', um: 'delam mikhâd irân-o bebinam.', de: 'Ich würde gern den Iran sehen.', woertlich: 'Mein Herz will den Iran sehen.' },
    { id: 'l35-ghol', fa: 'قول می‌دم.', um: 'ghol midam.', de: 'Ich verspreche es.' },
    { id: 'l35-bastegi', fa: 'بستگی داره.', um: 'bastegi dâre.', de: 'Kommt drauf an.' },
    { id: 'l35-khodabekhad', fa: 'اگه خدا بخواد', um: 'age khodâ bekhâd', de: 'so Gott will', tipp: 'Bedeutet dasselbe wie ishâllâ. Man hört es oft bei Plänen.' },
    { id: 'l35-cherakena', fa: 'چرا که نه؟', um: 'cherâ ke na?', de: 'Warum nicht?' },
  ],
  grammatik: [
    {
      titel: 'Wenn es klappen kann',
      text:
        'age + Form mit be-, danach Gegenwart: age vaght dâshte bâsham, miâm (wenn ich Zeit habe, komme ich), age betuni, biâ (komm, wenn du kannst).',
    },
    {
      titel: 'Wenn es nur ein Traum ist',
      text:
        'Beide Teile stehen in der Vergangenheit, der zweite mit mi-: age pul dâshtam, mikharidam (wenn ich Geld hätte, würde ich es kaufen). Bei dâshtan und budan fällt mi- weg.',
    },
  ],
  rollenspiel: {
    rolle: 'meine Cousine Minâ, die gern träumt und „Was wäre, wenn“-Fragen stellt',
    szene: 'Minâ und ich reden nachts über unsere Träume.',
    aufgaben: ['Sag, was du mit viel Geld machen würdest', 'Sag einen Wunsch mit kâsh', 'Versprich Minâ etwas (ghol midam)'],
  },
}
