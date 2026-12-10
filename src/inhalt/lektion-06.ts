import type { Lektion } from './typen.ts'

export const lektion06: Lektion = {
  id: 'l06',
  nr: 6,
  titel: 'Zahlen, Alter, Uhrzeit',
  kurz: 'Von 1 bis 100, wie alt jemand ist und wie spät es ist.',
  einleitung:
    'Mit Zahlen fragst du nach dem Alter, nach der Uhrzeit und wie viel etwas kostet. Sâm verabredet sich mit seiner Cousine Minâ.',
  dialog: {
    szene: 'Minâ muss gleich los.',
    zeilen: [
      { id: 'd06-1', sprecher: 'Minâ', stimme: 'dilara', fa: 'سام، ساعت چنده؟', um: 'Sâm, sâ’at chande?', de: 'Sâm, wie spät ist es?' },
      { id: 'd06-2', sprecher: 'Sâm', stimme: 'farid', fa: 'الان ساعت پنجه.', um: 'alân sâ’at panj-e.', de: 'Es ist jetzt fünf Uhr.' },
      { id: 'd06-3', sprecher: 'Minâ', stimme: 'dilara', fa: 'وای! ساعت هفت و نیم کلاس زبان دارم.', um: 'vây! sâ’at haft o nim kelâs-e zabân dâram.', de: 'Oh! Um halb acht habe ich Sprachkurs.' },
      { id: 'd06-4', sprecher: 'Sâm', stimme: 'farid', fa: 'باشه. فردا ساعت ده می‌بینمت؟', um: 'bâshe. fardâ sâ’at dah mibinamet?', de: 'Okay. Sehen wir uns morgen um zehn?' },
      { id: 'd06-5', sprecher: 'Minâ', stimme: 'dilara', fa: 'آره! مامان‌بزرگ هم میاد. می‌دونی چند سالشه؟', um: 'âre! mâmân-bozorg ham miâd. miduni chand sâleshe?', de: 'Ja! Oma kommt auch. Weißt du, wie alt sie ist?' },
      { id: 'd06-6', sprecher: 'Sâm', stimme: 'farid', fa: 'نه. چند سالشه؟', um: 'na. chand sâleshe?', de: 'Nein. Wie alt ist sie?' },
      { id: 'd06-7', sprecher: 'Minâ', stimme: 'dilara', fa: 'هشتاد و دو سالشه!', um: 'hashtâd o do sâleshe!', de: 'Sie ist zweiundachtzig!' },
    ],
  },
  ausdruecke: [
    { id: 'l06-eins', fa: 'یک، دو، سه، چهار، پنج', um: 'yek, do, se, chahâr, panj', de: 'eins, zwei, drei, vier, fünf', tipp: 'Vor einem Wort wird yek oft zu ye: ye kam (ein bisschen).' },
    { id: 'l06-sechs', fa: 'شش، هفت، هشت، نه، ده', um: 'shish, haft, hasht, noh, dah', de: 'sechs, sieben, acht, neun, zehn', tipp: 'Sechs schreibt man shesh, gesprochen wird meist shish.', tts: 'شیش، هفت، هشت، نه، ده' },
    { id: 'l06-zehner', fa: 'بیست، سی، چهل، پنجاه، صد', um: 'bist, si, chehel, panjâ, sad', de: 'zwanzig, dreißig, vierzig, fünfzig, hundert', tts: 'بیست، سی، چهل، پنجا، صد' },
    { id: 'l06-bistopanj', fa: 'بیست و پنج', um: 'bist o panj', de: 'fünfundzwanzig', woertlich: 'zwanzig und fünf', tipp: 'Andersherum als im Deutschen: erst die Zehner, dann o (und), dann die Einer.' },
    { id: 'l06-chandsaletune', fa: 'شما چند سالتونه؟', um: 'shomâ chand sâletune?', de: 'Wie alt sind Sie?', tipp: 'Die höfliche Form für Ältere. Zu Gleichaltrigen: chand sâlete?' },
    { id: 'l06-saat', fa: 'ساعت چنده؟', um: 'sâ’at chande?', de: 'Wie spät ist es?' },
    { id: 'l06-panje', fa: 'الان ساعت پنجه.', um: 'alân sâ’at panj-e.', de: 'Es ist jetzt fünf Uhr.' },
    { id: 'l06-haftonim', fa: 'ساعت هفت و نیم', um: 'sâ’at haft o nim', de: 'um halb acht (7:30)', woertlich: 'sieben und halb', tipp: 'Achtung: haft o nim ist 7:30, also halb acht, nicht halb sieben.' },
    { id: 'l06-chandta', fa: 'چند تا؟', um: 'chand tâ?', de: 'Wie viele?', tipp: 'Beim Zählen steht oft tâ dazwischen: do tâ châyi (zwei Tee).' },
    { id: 'l06-farda', fa: 'فردا ساعت ده می‌بینمت.', um: 'fardâ sâ’at dah mibinamet.', de: 'Wir sehen uns morgen um zehn.', woertlich: 'Morgen um zehn sehe ich dich.' },
  ],
  grammatik: [
    {
      titel: 'Zahlen zusammensetzen',
      text:
        'Zehner zuerst, dann o (und), dann die Einer: bist o yek (21), si o panj (35), hashtâd o do (82). ' +
        'Die 17 kennst du schon: hivdah. Nach der Zahl steht das Ding in der Einzahl: se tâ barâdar (drei Brüder).',
    },
    {
      titel: 'Alter und Uhrzeit',
      text:
        'Alter: chand sâlete? (du), chand sâletune? (Sie), chand sâleshe? (er/sie). Antwort: hivdah sâlame (ich bin 17). ' +
        'Uhrzeit: sâ’at + Zahl. o nim heißt „und eine halbe“: dah o nim ist 10:30.',
    },
  ],
  rollenspiel: {
    rolle: 'meine Cousine Minâ',
    szene: 'Wir verabreden uns für morgen und reden darüber, wie alt die Leute in unserer Familie sind.',
    aufgaben: ['Frag, wie spät es ist', 'Verabrede dich für eine Uhrzeit morgen', 'Frag nach dem Alter von jemandem aus der Familie', 'Sag, wie alt du bist'],
  },
}
