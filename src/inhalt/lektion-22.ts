import type { Lektion } from './typen.ts'

export const lektion22: Lektion = {
  id: 'l22',
  nr: 22,
  titel: 'Menschen beschreiben',
  kurz: 'Wer ist das, wem sieht er ähnlich, wie ist sie?',
  einleitung:
    'Bei Familienfeiern sind viele Gesichter neu, und über alle wird geredet. Sâm fragt Minâ leise aus.',
  dialog: {
    szene: 'Eine große Familienfeier, das Wohnzimmer ist voll.',
    zeilen: [
      { id: 'd22-1', sprecher: 'Sâm', stimme: 'farid', fa: 'مینا، اون خانمه کیه؟', um: 'Minâ, un khânume kiye?', de: 'Minâ, wer ist die Frau da?' },
      { id: 'd22-2', sprecher: 'Minâ', stimme: 'dilara', fa: 'کدوم؟ اون که موهاش بلنده؟', um: 'kodum? un ke muhâsh boland-e?', de: 'Welche? Die mit den langen Haaren?' },
      { id: 'd22-3', sprecher: 'Sâm', stimme: 'farid', fa: 'نه، اون که عینک داره.', um: 'na, un ke eynak dâre.', de: 'Nein, die mit der Brille.' },
      { id: 'd22-4', sprecher: 'Minâ', stimme: 'dilara', fa: 'اون زن‌دایی منه. خیلی مهربونه.', um: 'un zan-dâyi-ye man-e. kheyli mehrabun-e.', de: 'Das ist die Frau meines Onkels. Sie ist sehr lieb.' },
      { id: 'd22-5', sprecher: 'Sâm', stimme: 'farid', fa: 'پسرش شبیه توئه!', um: 'pesaresh shabih-e to-e!', de: 'Ihr Sohn sieht dir ähnlich!' },
      { id: 'd22-6', sprecher: 'Minâ', stimme: 'dilara', fa: 'همه همین رو می‌گن! بیا، معرفیت کنم.', um: 'hame hamin-o migan! biâ, mo’arrefit konam.', de: 'Das sagen alle! Komm, ich stelle dich vor.' },
    ],
  },
  ausdruecke: [
    { id: 'l22-unkiye', fa: 'اون کیه؟', um: 'un kiye?', de: 'Wer ist das da?' },
    { id: 'l22-mehrabune', fa: 'خیلی مهربونه.', um: 'kheyli mehrabun-e.', de: 'Er ist sehr lieb. / Sie ist sehr lieb.' },
    { id: 'l22-ghadesh', fa: 'قدش بلنده.', um: 'ghadesh boland-e.', de: 'Er ist groß. / Sie ist groß.', woertlich: 'Seine Größe ist hoch.' },
    { id: 'l22-eynak', fa: 'اون که عینک داره', um: 'un ke eynak dâre', de: 'der mit der Brille / die mit der Brille' },
    { id: 'l22-shabih', fa: 'شبیه مامانتی.', um: 'shabih-e mâmâneti.', de: 'Du siehst deiner Mama ähnlich.' },
    { id: 'l22-bozorgshodi', fa: 'چقدر بزرگ شدی!', um: 'cheghadr bozorg shodi!', de: 'Wie groß du geworden bist!', tipp: 'Das wirst du von Verwandten garantiert hören.' },
    { id: 'l22-bamaze', fa: 'خیلی بامزه‌ست.', um: 'kheyli bâmazas.', de: 'Er ist sehr lustig. / Sie ist sehr lustig.' },
    { id: 'l22-javunpir', fa: 'جوون، پیر', um: 'javun, pir', de: 'jung, alt' },
    { id: 'l22-ezdevaj', fa: 'ازدواج کرده.', um: 'ezdevâj karde.', de: 'Er ist verheiratet. / Sie ist verheiratet.' },
    { id: 'l22-moarefi', fa: 'دوستم رو معرفی می‌کنم.', um: 'dustam-o mo’arrefi mikonam.', de: 'Ich stelle meinen Freund vor.' },
  ],
  grammatik: [
    {
      titel: 'der, die: ke',
      text:
        'un ke eynak dâre = der oder die, der eine Brille hat. Mit un ke … beschreibst du jeden, dessen Namen du nicht kennst.',
    },
    {
      titel: 'Ist geworden, hat gemacht',
      text:
        'bozorg shodi (du bist groß geworden). Für ein Ergebnis, das noch gilt, hörst du die Form auf -e: ezdevâj karde (ist verheiratet), rafte (ist weg), umade (ist da).',
    },
  ],
  rollenspiel: {
    rolle: 'meine Cousine Minâ, die auf der Feier alle kennt',
    szene: 'Ich kenne viele Gäste nicht und frage Minâ aus.',
    aufgaben: ['Frag nach zwei Personen (un ke …)', 'Beschreib jemanden (ghadesh, muhâsh, eynak)', 'Sag, wem jemand ähnlich sieht (shabih-e)'],
  },
}
