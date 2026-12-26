import type { Lektion } from './typen.ts'

export const lektion28: Lektion = {
  id: 'l28',
  nr: 28,
  titel: 'Im Restaurant',
  kurz: 'Bestellen, nachfragen und um die Rechnung streiten.',
  einleitung:
    'Beim Bezahlen will im Iran jeder der Gastgeber sein. Sâm versucht, seine Tante einzuladen.',
  dialog: {
    szene: 'Sâm und seine Tante sitzen in einem Kebab-Restaurant.',
    zeilen: [
      { id: 'd28-1', sprecher: 'Kellnerin', stimme: 'dilara', fa: 'بفرمایید، چی میل دارین؟', um: 'befarmâyid, chi meyl dârin?', de: 'Bitte schön, was darf es sein?' },
      { id: 'd28-2', sprecher: 'Tante', stimme: 'dilara', fa: 'سام، تو چی می‌خوری؟', um: 'Sâm, to chi mikhori?', de: 'Sâm, was isst du?' },
      { id: 'd28-3', sprecher: 'Sâm', stimme: 'farid', fa: 'من چلوکباب می‌خورم، با دوغ.', um: 'man chelo-kabâb mikhoram, bâ dugh.', de: 'Ich nehme Kebab mit Reis und dazu Dugh (Joghurtgetränk).' },
      { id: 'd28-4', sprecher: 'Tante', stimme: 'dilara', fa: 'منم همین‌طور. دو تا چلوکباب، لطفاً.', um: 'manam hamintor. do tâ chelo-kabâb, lotfan.', de: 'Ich auch. Zweimal Kebab mit Reis, bitte.' },
      { id: 'd28-5', sprecher: 'Sâm', stimme: 'farid', fa: 'خاله، امروز مهمون من!', um: 'khâle, emruz mehmun-e man!', de: 'Tante, heute lade ich ein!' },
      { id: 'd28-6', sprecher: 'Tante', stimme: 'dilara', fa: 'نه بابا، این حرفا چیه!', um: 'na bâbâ, in harfâ chiye!', de: 'Ach was, kommt nicht infrage!' },
      { id: 'd28-7', sprecher: 'Sâm', stimme: 'farid', fa: 'خواهش می‌کنم! این دفعه نوبت منه.', um: 'khâhesh mikonam! in daf’e nobat-e man-e.', de: 'Bitte! Dieses Mal bin ich dran.' },
    ],
  },
  ausdruecke: [
    { id: 'l28-menu', fa: 'منو رو می‌شه ببینم؟', um: 'menu-ro mishe bebinam?', de: 'Kann ich bitte die Karte sehen?', tts: 'مِنو رو می‌شه ببینم؟' },
    { id: 'l28-kabab', fa: 'من کباب می‌خورم.', um: 'man kabâb mikhoram.', de: 'Ich nehme Kebab.', woertlich: 'Ich esse Kebab.' },
    { id: 'l28-hamintor', fa: 'منم همین‌طور.', um: 'manam hamintor.', de: 'Ich auch.' },
    { id: 'l28-pishnahad', fa: 'چی پیشنهاد می‌کنین؟', um: 'chi pishnahâd mikonin?', de: 'Was empfehlen Sie?' },
    { id: 'l28-gusht', fa: 'بدون گوشت چی دارین؟', um: 'bedun-e gusht chi dârin?', de: 'Was haben Sie ohne Fleisch?' },
    { id: 'l28-tonde', fa: 'تنده؟', um: 'tond-e?', de: 'Ist es scharf?', tipp: 'tond heißt auch „schnell“.' },
    { id: 'l28-harfnadare', fa: 'غذاش حرف نداره!', um: 'ghazâsh harf nadâre!', de: 'Das Essen dort ist unschlagbar!', woertlich: 'Über das Essen gibt es nichts zu sagen.' },
    { id: 'l28-surathesab', fa: 'صورت‌حساب، لطفاً.', um: 'surat-hesâb, lotfan.', de: 'Die Rechnung, bitte.' },
    { id: 'l28-mehmuneman', fa: 'امروز مهمون من!', um: 'emruz mehmun-e man!', de: 'Heute lade ich ein!', woertlich: 'Heute mein Gast!' },
    { id: 'l28-nobat', fa: 'نوبت منه.', um: 'nobat-e man-e.', de: 'Ich bin dran.' },
  ],
  grammatik: [
    {
      titel: 'Taarof an der Kasse',
      text:
        'Beim Bezahlen gehört ein kleiner Streit zum guten Ton. Biete es zwei- oder dreimal an. Bleibt der andere fest, bedank dich und sag: daf’e-ye ba’d mehmun-e man! (Nächstes Mal lade ich ein!).',
    },
    {
      titel: 'Ohne und mit',
      text:
        'bedun-e (ohne) und bâ (mit): bedun-e shekar (ohne Zucker), bâ berenj (mit Reis).',
    },
  ],
  rollenspiel: {
    rolle: 'eine freundliche Kellnerin und danach meine Tante (khâle), die auf jeden Fall bezahlen will',
    szene: 'Ich bin mit meiner Tante im Restaurant.',
    aufgaben: ['Frag nach einer Empfehlung und bestell etwas', 'Sag, wie es schmeckt', 'Bestell die Rechnung und versuch, deine Tante einzuladen'],
  },
}
