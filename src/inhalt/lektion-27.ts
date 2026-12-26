import type { Lektion } from './typen.ts'

export const lektion27: Lektion = {
  id: 'l27',
  nr: 27,
  titel: 'Kleidung und Aussehen',
  kurz: 'Über Kleidung reden, Komplimente machen, vor dem Einkauf anprobieren.',
  einleitung:
    'Vor einer Feier ist Kleidung ein großes Thema. Sâm fragt lieber Minâ um Rat.',
  dialog: {
    szene: 'Eine Stunde vor der Familienfeier steht Sâm ratlos vor dem Koffer.',
    zeilen: [
      { id: 'd27-1', sprecher: 'Sâm', stimme: 'farid', fa: 'مینا، برای مهمونی چی بپوشم؟', um: 'Minâ, barâ-ye mehmuni chi bepusham?', de: 'Minâ, was soll ich zur Feier anziehen?' },
      { id: 'd27-2', sprecher: 'Minâ', stimme: 'dilara', fa: 'این پیرهن آبی رو بپوش. خیلی بهت میاد!', um: 'in pirhan-e âbi-ro bepush. kheyli behet miâd!', de: 'Zieh dieses blaue Hemd an. Es steht dir sehr gut!' },
      { id: 'd27-3', sprecher: 'Sâm', stimme: 'farid', fa: 'یه کم تنگ نیست؟', um: 'ye kam tang nist?', de: 'Ist es nicht etwas eng?' },
      { id: 'd27-4', sprecher: 'Minâ', stimme: 'dilara', fa: 'نه، اندازه‌ته.', um: 'na, andâzate.', de: 'Nein, es passt dir.' },
      { id: 'd27-5', sprecher: 'Sâm', stimme: 'farid', fa: 'شلوارم چی؟ اینو بپوشم یا اون سیاهه رو؟', um: 'shalvâram chi? in-o bepusham yâ un siâhe-ro?', de: 'Und die Hose? Soll ich die hier anziehen oder die schwarze?' },
      { id: 'd27-6', sprecher: 'Minâ', stimme: 'dilara', fa: 'سیاهه رو. کفشاتم تمیز کن!', um: 'siâhe-ro. kafshâtam tamiz kon!', de: 'Die schwarze. Und putz deine Schuhe!' },
      { id: 'd27-7', sprecher: 'Sâm', stimme: 'farid', fa: 'چشم! دیگه چی؟', um: 'chashm! dige chi?', de: 'Mach ich! Was noch?' },
    ],
  },
  ausdruecke: [
    { id: 'l27-bepusham', fa: 'چی بپوشم؟', um: 'chi bepusham?', de: 'Was soll ich anziehen?' },
    { id: 'l27-pirhan', fa: 'پیرهن، شلوار، کفش', um: 'pirhan, shalvâr, kafsh', de: 'Hemd, Hose, Schuhe', tipp: 'pirhan kann auch „Kleid“ heißen.' },
    { id: 'l27-behetmiad', fa: 'خیلی بهت میاد!', um: 'kheyli behet miâd!', de: 'Das steht dir sehr gut!', woertlich: 'Es kommt sehr zu dir.', tipp: 'Zu Älteren: kheyli behetun miâd!' },
    { id: 'l27-bozorge', fa: 'برام بزرگه.', um: 'barâm bozorg-e.', de: 'Es ist mir zu groß.' },
    { id: 'l27-tange', fa: 'یه کم تنگه.', um: 'ye kam tang-e.', de: 'Es ist etwas eng.' },
    { id: 'l27-emtehan', fa: 'می‌تونم امتحانش کنم؟', um: 'mitunam emtehânesh konam?', de: 'Kann ich es anprobieren?', tipp: 'emtehân kennst du schon als „Prüfung“. Hier heißt es „ausprobieren“.' },
    { id: 'l27-kapshen', fa: 'کاپشنت رو بپوش، سرده!', um: 'kâpshenet-o bepush, sard-e!', de: 'Zieh deine Jacke an, es ist kalt!' },
    { id: 'l27-darbiaram', fa: 'کفشام رو در بیارم؟', um: 'kafshâm-o dar biâram?', de: 'Soll ich die Schuhe ausziehen?', tipp: 'In iranischen Wohnungen zieht man die Schuhe meistens aus.' },
    { id: 'l27-taze', fa: 'تازه خریدمش.', um: 'tâze kharidamesh.', de: 'Ich habe es gerade neu gekauft.' },
    { id: 'l27-mobarake', fa: 'مبارکه!', um: 'mobârak-e!', de: 'Glückwunsch dazu!', tipp: 'Sagt man, wenn jemand etwas Neues hat, zum Beispiel neue Schuhe.' },
  ],
  grammatik: [
    {
      titel: 'An und aus',
      text:
        'pushidan heißt anziehen: mipusham (ich ziehe an). dar âvordan heißt ausziehen: dar miâram (ich ziehe aus).',
    },
    {
      titel: 'Mir, dir, ihm',
      text:
        'be (zu) mit Endung: behem (mir), behet (dir), behesh (ihm oder ihr), behetun (Ihnen oder euch). behesh miâd heißt „es steht ihm“.',
    },
  ],
  rollenspiel: {
    rolle: 'meine Cousine Minâ, die sich gut mit Kleidung auskennt',
    szene: 'Gleich ist eine Familienfeier und ich weiß nicht, was ich anziehen soll.',
    aufgaben: ['Frag, was du anziehen sollst', 'Sag, dass etwas zu groß oder zu eng ist', 'Mach Minâ ein Kompliment (behet miâd)'],
  },
}
