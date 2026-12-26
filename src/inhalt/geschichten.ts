// Hörgeschichten: kurze Texte, wie Verwandte sie erzählen. Erst nur hören, dann Fragen, dann mitlesen.
// Jeder Satz hat eine Tondatei public/audio/<id>.m4a (hNN-n).

import type { Stimme } from './typen.ts'

export interface Geschichte {
  id: string
  /** Ab dieser Lektion sind die meisten Wörter bekannt */
  abLektion: number
  titel: string
  erzaehlt: string
  stimme: Stimme
  saetze: { id: string; fa: string; um: string; de: string; tts?: string }[]
  /** Die erste Antwort ist die richtige, die App mischt sie */
  fragen: { frage: string; antworten: string[] }[]
}

export const GESCHICHTEN: Geschichte[] = [
  {
    id: 'h01',
    abLektion: 3,
    titel: 'Minâ stellt sich vor',
    erzaehlt: 'Minâ',
    stimme: 'dilara',
    saetze: [
      { id: 'h01-1', fa: 'سلام، من مینام. هجده سالمه.', um: 'salâm, man Minâm. hijdah sâlame.', de: 'Hallo, ich bin Minâ. Ich bin achtzehn.' },
      { id: 'h01-2', fa: 'تو تهران زندگی می‌کنم.', um: 'tu tehrân zendegi mikonam.', de: 'Ich lebe in Teheran.' },
      { id: 'h01-3', fa: 'یه خواهر دارم، اسمش ساراست.', um: 'ye khâhar dâram, esmesh Sârâst.', de: 'Ich habe eine Schwester, sie heißt Sârâ.' },
      { id: 'h01-4', fa: 'مامانم معلمه و بابام مهندسه.', um: 'mâmânam mo’allem-e o bâbâm mohandes-e.', de: 'Meine Mama ist Lehrerin und mein Papa ist Ingenieur.' },
      { id: 'h01-5', fa: 'عصرا می‌رم خونه‌ی مامان‌بزرگ.', um: 'asrâ miram khune-ye mâmân-bozorg.', de: 'Nachmittags gehe ich zu Oma.' },
      { id: 'h01-6', fa: 'خونه‌ش خیلی نزدیکه.', um: 'khunash kheyli nazdik-e.', de: 'Ihr Haus ist ganz in der Nähe.' },
    ],
    fragen: [
      { frage: 'Wie alt ist Minâ?', antworten: ['18', '17', '28', '8'] },
      { frage: 'Wer ist Sârâ?', antworten: ['ihre Schwester', 'ihre Mutter', 'ihre Oma', 'ihre Lehrerin'] },
      { frage: 'Wohin geht Minâ nachmittags?', antworten: ['zu Oma', 'zum Training', 'ins Kino', 'zum Onkel'] },
    ],
  },
  {
    id: 'h02',
    abLektion: 6,
    titel: 'Sprachnachricht von der Tante',
    erzaehlt: 'Die Tante',
    stimme: 'dilara',
    saetze: [
      { id: 'h02-1', fa: 'سام جون، سلام! خوبی عزیزم؟', um: 'Sâm jun, salâm! khubi azizam?', de: 'Lieber Sâm, hallo! Geht’s dir gut, mein Schatz?' },
      { id: 'h02-2', fa: 'فردا شب همه میان خونه‌ی ما.', um: 'fardâ shab hame miân khune-ye mâ.', de: 'Morgen Abend kommen alle zu uns.' },
      { id: 'h02-3', fa: 'ساعت هشت شام می‌خوریم.', um: 'sâ’at hasht shâm mikhorim.', de: 'Um acht essen wir zu Abend.' },
      { id: 'h02-4', fa: 'من قورمه‌سبزی درست می‌کنم.', um: 'man ghorme-sabzi dorost mikonam.', de: 'Ich mache Ghormeh Sabzi.' },
      { id: 'h02-5', fa: 'لطفاً یه کم نون بخر.', um: 'lotfan ye kam nun bekhar.', de: 'Kauf bitte ein bisschen Brot.' },
      { id: 'h02-6', fa: 'یادت نره! می‌بینمت.', um: 'yâdet nare! mibinamet.', de: 'Vergiss es nicht! Bis dann.' },
    ],
    fragen: [
      { frage: 'Wann ist das Essen?', antworten: ['morgen um 20 Uhr', 'heute um 20 Uhr', 'morgen um 19 Uhr', 'übermorgen um 20 Uhr'] },
      { frage: 'Was soll Sâm mitbringen?', antworten: ['Brot', 'Reis', 'Tee', 'Gebäck'] },
      { frage: 'Was gibt es zu essen?', antworten: ['Ghormeh Sabzi', 'Zereshk-Polo', 'Pizza', 'Suppe'] },
    ],
  },
  {
    id: 'h03',
    abLektion: 10,
    titel: 'Minâs Freitag',
    erzaehlt: 'Minâ',
    stimme: 'dilara',
    saetze: [
      { id: 'h03-1', fa: 'جمعه‌ها زود بیدار نمی‌شم.', um: 'jom’ehâ zud bidâr nemisham.', de: 'Freitags wache ich nicht früh auf.' },
      { id: 'h03-2', fa: 'ساعت ده صبحونه می‌خورم.', um: 'sâ’at dah sobhune mikhoram.', de: 'Um zehn frühstücke ich.' },
      { id: 'h03-3', fa: 'بعد با دوستام والیبال بازی می‌کنم.', um: 'ba’d bâ dustâm vâlibâl bâzi mikonam.', de: 'Dann spiele ich mit meinen Freunden Volleyball.' },
      { id: 'h03-4', fa: 'ناهار همیشه خونه‌ی مامان‌بزرگم.', um: 'nâhâr hamishe khune-ye mâmân-bozorgam.', de: 'Zum Mittagessen bin ich immer bei Oma.' },
      { id: 'h03-5', fa: 'عصر فیلم می‌بینیم و چایی می‌خوریم.', um: 'asr film mibinim o châyi mikhorim.', de: 'Nachmittags sehen wir einen Film und trinken Tee.' },
      { id: 'h03-6', fa: 'جمعه رو خیلی دوست دارم.', um: 'jom’e-ro kheyli dust dâram.', de: 'Den Freitag mag ich sehr.' },
    ],
    fragen: [
      { frage: 'Wann frühstückt Minâ freitags?', antworten: ['um zehn', 'um acht', 'um zwölf', 'um sechs'] },
      { frage: 'Was macht sie nach dem Frühstück?', antworten: ['Volleyball spielen', 'Hausaufgaben', 'kochen', 'Klavier spielen'] },
      { frage: 'Wo isst sie zu Mittag?', antworten: ['bei Oma', 'bei Freunden', 'im Restaurant', 'zu Hause'] },
    ],
  },
  {
    id: 'h04',
    abLektion: 12,
    titel: 'Oma und die Yaldâ-Nacht',
    erzaehlt: 'Oma',
    stimme: 'dilara',
    saetze: [
      { id: 'h04-1', fa: 'شب یلدا همه میان خونه‌ی من.', um: 'shab-e yaldâ hame miân khune-ye man.', de: 'In der Yaldâ-Nacht kommen alle zu mir.' },
      { id: 'h04-2', fa: 'هندونه و انار می‌خوریم.', um: 'hendune o anâr mikhorim.', de: 'Wir essen Wassermelone und Granatapfel.' },
      { id: 'h04-3', fa: 'بابابزرگ شعر حافظ می‌خونه.', um: 'bâbâ-bozorg she’r-e hâfez mikhune.', de: 'Opa liest Gedichte von Hâfez vor.' },
      { id: 'h04-4', fa: 'بچه‌ها تا نصف شب بیدار می‌مونن.', um: 'bachchehâ tâ nesf-e shab bidâr mimunan.', de: 'Die Kinder bleiben bis Mitternacht wach.' },
      { id: 'h04-5', fa: 'پارسال هجده نفر بودیم!', um: 'pârsâl hijdah nafar budim!', de: 'Letztes Jahr waren wir achtzehn Leute!' },
      { id: 'h04-6', fa: 'سام جون، جات خیلی خالی بود.', um: 'Sâm jun, jât kheyli khâli bud.', de: 'Lieber Sâm, du hast uns sehr gefehlt.' },
    ],
    fragen: [
      { frage: 'Was macht Opa?', antworten: ['Er liest Gedichte vor.', 'Er kocht.', 'Er spielt ein Instrument.', 'Er schläft früh.'] },
      { frage: 'Wie viele Leute waren letztes Jahr da?', antworten: ['18', '8', '80', '12'] },
      { frage: 'War Sâm letztes Jahr dabei?', antworten: ['Nein, er hat gefehlt.', 'Ja, die ganze Nacht.', 'Ja, aber nur kurz.', 'Das sagt Oma nicht.'] },
    ],
  },
  {
    id: 'h05',
    abLektion: 15,
    titel: 'Opas Kindheit im Dorf',
    erzaehlt: 'Opa',
    stimme: 'farid',
    saetze: [
      { id: 'h05-1', fa: 'بچه که بودم، تو یه روستای کوچیک زندگی می‌کردیم.', um: 'bachche ke budam, tu ye rustâ-ye kuchik zendegi mikardim.', de: 'Als ich ein Kind war, wohnten wir in einem kleinen Dorf.' },
      { id: 'h05-2', fa: 'اون موقع تلویزیون نداشتیم.', um: 'un moghe’ televiziyon nadâshtim.', de: 'Damals hatten wir keinen Fernseher.' },
      { id: 'h05-3', fa: 'بعد از مدرسه به بابام کمک می‌کردم.', um: 'ba’d az madrese be bâbâm komak mikardam.', de: 'Nach der Schule half ich meinem Papa.' },
      { id: 'h05-4', fa: 'شبا مامانم برامون قصه می‌گفت.', um: 'shabâ mâmânam barâmun ghesse migoft.', de: 'Abends erzählte uns meine Mama Geschichten.' },
      { id: 'h05-5', fa: 'یه روز تو برف گم شدم.', um: 'ye ruz tu barf gom shodam.', de: 'Eines Tages verlief ich mich im Schnee.' },
      { id: 'h05-6', fa: 'آخرش سگمون پیدام کرد!', um: 'âkharesh sagemun peydâm kard!', de: 'Am Ende hat mich unser Hund gefunden!' },
    ],
    fragen: [
      { frage: 'Was hatte die Familie damals nicht?', antworten: ['einen Fernseher', 'einen Hund', 'ein Haus', 'eine Schule'] },
      { frage: 'Was machte Opa nach der Schule?', antworten: ['seinem Papa helfen', 'Geschichten schreiben', 'Fußball spielen', 'schlafen'] },
      { frage: 'Wer hat ihn im Schnee gefunden?', antworten: ['der Hund', 'sein Papa', 'seine Mama', 'der Lehrer'] },
    ],
  },
  {
    id: 'h06',
    abLektion: 18,
    titel: 'Die Tante auf dem Basar',
    erzaehlt: 'Die Tante',
    stimme: 'dilara',
    saetze: [
      { id: 'h06-1', fa: 'دیروز رفتم بازار که یه کیف بخرم.', um: 'diruz raftam bâzâr ke ye kif bekharam.', de: 'Gestern ging ich auf den Basar, um eine Tasche zu kaufen.' },
      { id: 'h06-2', fa: 'کیفه خیلی قشنگ بود، ولی گرون بود.', um: 'kife kheyli ghashang bud, vali gerun bud.', de: 'Die Tasche war sehr schön, aber teuer.' },
      { id: 'h06-3', fa: 'گفتم: می‌شه تخفیف بدین؟', um: 'goftam: mishe takhfif bedin?', de: 'Ich sagte: Können Sie Rabatt geben?' },
      { id: 'h06-4', fa: 'آقاهه گفت: قابل نداره!', um: 'âghâhe goft: ghâbel nadâre!', de: 'Der Mann sagte: Nicht der Rede wert!' },
      { id: 'h06-5', fa: 'آخرش نصف قیمت خریدمش.', um: 'âkharesh nesf-e gheymat kharidamesh.', de: 'Am Ende habe ich sie zum halben Preis gekauft.' },
      { id: 'h06-6', fa: 'تو خونه فهمیدم که زیپش خرابه!', um: 'tu khune fahmidam ke zipesh kharâb-e!', de: 'Zu Hause merkte ich, dass der Reißverschluss kaputt ist!' },
    ],
    fragen: [
      { frage: 'Was wollte die Tante kaufen?', antworten: ['eine Tasche', 'Schuhe', 'ein Tuch', 'einen Teppich'] },
      { frage: 'Wie viel hat sie am Ende bezahlt?', antworten: ['die Hälfte', 'den vollen Preis', 'nichts', 'das Doppelte'] },
      { frage: 'Was war das Problem?', antworten: ['Der Reißverschluss ist kaputt.', 'Die Farbe ist falsch.', 'Sie hat sie verloren.', 'Sie ist zu klein.'] },
    ],
  },
  {
    id: 'h07',
    abLektion: 21,
    titel: 'Minâ am Meer',
    erzaehlt: 'Minâ',
    stimme: 'dilara',
    saetze: [
      { id: 'h07-1', fa: 'سام، ما رسیدیم شمال!', um: 'Sâm, mâ residim shomâl!', de: 'Sâm, wir sind im Norden angekommen!' },
      { id: 'h07-2', fa: 'هوا عالیه، نه گرمه نه سرد.', um: 'havâ âliye, na garm-e na sard.', de: 'Das Wetter ist super, weder heiß noch kalt.' },
      { id: 'h07-3', fa: 'دیشب بارون اومد، ولی الان آفتابیه.', um: 'dishab bârun umad, vali alân âftâbiye.', de: 'Letzte Nacht hat es geregnet, aber jetzt ist es sonnig.' },
      { id: 'h07-4', fa: 'صبح رفتیم کنار دریا.', um: 'sobh raftim kenâr-e daryâ.', de: 'Am Morgen waren wir am Meer.' },
      { id: 'h07-5', fa: 'بابام ماهی خرید و کباب کرد.', um: 'bâbâm mâhi kharid o kabâb kard.', de: 'Mein Papa hat Fisch gekauft und gegrillt.' },
      { id: 'h07-6', fa: 'پس‌فردا برمی‌گردیم تهران.', um: 'pas-fardâ barmigardim tehrân.', de: 'Übermorgen fahren wir zurück nach Teheran.' },
    ],
    fragen: [
      { frage: 'Wie ist das Wetter jetzt?', antworten: ['sonnig', 'regnerisch', 'sehr heiß', 'es schneit'] },
      { frage: 'Was gab es zu essen?', antworten: ['gegrillten Fisch', 'Reis mit Huhn', 'Pizza', 'Suppe'] },
      { frage: 'Wann fahren sie zurück?', antworten: ['übermorgen', 'morgen', 'heute Abend', 'in einer Woche'] },
    ],
  },
  {
    id: 'h08',
    abLektion: 24,
    titel: 'Wie Opa Oma kennenlernte',
    erzaehlt: 'Opa',
    stimme: 'farid',
    saetze: [
      { id: 'h08-1', fa: 'مامان‌بزرگت رو تو یه عروسی دیدم.', um: 'mâmân-bozorget-o tu ye arusi didam.', de: 'Deine Oma habe ich auf einer Hochzeit gesehen.' },
      { id: 'h08-2', fa: 'اون موقع بیست و سه سالم بود.', um: 'un moghe’ bist o se sâlam bud.', de: 'Damals war ich dreiundzwanzig.' },
      { id: 'h08-3', fa: 'خجالت می‌کشیدم باهاش حرف بزنم.', um: 'khejâlat mikeshidam bâhâsh harf bezanam.', de: 'Ich traute mich nicht, mit ihr zu reden.' },
      { id: 'h08-4', fa: 'برای همین براش چایی بردم.', um: 'barâ-ye hamin barâsh châyi bordam.', de: 'Deshalb brachte ich ihr Tee.' },
      { id: 'h08-5', fa: 'ولی چایی ریخت روی لباسش!', um: 'vali châyi rikht ru-ye lebâsesh!', de: 'Aber der Tee lief auf ihr Kleid!' },
      { id: 'h08-6', fa: 'همه خندیدن، خودش هم خندید.', um: 'hame khandidan, khodesh ham khandid.', de: 'Alle lachten, sie selbst lachte auch.' },
      { id: 'h08-7', fa: 'الان پنجاه ساله که با هم زندگی می‌کنیم.', um: 'alân panjâ sâl-e ke bâ ham zendegi mikonim.', de: 'Jetzt leben wir seit fünfzig Jahren zusammen.' },
    ],
    fragen: [
      { frage: 'Wie alt war Opa damals?', antworten: ['23', '33', '20', '50'] },
      { frage: 'Was ist mit dem Tee passiert?', antworten: ['Er lief auf ihr Kleid.', 'Er war kalt.', 'Oma wollte keinen.', 'Opa hat ihn getrunken.'] },
      { frage: 'Wie hat Oma reagiert?', antworten: ['Sie hat gelacht.', 'Sie war wütend.', 'Sie ging nach Hause.', 'Sie hat geweint.'] },
    ],
  },
]

export function geschichte(id: string): Geschichte | undefined {
  return GESCHICHTEN.find((g) => g.id === id)
}
