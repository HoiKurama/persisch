import type { Lektion } from './typen.ts'

export const lektion31: Lektion = {
  id: 'l31',
  nr: 31,
  titel: 'Wie fühlst du dich?',
  kurz: 'Angst, Stress, Stolz und Langeweile in Worte fassen.',
  einleitung:
    'Müde und traurig kannst du schon sagen. Jetzt kommen die Gefühle dazu, über die man wirklich redet.',
  dialog: {
    szene: 'Sâm sitzt still auf dem Balkon, Minâ setzt sich dazu.',
    zeilen: [
      { id: 'd31-1', sprecher: 'Minâ', stimme: 'dilara', fa: 'چرا ساکتی؟', um: 'cherâ sâketi?', de: 'Warum bist du so still?' },
      { id: 'd31-2', sprecher: 'Sâm', stimme: 'farid', fa: 'یه کم استرس دارم. فردا امتحان دارم.', um: 'ye kam esteres dâram. fardâ emtehân dâram.', de: 'Ich bin etwas gestresst. Ich habe morgen eine Prüfung.' },
      { id: 'd31-3', sprecher: 'Minâ', stimme: 'dilara', fa: 'نترس، قبول می‌شی!', um: 'natars, ghabul mishi!', de: 'Keine Angst, du bestehst!' },
      { id: 'd31-4', sprecher: 'Sâm', stimme: 'farid', fa: 'آخه دفعه‌ی پیش رد شدم.', um: 'âkhe daf’e-ye pish rad shodam.', de: 'Na ja, letztes Mal bin ich durchgefallen.' },
      { id: 'd31-5', sprecher: 'Minâ', stimme: 'dilara', fa: 'خب که چی؟ من سه بار رد شدم!', um: 'khob ke chi? man se bâr rad shodam!', de: 'Na und? Ich bin dreimal durchgefallen!' },
      { id: 'd31-6', sprecher: 'Sâm', stimme: 'farid', fa: 'جدی؟ خیالم راحت شد!', um: 'jeddi? khiâlam râhat shod!', de: 'Echt? Da bin ich erleichtert!' },
      { id: 'd31-7', sprecher: 'Minâ', stimme: 'dilara', fa: 'من بهت افتخار می‌کنم. تو می‌تونی!', um: 'man behet eftekhâr mikonam. to mituni!', de: 'Ich bin stolz auf dich. Du schaffst das!' },
    ],
  },
  ausdruecke: [
    { id: 'l31-esteres', fa: 'استرس دارم.', um: 'esteres dâram.', de: 'Ich bin gestresst.' },
    { id: 'l31-mitarsam', fa: 'می‌ترسم.', um: 'mitarsam.', de: 'Ich habe Angst.' },
    { id: 'l31-asabani', fa: 'عصبانی‌ام.', um: 'asabâniam.', de: 'Ich bin wütend.' },
    { id: 'l31-hosele', fa: 'حوصله‌م سر رفته.', um: 'hoselam sar rafte.', de: 'Mir ist langweilig.', woertlich: 'Meine Geduld ist übergelaufen.' },
    { id: 'l31-khialam', fa: 'خیالم راحت شد.', um: 'khiâlam râhat shod.', de: 'Ich bin erleichtert.' },
    { id: 'l31-eftekhar', fa: 'بهت افتخار می‌کنم.', um: 'behet eftekhâr mikonam.', de: 'Ich bin stolz auf dich.' },
    { id: 'l31-taajob', fa: 'تعجب کردم.', um: 'ta’ajjob kardam.', de: 'Ich war überrascht.' },
    { id: 'l31-khejalat', fa: 'خجالت می‌کشم.', um: 'khejâlat mikesham.', de: 'Das ist mir peinlich.', tipp: 'Passt auch, wenn du dich noch nicht traust, Persisch zu sprechen.' },
    { id: 'l31-ghabul', fa: 'قبول شدم!', um: 'ghabul shodam!', de: 'Ich habe bestanden!', tipp: 'Durchgefallen: rad shodam.' },
    { id: 'l31-mituni', fa: 'تو می‌تونی!', um: 'to mituni!', de: 'Du schaffst das!' },
  ],
  grammatik: [
    {
      titel: 'Na ja, weil: âkhe',
      text:
        'Mit âkhe leitest du eine kleine Rechtfertigung ein: âkhe khastam (ich bin halt müde), âkhe vaght nadâram (ich habe eben keine Zeit).',
    },
    {
      titel: 'Gefühl oder Zustand?',
      text:
        'Vieles geht mit dâram (ich habe): esteres dâram. Anderes mit shodam (ich wurde): nârâhat shodam (ich wurde traurig), khoshhâl shodam (ich habe mich gefreut).',
    },
  ],
  rollenspiel: {
    rolle: 'meine Cousine Minâ, die merkt, dass mich etwas beschäftigt',
    szene: 'Ich habe morgen eine wichtige Prüfung und bin nervös.',
    aufgaben: ['Sag, wie du dich fühlst und warum', 'Erzähl, wie es letztes Mal war', 'Frag Minâ, wovor sie Angst hat (az chi mitarsi?)'],
  },
}
