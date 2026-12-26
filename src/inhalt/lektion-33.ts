import type { Lektion } from './typen.ts'

export const lektion33: Lektion = {
  id: 'l33',
  nr: 33,
  titel: 'Musik und Filme',
  kurz: 'Über Lieder und Filme reden und auf der Feier mittanzen.',
  einleitung:
    'Auf jeder iranischen Feier läuft Musik, und irgendwann ziehen sie dich auf die Tanzfläche.',
  dialog: {
    szene: 'Minâ macht im Wohnzimmer Musik an.',
    zeilen: [
      { id: 'd33-1', sprecher: 'Minâ', stimme: 'dilara', fa: 'این آهنگ رو شنیدی؟', um: 'in âhang-o shenidi?', de: 'Kennst du dieses Lied?' },
      { id: 'd33-2', sprecher: 'Sâm', stimme: 'farid', fa: 'نه، کی می‌خونه؟', um: 'na, ki mikhune?', de: 'Nein, wer singt das?' },
      { id: 'd33-3', sprecher: 'Minâ', stimme: 'dilara', fa: 'یه خواننده‌ی قدیمی. مامانم عاشقشه.', um: 'ye khânande-ye ghadimi. mâmânam âsheghesh-e.', de: 'Eine Sängerin von früher. Meine Mama liebt sie.' },
      { id: 'd33-4', sprecher: 'Sâm', stimme: 'farid', fa: 'صداش خیلی قشنگه. درباره‌ی چیه؟', um: 'sedâsh kheyli ghashang-e. darbâre-ye chiye?', de: 'Ihre Stimme ist sehr schön. Worum geht es?' },
      { id: 'd33-5', sprecher: 'Minâ', stimme: 'dilara', fa: 'درباره‌ی عشق، مثل همیشه!', um: 'darbâre-ye eshgh, mesl-e hamishe!', de: 'Um Liebe, wie immer!' },
      { id: 'd33-6', sprecher: 'Sâm', stimme: 'farid', fa: 'متنش رو برام می‌فرستی؟', um: 'matnesh-o barâm miferesti?', de: 'Schickst du mir den Text?' },
      { id: 'd33-7', sprecher: 'Minâ', stimme: 'dilara', fa: 'حتماً! پاشو، حالا برقصیم!', um: 'hatman! pâsho, hâlâ beraghsim!', de: 'Klar! Steh auf, jetzt tanzen wir!' },
    ],
  },
  ausdruecke: [
    { id: 'l33-shenidi', fa: 'این آهنگ رو شنیدی؟', um: 'in âhang-o shenidi?', de: 'Kennst du dieses Lied?', woertlich: 'Hast du dieses Lied gehört?' },
    { id: 'l33-kimikhune', fa: 'کی می‌خونه؟', um: 'ki mikhune?', de: 'Wer singt das?' },
    { id: 'l33-darbare', fa: 'درباره‌ی چیه؟', um: 'darbâre-ye chiye?', de: 'Worum geht es?' },
    { id: 'l33-khosham', fa: 'از این خوشم میاد.', um: 'az in khosham miâd.', de: 'Das gefällt mir.' },
    { id: 'l33-asheghesham', fa: 'عاشقشم!', um: 'âsheghesham!', de: 'Ich liebe es!' },
    { id: 'l33-ziadkon', fa: 'صداش رو زیاد کن!', um: 'sedâsh-o ziâd kon!', de: 'Mach lauter!', tipp: 'Leiser: sedâsh-o kam kon!' },
    { id: 'l33-film', fa: 'بیا فیلم ببینیم.', um: 'biâ film bebinim.', de: 'Komm, wir schauen einen Film.' },
    { id: 'l33-zirnevis', fa: 'زیرنویس داره؟', um: 'zirnevis dâre?', de: 'Gibt es Untertitel?' },
    { id: 'l33-beraghsim', fa: 'بیا برقصیم!', um: 'biâ beraghsim!', de: 'Komm, wir tanzen!' },
    { id: 'l33-raghsbalad', fa: 'بلد نیستم برقصم.', um: 'balad nistam beraghsam.', de: 'Ich kann nicht tanzen.', tipp: 'Die Ausrede zählt selten. Alle tanzen mit.' },
  ],
  grammatik: [
    {
      titel: 'Mir gefällt’s: khosham miâd',
      text:
        'az … khosham miâd heißt „… gefällt mir“, verneint khosham nemiâd. Du fragst: az in khoshet miâd? (Gefällt dir das?).',
    },
    {
      titel: 'Ein Wort, drei Bedeutungen',
      text:
        'khundan heißt singen, lesen und lernen: âhang mikhunam (ich singe ein Lied), ketâb mikhunam (ich lese ein Buch), dars mikhunam (ich lerne).',
    },
  ],
  rollenspiel: {
    rolle: 'meine Cousine Minâ, die mir ihre Lieblingsmusik zeigt',
    szene: 'Minâ und ich hören zusammen Musik.',
    aufgaben: ['Frag, wer singt und worum es geht', 'Sag, was dir gefällt und was nicht', 'Erzähl von einem Lied oder Film, den du magst'],
  },
}
