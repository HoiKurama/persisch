import type { Lektion } from './typen.ts'

export const lektion05: Lektion = {
  id: 'l05',
  nr: 5,
  titel: 'Essen am Tisch',
  kurz: 'Lecker!, guten Appetit und noch ein bisschen mehr.',
  einleitung:
    'Beim Essen wird viel geredet und noch mehr nachgelegt. Sâm isst bei seiner Tante zu Abend. Gegessen wird oft an der sofre, einem Tuch auf dem Boden oder dem Tisch.',
  dialog: {
    szene: 'Die Tante hat gekocht und ruft alle zum Essen.',
    zeilen: [
      { id: 'd05-1', sprecher: 'Tante', stimme: 'dilara', fa: 'شام حاضره! بیاین سر سفره.', um: 'shâm hâzer-e! biâyin sar-e sofre.', de: 'Das Abendessen ist fertig! Kommt zum Essen.' },
      { id: 'd05-2', sprecher: 'Sâm', stimme: 'farid', fa: 'به به! چه بوی خوبی!', um: 'bah bah! che bu-ye khubi!', de: 'Mmh! Wie gut das riecht!' },
      { id: 'd05-3', sprecher: 'Tante', stimme: 'dilara', fa: 'نوش جان! قورمه‌سبزی درست کردم.', um: 'nush-e jân! ghorme-sabzi dorost kardam.', de: 'Lass es dir schmecken! Ich habe Ghormeh Sabzi (Kräutereintopf) gemacht.' },
      { id: 'd05-4', sprecher: 'Sâm', stimme: 'farid', fa: 'خیلی خوشمزه‌ست! دستتون درد نکنه.', um: 'kheyli khoshmazas! dastetun dard nakone.', de: 'Sehr lecker! Danke für die Mühe.' },
      { id: 'd05-5', sprecher: 'Tante', stimme: 'dilara', fa: 'بازم می‌خوای؟', um: 'bâzam mikhâi?', de: 'Möchtest du noch mehr?' },
      { id: 'd05-6', sprecher: 'Sâm', stimme: 'farid', fa: 'آره، یه کم دیگه لطفاً. نون هم می‌خوام.', um: 'âre, ye kam dige lotfan. nun ham mikhâm.', de: 'Ja, noch ein bisschen, bitte. Brot möchte ich auch.' },
    ],
  },
  ausdruecke: [
    { id: 'l05-nushejan', fa: 'نوش جان!', um: 'nush-e jân!', de: 'Lass es dir schmecken!', tipp: 'Sagt man beim Essen und als Antwort, wenn sich jemand fürs Essen bedankt.' },
    { id: 'l05-khoshmaze', fa: 'خیلی خوشمزه‌ست!', um: 'kheyli khoshmazas!', de: 'Sehr lecker!', tipp: 'khoshmazas ist die gesprochene Kurzform von khoshmaze ast (ist lecker).' },
    { id: 'l05-bahbah', fa: 'به به!', um: 'bah bah!', de: 'Mmh, toll!', tipp: 'Ausruf der Freude, vor allem über gutes Essen.' },
    { id: 'l05-goshname', fa: 'گشنمه.', um: 'goshname.', de: 'Ich habe Hunger.' },
    { id: 'l05-bazam', fa: 'بازم می‌خوای؟', um: 'bâzam mikhâi?', de: 'Möchtest du noch mehr?', tipp: 'Diese Frage hörst du am Tisch sehr oft.' },
    { id: 'l05-yekamdige', fa: 'یه کم دیگه، لطفاً.', um: 'ye kam dige, lotfan.', de: 'Noch ein bisschen, bitte.' },
    { id: 'l05-ab', fa: 'آب می‌خوام، لطفاً.', um: 'âb mikhâm, lotfan.', de: 'Ich möchte Wasser, bitte.' },
    { id: 'l05-namak', fa: 'نمک رو می‌دی؟', um: 'namak-o midi?', de: 'Gibst du mir das Salz?', tipp: '-o hängt an dem, was man meint: namak-o = das Salz.' },
    { id: 'l05-nun', fa: 'نون', um: 'nun', de: 'Brot' },
    { id: 'l05-berenj', fa: 'برنج', um: 'berenj', de: 'Reis', tipp: 'Gekochter Reis heißt auch polo oder chelo.' },
  ],
  grammatik: [
    {
      titel: 'mikhâm, mikhâi …: ich möchte, du möchtest',
      text:
        'Die Endung zeigt, wer etwas tut: mikhâm (ich möchte), mikhâi (du möchtest), mikhâd (er/sie möchte), ' +
        'mikhâim (wir), mikhâin (ihr oder Sie), mikhân (sie). Diese Endungen -am, -i, -e/-d, -im, -in, -an gelten für fast alle Verben.',
    },
    {
      titel: '-o: den, die, das',
      text:
        'Meint man ein bestimmtes Ding, hängt man -o an (nach Vokal -ro): namak-o midi? (Gibst du mir das Salz?), châyi-ro mikhâm (Ich möchte den Tee).',
    },
  ],
  rollenspiel: {
    rolle: 'meine Tante (khâle), die für mich gekocht hat',
    szene: 'Wir sitzen beim Abendessen. Meine Tante hat Ghormeh Sabzi mit Reis gekocht und legt ständig nach.',
    aufgaben: ['Sag, dass es sehr lecker ist (kheyli khoshmazas)', 'Bitte um Wasser oder Brot', 'Nimm noch ein bisschen (ye kam dige)', 'Bedanke dich für das Essen (dastetun dard nakone)'],
  },
}
