import type { Lektion } from './typen.ts'

export const lektion19: Lektion = {
  id: 'l19',
  nr: 19,
  titel: 'Kochen mit Oma',
  kurz: 'Anweisungen in der Küche verstehen und mithelfen.',
  einleitung:
    'In der Küche hörst du viele Aufforderungen. Oma und Sâm kochen zereshk-polo, Reis mit Berberitzen.',
  dialog: {
    szene: 'Oma bindet Sâm eine Schürze um.',
    zeilen: [
      { id: 'd19-1', sprecher: 'Oma', stimme: 'dilara', fa: 'بیا با هم زرشک‌پلو درست کنیم.', um: 'biâ bâ ham zereshk-polo dorost konim.', de: 'Komm, wir kochen zusammen Zereshk-Polo.' },
      { id: 'd19-2', sprecher: 'Sâm', stimme: 'farid', fa: 'باشه! اول چی کار کنم؟', um: 'bâshe! avval chi kâr konam?', de: 'Okay! Was soll ich zuerst machen?' },
      { id: 'd19-3', sprecher: 'Oma', stimme: 'dilara', fa: 'اول برنج رو بشور، بعد پیاز رو خرد کن.', um: 'avval berenj-o beshur, ba’d piâz-o khurd kon.', de: 'Wasch zuerst den Reis, dann schneide die Zwiebel klein.' },
      { id: 'd19-4', sprecher: 'Sâm', stimme: 'farid', fa: 'این‌قدر نمک بسه؟', um: 'inghadr namak bas-e?', de: 'Reicht so viel Salz?' },
      { id: 'd19-5', sprecher: 'Oma', stimme: 'dilara', fa: 'یه کم دیگه بریز. حالا هم بزن.', um: 'ye kam dige beriz. hâlâ ham bezan.', de: 'Gib noch ein bisschen dazu. Jetzt rühr um.' },
      { id: 'd19-6', sprecher: 'Sâm', stimme: 'farid', fa: 'چقدر باید صبر کنیم؟', um: 'cheghadr bâyad sabr konim?', de: 'Wie lange müssen wir warten?' },
      { id: 'd19-7', sprecher: 'Oma', stimme: 'dilara', fa: 'نیم ساعت. مواظب باش، داغه!', um: 'nim sâ’at. movâzeb bâsh, dâgh-e!', de: 'Eine halbe Stunde. Pass auf, es ist heiß!' },
    ],
  },
  ausdruecke: [
    { id: 'l19-chikarkonam', fa: 'چی کار کنم؟', um: 'chi kâr konam?', de: 'Was soll ich machen?' },
    { id: 'l19-beshur', fa: 'برنج رو بشور.', um: 'berenj-o beshur.', de: 'Wasch den Reis.' },
    { id: 'l19-khurdkon', fa: 'پیاز رو خرد کن.', um: 'piâz-o khurd kon.', de: 'Schneide die Zwiebel klein.' },
    { id: 'l19-beriz', fa: 'یه کم نمک بریز.', um: 'ye kam namak beriz.', de: 'Gib ein bisschen Salz dazu.' },
    { id: 'l19-hambezan', fa: 'هم بزن.', um: 'ham bezan.', de: 'Rühr um.' },
    { id: 'l19-base', fa: 'بسه، مرسی.', um: 'bas-e, mersi.', de: 'Das reicht, danke.' },
    { id: 'l19-sabrkon', fa: 'یه کم صبر کن.', um: 'ye kam sabr kon.', de: 'Warte ein bisschen.' },
    { id: 'l19-daghe', fa: 'مواظب باش، داغه!', um: 'movâzeb bâsh, dâgh-e!', de: 'Pass auf, es ist heiß!' },
    { id: 'l19-ghashogh', fa: 'اون قاشق رو بده.', um: 'un ghâshogh-o bede.', de: 'Gib mir den Löffel da.' },
    { id: 'l19-yadbedin', fa: 'به من یاد بدین!', um: 'be man yâd bedin!', de: 'Bringen Sie es mir bei!', tipp: 'Zu Gleichaltrigen: be man yâd bede!' },
  ],
  grammatik: [
    {
      titel: 'Jemanden auffordern',
      text:
        'be- vor den Stamm: beshur (wasch), beriz (gieß, streu), bede (gib). Verneint mit na-: nariz! (nicht reinschütten). Unregelmäßig sind boro (geh) und biâ (komm).',
    },
    {
      titel: 'Höflich auffordern',
      text:
        'Mit -in wird es höflich oder gilt für mehrere: beshurin, berin, biâyin. Oma sagt zu dir beshur, du sagst zu Oma befarmâyin oder bedin.',
    },
  ],
  rollenspiel: {
    rolle: 'meine Oma (mâmân-bozorg), die mir ein Rezept beibringt',
    szene: 'Wir stehen in der Küche und kochen zusammen.',
    aufgaben: ['Biete deine Hilfe an und frag, was du tun sollst', 'Führ zwei Anweisungen aus und sag, was du machst', 'Frag, ob das Salz reicht', 'Frag, wie lange es dauert'],
  },
}
