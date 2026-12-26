import type { Lektion } from './typen.ts'

export const lektion10: Lektion = {
  id: 'l10',
  nr: 10,
  titel: 'Schule und Alltag',
  kurz: 'Vom Aufstehen bis zum Schlafengehen.',
  einleitung:
    'Verwandte wollen wissen, wie dein Leben in Deutschland aussieht. Sâm erzählt seiner Tante beim Frühstück von einem normalen Tag.',
  dialog: {
    szene: 'Sâm frühstückt bei seiner Tante.',
    zeilen: [
      { id: 'd10-1', sprecher: 'Tante', stimme: 'dilara', fa: 'سام جون، صبحا ساعت چند بیدار می‌شی؟', um: 'Sâm jun, sobhâ sâ’at chand bidâr mishi?', de: 'Lieber Sâm, um wie viel Uhr stehst du morgens auf?' },
      { id: 'd10-2', sprecher: 'Sâm', stimme: 'farid', fa: 'ساعت شیش و نیم. بعد با دوچرخه می‌رم مدرسه.', um: 'sâ’at shish o nim. ba’d bâ docharkhe miram madrese.', de: 'Um halb sieben. Dann fahre ich mit dem Fahrrad zur Schule.' },
      { id: 'd10-3', sprecher: 'Tante', stimme: 'dilara', fa: 'چه درسی رو بیشتر دوست داری؟', um: 'che darsi-ro bishtar dust dâri?', de: 'Welches Fach magst du am liebsten?' },
      { id: 'd10-4', sprecher: 'Sâm', stimme: 'farid', fa: 'ریاضی و فیزیک. ولی امتحانا سخته.', um: 'riâzi o fizik. vali emtehânâ sakht-e.', de: 'Mathe und Physik. Aber die Prüfungen sind schwer.' },
      { id: 'd10-5', sprecher: 'Tante', stimme: 'dilara', fa: 'آفرین! بعد از مدرسه چی کار می‌کنی؟', um: 'âfarin! ba’d az madrese chi kâr mikoni?', de: 'Bravo! Was machst du nach der Schule?' },
      { id: 'd10-6', sprecher: 'Sâm', stimme: 'farid', fa: 'اول مشقام رو می‌نویسم، بعد می‌رم تمرین. شب زود می‌خوابم.', um: 'avval mashghâm-o minevisam, ba’d miram tamrin. shab zud mikhâbam.', de: 'Erst mache ich meine Hausaufgaben, dann gehe ich zum Training. Abends schlafe ich früh.' },
    ],
  },
  ausdruecke: [
    { id: 'l10-bidar', fa: 'ساعت هفت بیدار می‌شم.', um: 'sâ’at haft bidâr misham.', de: 'Ich wache um sieben auf.' },
    { id: 'l10-madrese', fa: 'می‌رم مدرسه.', um: 'miram madrese.', de: 'Ich gehe zur Schule.', tipp: 'Für „zu“ braucht man im Gesprochenen kein Wort. Das Ziel steht einfach hinter miram.' },
    { id: 'l10-kelas', fa: 'امروز کلاس دارم.', um: 'emruz kelâs dâram.', de: 'Ich habe heute Unterricht.' },
    { id: 'l10-riazi', fa: 'ریاضی دوست دارم.', um: 'riâzi dust dâram.', de: 'Ich mag Mathe.', tipp: 'Andere Fächer: fizik (Physik), shimi (Chemie), zabân (Sprache), varzesh (Sport).' },
    { id: 'l10-emtehan', fa: 'فردا امتحان دارم.', um: 'fardâ emtehân dâram.', de: 'Ich habe morgen eine Prüfung.' },
    { id: 'l10-mashgh', fa: 'مشقام رو می‌نویسم.', um: 'mashghâm-o minevisam.', de: 'Ich mache meine Hausaufgaben.', woertlich: 'Meine Hausaufgaben schreibe ich.' },
    { id: 'l10-sakhte', fa: 'سخته، ولی جالبه.', um: 'sakht-e, vali jâleb-e.', de: 'Es ist schwer, aber interessant.' },
    { id: 'l10-kardaram', fa: 'امروز خیلی کار دارم.', um: 'emruz kheyli kâr dâram.', de: 'Ich habe heute viel zu tun.', woertlich: 'Heute habe ich viel Arbeit.' },
    { id: 'l10-khune', fa: 'می‌رم خونه.', um: 'miram khune.', de: 'Ich gehe nach Hause.' },
    { id: 'l10-mikhabam', fa: 'شب زود می‌خوابم.', um: 'shab zud mikhâbam.', de: 'Ich gehe abends früh schlafen.', tipp: 'Nicht verwechseln: mikhâbam (ich schlafe) und mikhâm (ich möchte).' },
  ],
  grammatik: [
    {
      titel: 'Erst, dann, danach',
      text:
        'Mit avval (zuerst), ba’d (dann) und ba’d az (nach) erzählst du einen ganzen Tag: avval miram madrese, ba’d miram khune. ' +
        'ba’d az madrese = nach der Schule.',
    },
    {
      titel: 'Mehrzahl mit -â',
      text:
        'Hängst du -â an, wird aus einem Ding mehrere: emtehân (Prüfung), emtehânâ (Prüfungen). Bei Tageszeiten heißt es „immer“: sobhâ (morgens), shabâ (abends). ' +
        'In der Schriftsprache heißt die Endung -hâ.',
    },
  ],
  rollenspiel: {
    rolle: 'meine Tante (khâle), die viele Fragen zu meinem Leben in Deutschland hat',
    szene: 'Wir frühstücken zusammen und ich erzähle von einem normalen Schultag.',
    aufgaben: ['Sag, wann du aufstehst (bidâr misham)', 'Erzähl, welches Fach du magst', 'Sag, was du nach der Schule machst (ba’d az madrese)', 'Benutze avval und ba’d'],
  },
}
