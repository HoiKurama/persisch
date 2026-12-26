import type { Lektion } from './typen.ts'

export const lektion29: Lektion = {
  id: 'l29',
  nr: 29,
  titel: 'Taxi, Auto und Führerschein',
  kurz: 'Unterwegs sein, mitfahren und vom Führerschein erzählen.',
  einleitung:
    'Der Verkehr in Teheran ist ein Abenteuer. Sâm fährt bei seiner Tante mit und erzählt von seinen Fahrstunden.',
  dialog: {
    szene: 'Sâm sitzt bei der Tante im Auto, mitten im Teheraner Verkehr.',
    zeilen: [
      { id: 'd29-1', sprecher: 'Tante', stimme: 'dilara', fa: 'سام، تو آلمان رانندگی می‌کنی؟', um: 'Sâm, tu âlmân rânandegi mikoni?', de: 'Sâm, fährst du in Deutschland Auto?' },
      { id: 'd29-2', sprecher: 'Sâm', stimme: 'farid', fa: 'هنوز نه. دارم گواهینامه می‌گیرم.', um: 'hanuz na. dâram govâhinâme migiram.', de: 'Noch nicht. Ich mache gerade den Führerschein.' },
      { id: 'd29-3', sprecher: 'Tante', stimme: 'dilara', fa: 'آفرین! سخته؟', um: 'âfarin! sakht-e?', de: 'Bravo! Ist es schwer?' },
      { id: 'd29-4', sprecher: 'Sâm', stimme: 'farid', fa: 'نه زیاد. ولی اینجا خیلی شلوغه!', um: 'na ziâd. vali injâ kheyli sholugh-e!', de: 'Nicht sehr. Aber hier ist so viel los!' },
      { id: 'd29-5', sprecher: 'Tante', stimme: 'dilara', fa: 'عادت می‌کنی! کمربندت رو بستی؟', um: 'âdat mikoni! kamarbandet-o basti?', de: 'Du gewöhnst dich daran! Hast du dich angeschnallt?' },
      { id: 'd29-6', sprecher: 'Sâm', stimme: 'farid', fa: 'آره. خاله، یواش! چراغ قرمزه!', um: 'âre. khâle, yavâsh! cherâgh ghermez-e!', de: 'Ja. Tante, langsam! Die Ampel ist rot!' },
      { id: 'd29-7', sprecher: 'Tante', stimme: 'dilara', fa: 'دیدم، دیدم! نترس!', um: 'didam, didam! natars!', de: 'Hab ich gesehen! Keine Angst!' },
    ],
  },
  ausdruecke: [
    { id: 'l29-govahiname', fa: 'دارم گواهینامه می‌گیرم.', um: 'dâram govâhinâme migiram.', de: 'Ich mache gerade den Führerschein.' },
    { id: 'l29-ranandegi', fa: 'بلدی رانندگی کنی؟', um: 'baladi rânandegi koni?', de: 'Kannst du Auto fahren?' },
    { id: 'l29-kamarband', fa: 'کمربندت رو ببند!', um: 'kamarbandet-o beband!', de: 'Schnall dich an!' },
    { id: 'l29-sholugh', fa: 'خیلی شلوغه.', um: 'kheyli sholugh-e.', de: 'Es ist viel los.', tipp: 'Passt für Straßen, Läden und volle Wohnzimmer.' },
    { id: 'l29-taksi', fa: 'با تاکسی می‌ریم.', um: 'bâ tâksi mirim.', de: 'Wir fahren mit dem Taxi.' },
    { id: 'l29-piade', fa: 'همین‌جا پیاده می‌شم.', um: 'haminjâ piâde misham.', de: 'Ich steige hier aus.', tipp: 'Das sagst du dem Taxifahrer.' },
    { id: 'l29-cheghadr', fa: 'چقدر می‌شه؟', um: 'cheghadr mishe?', de: 'Wie viel macht das?' },
    { id: 'l29-miresuni', fa: 'منو می‌رسونی؟', um: 'man-o miresuni?', de: 'Bringst du mich hin?' },
    { id: 'l29-yavash', fa: 'یواش برو!', um: 'yavâsh boro!', de: 'Fahr langsam!' },
    { id: 'l29-turaham', fa: 'تو راهم.', um: 'tu râham.', de: 'Ich bin unterwegs.' },
  ],
  grammatik: [
    {
      titel: 'Gerade dabei: dâram',
      text:
        'dâram + Gegenwart heißt „ich bin gerade dabei“: dâram miâm (ich komme gerade), dâram ghazâ mikhoram (ich esse gerade). dâr- ändert sich mit: dâri miâi? (Kommst du gerade?).',
    },
    {
      titel: 'Womit?',
      text:
        'Verkehrsmittel stehen mit bâ (mit): bâ mâshin (mit dem Auto), bâ otobus (mit dem Bus), bâ docharkhe (mit dem Fahrrad). Zu Fuß heißt piâde.',
    },
  ],
  rollenspiel: {
    rolle: 'meine Tante (khâle), die Auto fährt und dabei gern redet',
    szene: 'Ich fahre bei meiner Tante im Auto mit.',
    aufgaben: ['Erzähl vom Führerschein', 'Sag, wie du den Verkehr findest', 'Sag, wo du aussteigen willst'],
  },
}
