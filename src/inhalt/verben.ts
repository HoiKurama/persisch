// Verb-Trainer: die häufigsten Verben in Gegenwart und Vergangenheit, je sechs Personen.
// Die Formen entstehen aus Stamm + Endung, nur Abweichungen stehen einzeln da. Tondateien: v-<verb>-<zeit><person>.

export type Zeit = 'jetzt' | 'frueher'

export interface VerbForm {
  id: string
  zeit: Zeit
  fa: string
  um: string
  de: string
}

export interface Verb {
  id: string
  de: string
  formen: VerbForm[]
}

const PERSON = [
  { um: 'man', fa: 'من', de: 'ich' },
  { um: 'to', fa: 'تو', de: 'du' },
  { um: 'un', fa: 'اون', de: 'er/sie' },
  { um: 'mâ', fa: 'ما', de: 'wir' },
  { um: 'shomâ', fa: 'شما', de: 'ihr/Sie' },
  { um: 'unâ', fa: 'اونا', de: 'sie (alle)' },
]
const HABEN = ['habe', 'hast', 'hat', 'haben', 'habt', 'haben']
const SEIN = ['bin', 'bist', 'ist', 'sind', 'seid', 'sind']

interface Bau {
  id: string
  de: string
  /** Stamm der Gegenwart: Umschrift, Schrift, Form für er/sie */
  jetzt: [um: string, fa: string, er: [um: string, fa: string]]
  frueher: [um: string, fa: string]
  deJetzt: string
  /** Partizip mit „haben“ oder „sein“ oder sechs fertige Formen */
  deFrueher: ['haben' | 'sein', string] | string
}

function baue(b: Bau): Verb {
  const endungUm = ['am', 'i', '', 'im', 'in', 'an']
  const endungFa = ['م', 'ی', '', 'یم', 'ین', 'ن']
  const [jUm, jFa, er] = b.jetzt
  // Endet der Stamm auf â (miâ-, mikhâ-), fällt das a der Endung weg: mikhâm, mikhân
  const nachVokal = jUm.endsWith('â')
  const deJetzt = b.deJetzt.split(' ')
  const deFrueher =
    typeof b.deFrueher === 'string' ? b.deFrueher.split(' ') : (b.deFrueher[0] === 'sein' ? SEIN : HABEN).map((h) => `${h} ${b.deFrueher[1]}`)
  const form = (zeit: Zeit, i: number, um: string, fa: string, de: string): VerbForm => ({
    id: `v-${b.id}-${zeit === 'jetzt' ? 'j' : 'f'}${i + 1}`,
    zeit,
    um: `${PERSON[i].um} ${um}`,
    fa: `${PERSON[i].fa} ${fa}`,
    de: `${PERSON[i].de} ${de}`,
  })
  return {
    id: b.id,
    de: b.de,
    formen: [
      ...PERSON.map((_, i) =>
        i === 2
          ? form('jetzt', i, er[0], er[1], deJetzt[i])
          : form('jetzt', i, jUm + (nachVokal ? endungUm[i].replace('a', '') : endungUm[i]), jFa + endungFa[i], deJetzt[i]),
      ),
      ...PERSON.map((_, i) => form('frueher', i, b.frueher[0] + endungUm[i], b.frueher[1] + endungFa[i], deFrueher[i])),
    ],
  }
}

export const VERBEN: Verb[] = [
  { id: 'raftan', de: 'gehen', jetzt: ['mir', 'می‌ر', ['mire', 'می‌ره']], frueher: ['raft', 'رفت'], deJetzt: 'gehe gehst geht gehen geht gehen', deFrueher: ['sein', 'gegangen'] },
  { id: 'umadan', de: 'kommen', jetzt: ['miâ', 'میا', ['miâd', 'میاد']], frueher: ['umad', 'اومد'], deJetzt: 'komme kommst kommt kommen kommt kommen', deFrueher: ['sein', 'gekommen'] },
  { id: 'budan', de: 'sein', jetzt: ['hast', 'هست', ['hast', 'هست']], frueher: ['bud', 'بود'], deJetzt: 'bin bist ist sind seid sind', deFrueher: 'war warst war waren wart waren' },
  { id: 'dashtan', de: 'haben', jetzt: ['dâr', 'دار', ['dâre', 'داره']], frueher: ['dâsht', 'داشت'], deJetzt: 'habe hast hat haben habt haben', deFrueher: 'hatte hattest hatte hatten hattet hatten' },
  { id: 'kardan', de: 'machen', jetzt: ['mikon', 'می‌کن', ['mikone', 'می‌کنه']], frueher: ['kard', 'کرد'], deJetzt: 'mache machst macht machen macht machen', deFrueher: ['haben', 'gemacht'] },
  { id: 'khastan', de: 'wollen', jetzt: ['mikhâ', 'می‌خوا', ['mikhâd', 'می‌خواد']], frueher: ['mikhâst', 'می‌خواست'], deJetzt: 'will willst will wollen wollt wollen', deFrueher: 'wollte wolltest wollte wollten wolltet wollten' },
  { id: 'tunestan', de: 'können', jetzt: ['mitun', 'می‌تون', ['mitune', 'می‌تونه']], frueher: ['tunest', 'تونست'], deJetzt: 'kann kannst kann können könnt können', deFrueher: 'konnte konntest konnte konnten konntet konnten' },
  { id: 'khordan', de: 'essen, trinken', jetzt: ['mikhor', 'می‌خور', ['mikhore', 'می‌خوره']], frueher: ['khord', 'خورد'], deJetzt: 'esse isst isst essen esst essen', deFrueher: ['haben', 'gegessen'] },
  { id: 'didan', de: 'sehen', jetzt: ['mibin', 'می‌بین', ['mibine', 'می‌بینه']], frueher: ['did', 'دید'], deJetzt: 'sehe siehst sieht sehen seht sehen', deFrueher: ['haben', 'gesehen'] },
  { id: 'goftan', de: 'sagen', jetzt: ['mig', 'می‌گ', ['mige', 'می‌گه']], frueher: ['goft', 'گفت'], deJetzt: 'sage sagst sagt sagen sagt sagen', deFrueher: ['haben', 'gesagt'] },
  { id: 'dadan', de: 'geben', jetzt: ['mid', 'می‌د', ['mide', 'می‌ده']], frueher: ['dâd', 'داد'], deJetzt: 'gebe gibst gibt geben gebt geben', deFrueher: ['haben', 'gegeben'] },
  { id: 'kharidan', de: 'kaufen', jetzt: ['mikhar', 'می‌خر', ['mikhare', 'می‌خره']], frueher: ['kharid', 'خرید'], deJetzt: 'kaufe kaufst kauft kaufen kauft kaufen', deFrueher: ['haben', 'gekauft'] },
].map((b) => baue(b as Bau))
