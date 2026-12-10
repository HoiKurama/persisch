import type { Lektion } from './typen.ts'

export const lektion08: Lektion = {
  id: 'l08',
  nr: 8,
  titel: 'Wie geht’s der Familie?',
  kurz: 'Nachfragen, Grüße ausrichten und sagen, wie du dich fühlst.',
  einleitung:
    'Wer zu Besuch kommt, wird nach der ganzen Familie gefragt. Sâm kommt nach langer Reise bei seiner Tante an.',
  dialog: {
    szene: 'Sâm steht mit seinem Koffer in der Tür.',
    zeilen: [
      { id: 'd08-1', sprecher: 'Tante', stimme: 'dilara', fa: 'سام جون، چه خبر؟ خانواده خوبن؟', um: 'Sâm jun, che khabar? khânevâde khuban?', de: 'Lieber Sâm, was gibt’s Neues? Geht’s der Familie gut?' },
      { id: 'd08-2', sprecher: 'Sâm', stimme: 'farid', fa: 'سلامتی. همه خوبن، سلام می‌رسونن.', um: 'salâmati. hame khuban, salâm mirasunan.', de: 'Alles gut. Allen geht’s gut, sie lassen grüßen.' },
      { id: 'd08-3', sprecher: 'Tante', stimme: 'dilara', fa: 'سلامت باشن. چی شده؟ خسته‌ای؟', um: 'salâmat bâshan. chi shode? khaste-i?', de: 'Sie sollen gesund bleiben. Was ist los? Bist du müde?' },
      { id: 'd08-4', sprecher: 'Sâm', stimme: 'farid', fa: 'آره، یه کم خسته‌م. سرما هم خوردم.', um: 'âre, ye kam khastam. sarmâ ham khordam.', de: 'Ja, ich bin ein bisschen müde. Und erkältet bin ich auch.' },
      { id: 'd08-5', sprecher: 'Tante', stimme: 'dilara', fa: 'ای وای! ایشالا زود خوب بشی. چایی می‌خوای؟', um: 'ey vây! ishâllâ zud khub beshi. châyi mikhâi?', de: 'Oh je! Gute Besserung. Möchtest du Tee?' },
      { id: 'd08-6', sprecher: 'Sâm', stimme: 'farid', fa: 'آره، مرسی. خیلی خوشحالم که اینجام. دلم براتون تنگ شده بود.', um: 'âre, mersi. kheyli khoshhâlam ke injâm. delam barâtun tang shode bud.', de: 'Ja, danke. Ich freue mich sehr, hier zu sein. Ich habe euch vermisst.' },
    ],
  },
  ausdruecke: [
    { id: 'l08-chekhabar', fa: 'چه خبر؟', um: 'che khabar?', de: 'Was gibt’s Neues?', tipp: 'Typische Antwort: salâmati (Alles gut, wörtlich „Gesundheit“).' },
    { id: 'l08-khanevade', fa: 'خانواده خوبن؟', um: 'khânevâde khuban?', de: 'Geht’s der Familie gut?' },
    { id: 'l08-salamberesun', fa: 'سلام برسون!', um: 'salâm berasun!', de: 'Grüß (sie) von mir!', tipp: 'Zu Älteren höflicher: salâm berasunin!' },
    { id: 'l08-chishode', fa: 'چی شده؟', um: 'chi shode?', de: 'Was ist los?', woertlich: 'Was ist geworden?' },
    { id: 'l08-khastam', fa: 'خسته‌م.', um: 'khastam.', de: 'Ich bin müde.', tipp: 'Gesprochene Kurzform von khaste-am.' },
    { id: 'l08-khoshhalam', fa: 'خوشحالم.', um: 'khoshhâlam.', de: 'Ich freue mich. / Ich bin froh.' },
    { id: 'l08-narahatam', fa: 'ناراحتم.', um: 'nârâhatam.', de: 'Ich bin traurig. / Mir geht’s nicht gut.' },
    { id: 'l08-sarma', fa: 'سرما خوردم.', um: 'sarmâ khordam.', de: 'Ich bin erkältet.', woertlich: 'Ich habe Kälte gegessen.' },
    { id: 'l08-ishalla', fa: 'ایشالا زود خوب بشی.', um: 'ishâllâ zud khub beshi.', de: 'Gute Besserung!', woertlich: 'Hoffentlich wirst du schnell gesund.' },
    { id: 'l08-deltang', fa: 'دلم براتون تنگ شده.', um: 'delam barâtun tang shode.', de: 'Ich vermisse euch. / Ich vermisse Sie.', woertlich: 'Mein Herz ist eng geworden für euch.', tipp: 'Zu einer Person, die du duzt: delam barât tang shode.' },
  ],
  grammatik: [
    {
      titel: 'Gefühle mit -am',
      text:
        'Wie bei khubam (mir geht’s gut) hängst du -am an: khoshhâlam (ich bin froh), nârâhatam (ich bin traurig). ' +
        'Fragen mit -i: khoshhâli? (Bist du froh?). Endet das Wort auf -e, sagt man khaste-i? (Bist du müde?).',
    },
    {
      titel: 'del: das Herz',
      text:
        'Viele Gefühle drückt man im Persischen mit del (Herz) aus. delam tang shode (ich vermisse) und delam mikhâd (ich hätte Lust auf …) hörst du oft.',
    },
  ],
  rollenspiel: {
    rolle: 'meine Tante (khâle), die mich lange nicht gesehen hat',
    szene: 'Ich komme nach langer Zeit zu Besuch. Wir erzählen, wie es uns und der Familie geht.',
    aufgaben: ['Antworte auf che khabar?', 'Sag, wie du dich fühlst (müde, froh oder erkältet)', 'Frag, wie es ihrer Familie geht', 'Richte Grüße aus (salâm mirasunan)', 'Sag, dass du sie vermisst hast'],
  },
}
