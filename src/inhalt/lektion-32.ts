import type { Lektion } from './typen.ts'

export const lektion32: Lektion = {
  id: 'l32',
  nr: 32,
  titel: 'Handy und Nachrichten',
  kurz: 'Fotos schicken, nach dem WLAN fragen und Oma beim Handy helfen.',
  einleitung:
    'Viele Familien halten über Nachrichten Kontakt. Und wer hilft Oma mit dem Handy? Natürlich du.',
  dialog: {
    szene: 'Oma hält Sâm ihr Handy hin.',
    zeilen: [
      { id: 'd32-1', sprecher: 'Oma', stimme: 'dilara', fa: 'سام جون، گوشیم خراب شده!', um: 'Sâm jun, gushim kharâb shode!', de: 'Sâm, mein Handy ist kaputt!' },
      { id: 'd32-2', sprecher: 'Sâm', stimme: 'farid', fa: 'بدین ببینم. شارژ نداره، مامان‌بزرگ!', um: 'bedin bebinam. shârzh nadâre, mâmân-bozorg!', de: 'Zeigen Sie mal. Der Akku ist leer, Oma!' },
      { id: 'd32-3', sprecher: 'Oma', stimme: 'dilara', fa: 'آهان! حالا این عکسا رو چطوری بفرستم؟', um: 'âhân! hâlâ in aksâ-ro chetori befrestam?', de: 'Ach so! Und wie verschicke ich diese Fotos?' },
      { id: 'd32-4', sprecher: 'Sâm', stimme: 'farid', fa: 'اینجا رو بزنین، بعد اسم من رو.', um: 'injâ-ro bezanin, ba’d esm-e man-o.', de: 'Tippen Sie hier drauf, dann auf meinen Namen.' },
      { id: 'd32-5', sprecher: 'Oma', stimme: 'dilara', fa: 'فرستادم! رسید؟', um: 'ferestâdam! resid?', de: 'Abgeschickt! Ist es angekommen?' },
      { id: 'd32-6', sprecher: 'Sâm', stimme: 'farid', fa: 'آره، رسید. چه عکس قشنگی!', um: 'âre, resid. che aks-e ghashangi!', de: 'Ja, ist da. Was für ein schönes Foto!' },
      { id: 'd32-7', sprecher: 'Oma', stimme: 'dilara', fa: 'قربونت برم! خیلی باهوشی!', um: 'ghorbunet beram! kheyli bâhushi!', de: 'Ich hab dich lieb! Du bist so klug!' },
    ],
  },
  ausdruecke: [
    { id: 'l32-befrest', fa: 'برام بفرست.', um: 'barâm befrest.', de: 'Schick es mir.' },
    { id: 'l32-payam', fa: 'بهت پیام دادم.', um: 'behet payâm dâdam.', de: 'Ich habe dir geschrieben.' },
    { id: 'l32-aks', fa: 'یه عکس بگیریم!', um: 'ye aks begirim!', de: 'Lass uns ein Foto machen!' },
    { id: 'l32-sharzh', fa: 'شارژ ندارم.', um: 'shârzh nadâram.', de: 'Mein Akku ist leer.', woertlich: 'Ich habe keine Ladung.' },
    { id: 'l32-vayfay', fa: 'رمز وای‌فای چیه؟', um: 'ramz-e vâyfây chiye?', de: 'Wie ist das WLAN-Passwort?' },
    { id: 'l32-internet', fa: 'اینترنت قطعه.', um: 'internet ghat’-e.', de: 'Das Internet geht nicht.' },
    { id: 'l32-shomare', fa: 'شماره‌ت رو بده.', um: 'shomârat-o bede.', de: 'Gib mir deine Nummer.' },
    { id: 'l32-javab', fa: 'چرا جواب نمی‌دی؟', um: 'cherâ javâb nemidi?', de: 'Warum antwortest du nicht?' },
    { id: 'l32-alandidam', fa: 'الان دیدم.', um: 'alân didam.', de: 'Ich habe es gerade erst gesehen.' },
    { id: 'l32-kharab', fa: 'گوشیم خراب شده.', um: 'gushim kharâb shode.', de: 'Mein Handy ist kaputt.' },
  ],
  grammatik: [
    {
      titel: 'Für mich, für dich',
      text:
        'barâ (für) mit Endung: barâm (für mich), barât (für dich), barâsh (für ihn oder sie), barâtun (für Sie oder euch). barâm befrest heißt „schick mir“.',
    },
    {
      titel: 'Was für ein …!',
      text:
        'che + Wort + -i ist ein Ausruf: che aks-e ghashangi! (Was für ein schönes Foto!), che ruz-e khubi! (Was für ein schöner Tag!).',
    },
  ],
  rollenspiel: {
    rolle: 'meine Oma, die Hilfe mit ihrem neuen Handy braucht',
    szene: 'Meine Oma will mir ein Foto schicken, aber es klappt nicht.',
    aufgaben: ['Frag, was nicht geht', 'Erklär ihr Schritt für Schritt, was sie tippen soll', 'Bedank dich für das Foto und sag etwas dazu'],
  },
}
