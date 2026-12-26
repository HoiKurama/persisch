import type { Lektion } from './typen.ts'

export const lektion20: Lektion = {
  id: 'l20',
  nr: 20,
  titel: 'Gesundheit',
  kurz: 'Sagen, was wehtut, und verstehen, wenn sich jemand sorgt.',
  einleitung:
    'Bist du krank, kümmert sich die ganze Familie. Sâm fühlt sich nicht gut, und die Tante merkt es sofort.',
  dialog: {
    szene: 'Sâm sitzt blass am Frühstückstisch.',
    zeilen: [
      { id: 'd20-1', sprecher: 'Tante', stimme: 'dilara', fa: 'چی شده عزیزم؟ رنگت پریده!', um: 'chi shode azizam? ranget paride!', de: 'Was ist los, mein Schatz? Du bist ganz blass!' },
      { id: 'd20-2', sprecher: 'Sâm', stimme: 'farid', fa: 'حالم خوب نیست. سرم درد می‌کنه.', um: 'hâlam khub nist. saram dard mikone.', de: 'Mir geht es nicht gut. Mein Kopf tut weh.' },
      { id: 'd20-3', sprecher: 'Tante', stimme: 'dilara', fa: 'تب داری؟', um: 'tab dâri?', de: 'Hast du Fieber?' },
      { id: 'd20-4', sprecher: 'Sâm', stimme: 'farid', fa: 'آره، از دیروز. گلوم هم درد می‌کنه.', um: 'âre, az diruz. galum ham dard mikone.', de: 'Ja, seit gestern. Mein Hals tut auch weh.' },
      { id: 'd20-5', sprecher: 'Tante', stimme: 'dilara', fa: 'باید استراحت کنی. برات سوپ درست می‌کنم.', um: 'bâyad esterâhat koni. barât sup dorost mikonam.', de: 'Du musst dich ausruhen. Ich koche dir eine Suppe.' },
      { id: 'd20-6', sprecher: 'Sâm', stimme: 'farid', fa: 'نگران نباشین، چیزی نیست.', um: 'negarân nabâshin, chizi nist.', de: 'Machen Sie sich keine Sorgen, es ist nichts.' },
      { id: 'd20-7', sprecher: 'Tante', stimme: 'dilara', fa: 'اگه بهتر نشدی، می‌ریم دکتر.', um: 'age behtar nashodi, mirim doktor.', de: 'Wenn es nicht besser wird, gehen wir zum Arzt.' },
    ],
  },
  ausdruecke: [
    { id: 'l20-halam', fa: 'حالم خوب نیست.', um: 'hâlam khub nist.', de: 'Mir geht es nicht gut.' },
    { id: 'l20-saram', fa: 'سرم درد می‌کنه.', um: 'saram dard mikone.', de: 'Mein Kopf tut weh.' },
    { id: 'l20-delam', fa: 'دلم درد می‌کنه.', um: 'delam dard mikone.', de: 'Mein Bauch tut weh.', tipp: 'del ist das Herz der Gefühle, im Körper aber der Bauch.' },
    { id: 'l20-tab', fa: 'تب دارم.', um: 'tab dâram.', de: 'Ich habe Fieber.' },
    { id: 'l20-esterahat', fa: 'باید استراحت کنم.', um: 'bâyad esterâhat konam.', de: 'Ich muss mich ausruhen.' },
    { id: 'l20-doktor', fa: 'باید برم دکتر.', um: 'bâyad beram doktor.', de: 'Ich muss zum Arzt.' },
    { id: 'l20-daru', fa: 'دارو خوردم.', um: 'dâru khordam.', de: 'Ich habe Medizin genommen.', woertlich: 'Ich habe Medizin gegessen.' },
    { id: 'l20-behtaram', fa: 'الان بهترم.', um: 'alân behtaram.', de: 'Mir geht es jetzt besser.' },
    { id: 'l20-negaran', fa: 'نگران نباش!', um: 'negarân nabâsh!', de: 'Mach dir keine Sorgen!', tipp: 'Zu Älteren: negarân nabâshin!' },
    { id: 'l20-hasasiyat', fa: 'من به آجیل حساسیت دارم.', um: 'man be âjil hassâsiyat dâram.', de: 'Ich bin gegen Nüsse allergisch.', tipp: 'Tausch das Wort âjil aus: shir (Milch), mâhi (Fisch).' },
  ],
  grammatik: [
    {
      titel: 'Was tut weh?',
      text:
        'Körperteil + Endung + dard mikone: saram (mein Kopf), galum (mein Hals), dandunam (mein Zahn), pâm (mein Bein). Frage: kojât dard mikone? (Wo tut es dir weh?).',
    },
    {
      titel: 'Wenn: age',
      text:
        'age behtar nashodi, … (wenn es dir nicht besser geht). Für die Bedingung nimmt man oft die Vergangenheit, obwohl die Zukunft gemeint ist: age raftim (falls wir gehen).',
    },
  ],
  rollenspiel: {
    rolle: 'meine Tante (khâle), die sich schnell Sorgen macht',
    szene: 'Ich fühle mich nicht gut und meine Tante fragt nach.',
    aufgaben: ['Sag, was wehtut (… dard mikone)', 'Sag, seit wann (az diruz)', 'Beruhige deine Tante (negarân nabâshin)'],
  },
}
