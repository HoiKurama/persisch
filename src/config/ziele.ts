import type { Tagesziel } from '../logic/sitzung'

export const ZIEL_OPTIONEN: { wert: Tagesziel; text: string; unter: string }[] = [
  { wert: 5, text: '5 Min.', unter: 'kurz, z. B. im Bus' },
  { wert: 15, text: '15 Min.', unter: 'eine halbe Lektion plus Wiederholen' },
  { wert: 30, text: '30 Min.', unter: 'eine ganze Lektion' },
]
