import type { Lektion } from './typen.ts'

export const lektion26: Lektion = {
  id: 'l26',
  nr: 26,
  titel: 'Sich verabreden',
  kurz: 'Wochentage, Termine ausmachen, zusagen und höflich absagen.',
  einleitung:
    'Deine Tante lädt dich ein, aber genau an dem Tag kannst du nicht. Mit diesen Sätzen findet ihr einen anderen Termin.',
  dialog: {
    szene: 'Die Tante ruft Sâm an.',
    zeilen: [
      { id: 'd26-1', sprecher: 'Tante', stimme: 'dilara', fa: 'سام جون، جمعه شام بیا خونه‌ی ما!', um: 'Sâm jun, jom’e shâm biâ khune-ye mâ!', de: 'Sâm, komm am Freitag zum Abendessen zu uns!' },
      { id: 'd26-2', sprecher: 'Sâm', stimme: 'farid', fa: 'خیلی ممنون خاله، ولی جمعه وقت ندارم. تمرین دارم.', um: 'kheyli mamnun khâle, vali jom’e vaght nadâram. tamrin dâram.', de: 'Vielen Dank, Tante, aber am Freitag habe ich keine Zeit. Ich habe Training.' },
      { id: 'd26-3', sprecher: 'Tante', stimme: 'dilara', fa: 'پس شنبه چطوره؟', um: 'pas shanbe chetor-e?', de: 'Wie ist es dann mit Samstag?' },
      { id: 'd26-4', sprecher: 'Sâm', stimme: 'farid', fa: 'شنبه عالیه! ساعت چند بیام؟', um: 'shanbe âliye! sâ’at chand biâm?', de: 'Samstag ist super! Um wie viel Uhr soll ich kommen?' },
      { id: 'd26-5', sprecher: 'Tante', stimme: 'dilara', fa: 'هر وقت دوست داری. هفت خوبه؟', um: 'har vaght dust dâri. haft khub-e?', de: 'Wann du magst. Ist sieben gut?' },
      { id: 'd26-6', sprecher: 'Sâm', stimme: 'farid', fa: 'آره. چیزی بیارم؟', um: 'âre. chizi biâram?', de: 'Ja. Soll ich etwas mitbringen?' },
      { id: 'd26-7', sprecher: 'Tante', stimme: 'dilara', fa: 'نه عزیزم، فقط خودت بیا!', um: 'na azizam, faghat khodet biâ!', de: 'Nein, mein Lieber, bring nur dich selbst mit!' },
    ],
  },
  ausdruecke: [
    { id: 'l26-shanbe', fa: 'شنبه، یکشنبه، دوشنبه', um: 'shanbe, yekshanbe, doshanbe', de: 'Samstag, Sonntag, Montag', tipp: 'Im Iran beginnt die Woche am Samstag.' },
    { id: 'l26-jome', fa: 'سه‌شنبه، چهارشنبه، پنجشنبه، جمعه', um: 'seshanbe, chahârshanbe, panjshanbe, jom’e', de: 'Dienstag, Mittwoch, Donnerstag, Freitag', tipp: 'Freitag ist im Iran der freie Tag.' },
    { id: 'l26-vaghtdari', fa: 'جمعه وقت داری؟', um: 'jom’e vaght dâri?', de: 'Hast du am Freitag Zeit?' },
    { id: 'l26-vaghtnadaram', fa: 'وقت ندارم.', um: 'vaght nadâram.', de: 'Ich habe keine Zeit.' },
    { id: 'l26-chetore', fa: 'شنبه چطوره؟', um: 'shanbe chetor-e?', de: 'Wie ist es mit Samstag?' },
    { id: 'l26-biaram', fa: 'چیزی بیارم؟', um: 'chizi biâram?', de: 'Soll ich etwas mitbringen?', tipp: 'Die Antwort ist fast immer nein. Bring trotzdem Süßes oder Blumen mit.' },
    { id: 'l26-pishumad', fa: 'کاری پیش اومد.', um: 'kâri pish umad.', de: 'Mir ist etwas dazwischengekommen.' },
    { id: 'l26-ruzedige', fa: 'یه روز دیگه', um: 'ye ruz-e dige', de: 'an einem anderen Tag' },
    { id: 'l26-dir', fa: 'یه کم دیر می‌رسم.', um: 'ye kam dir miresam.', de: 'Ich komme etwas später.' },
    { id: 'l26-montazeretunam', fa: 'منتظرتونم.', um: 'montazeretunam.', de: 'Ich warte auf Sie. / Ich warte auf euch.' },
  ],
  grammatik: [
    {
      titel: 'Die Wochentage zählen',
      text:
        'Nach shanbe (Samstag) zählt man einfach weiter: yek-shanbe, do-shanbe, se-shanbe, chahâr-shanbe, panj-shanbe. Nur jom’e (Freitag) hat einen eigenen Namen.',
    },
    {
      titel: 'Soll ich …?',
      text:
        'Die Form mit be- oder ohne mi- reicht als Frage: biâm? (Soll ich kommen?), biâram? (Soll ich mitbringen?), beram? (Soll ich gehen?).',
    },
  ],
  rollenspiel: {
    rolle: 'meine Tante (khâle), die mich unbedingt zum Essen einladen will',
    szene: 'Meine Tante schlägt einen Tag vor, an dem ich keine Zeit habe.',
    aufgaben: ['Bedank dich und sag höflich ab', 'Schlag einen anderen Tag vor', 'Frag nach der Uhrzeit und ob du etwas mitbringen sollst'],
  },
}
