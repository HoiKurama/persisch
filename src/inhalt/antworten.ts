// „Schnell antworten“: Jemand aus der Familie fragt oder sagt etwas, du antwortest sofort laut.
// Tondateien: qNN-nf (Frage, Dilara) und qNN-na (Beispielantwort, Farid). NN = Lektion, n = Platz in der Lektion.
// Neue Fragen deshalb immer hinten an ihre Lektion anhängen, sonst verschieben sich die Tondateien.

export interface Satz {
  id: string
  fa: string
  um: string
  de: string
}

export interface SchnellFrage {
  id: string
  /** Nummer der Lektion, nach der man antworten können sollte */
  lektion: number
  /** Wer spricht. Davon hängt ab, ob man mit to oder shomâ antwortet. */
  wer: string
  frage: Satz
  antwort: Satz
}

type Text = [um: string, fa: string, de: string]
type Zeile = [wer: string, frage: Text, antwort: Text]

const MINA = 'Minâ'
const TANTE = 'Deine Tante'
const OMA = 'Deine Oma'
const LADEN = 'Die Verkäuferin'

const NACH_LEKTION: Record<number, Zeile[]> = {
  1: [
    [MINA, ['salâm! khubi?', 'سلام! خوبی؟', 'Hallo! Geht’s dir gut?'], ['khubam, mersi. to chetori?', 'خوبم، مرسی. تو چطوری؟', 'Mir geht’s gut, danke. Und dir?']],
    [TANTE, ['salâm azizam! chetori?', 'سلام عزیزم! چطوری؟', 'Hallo, mein Lieber! Wie geht’s dir?'], ['bad nistam, mersi. shomâ chetorin?', 'بد نیستم، مرسی. شما چطورین؟', 'Nicht schlecht, danke. Und wie geht es Ihnen?']],
    [OMA, ['sobh bekheyr, azizam!', 'صبح بخیر، عزیزم!', 'Guten Morgen, mein Lieber!'], ['sobh bekheyr! khubin?', 'صبح بخیر! خوبین؟', 'Guten Morgen! Geht es Ihnen gut?']],
    [TANTE, ['khodâhâfez azizam!', 'خداحافظ عزیزم!', 'Tschüss, mein Lieber!'], ['khodâhâfez khâle! shab bekheyr.', 'خداحافظ خاله! شب بخیر.', 'Tschüss, Tante! Gute Nacht.']],
  ],
  2: [
    [MINA, ['esmet chiye?', 'اسمت چیه؟', 'Wie heißt du?'], ['esmam Sâm-e. khoshbakhtam.', 'اسمم سامه. خوشبختم.', 'Ich heiße Sâm. Freut mich.']],
    [OMA, ['chand sâlete?', 'چند سالته؟', 'Wie alt bist du?'], ['hivdah sâlame.', 'هفده سالمه.', 'Ich bin 17.']],
    [TANTE, ['fârsi baladi?', 'فارسی بلدی؟', 'Kannst du Persisch?'], ['âre, ye kam fârsi baladam.', 'آره، یه کم فارسی بلدم.', 'Ja, ich kann ein bisschen Persisch.']],
    [TANTE, ['dânesh-âmuzi?', 'دانش‌آموزی؟', 'Bist du Schüler?'], ['âre, dânesh-âmuzam.', 'آره، دانش‌آموزم.', 'Ja, ich bin Schüler.']],
  ],
  3: [
    [MINA, ['barâdar dâri?', 'برادر داری؟', 'Hast du einen Bruder?'], ['âre, ye barâdar dâram.', 'آره، یه برادر دارم.', 'Ja, ich habe einen Bruder.']],
    [MINA, ['khâhar dâri?', 'خواهر داری؟', 'Hast du eine Schwester?'], ['na, khâhar nadâram. to chi?', 'نه، خواهر ندارم. تو چی؟', 'Nein, ich habe keine Schwester. Und du?']],
    [MINA, ['khâle dâri?', 'خاله داری؟', 'Hast du eine Tante?'], ['âre, ye khâle o ye dâyi dâram.', 'آره، یه خاله و یه دایی دارم.', 'Ja, ich habe eine Tante und einen Onkel (Geschwister der Mutter).']],
  ],
  4: [
    [TANTE, ['befarmâyid, châyi!', 'بفرمایید، چایی!', 'Bitte schön, Tee!'], ['kheyli mamnun. dastetun dard nakone.', 'خیلی ممنون. دستتون درد نکنه.', 'Vielen Dank für Ihre Mühe.']],
    [OMA, ['shirini ham bokhor!', 'شیرینی هم بخور!', 'Iss auch was Süßes!'], ['na mersi, sir shodam.', 'نه مرسی، سیر شدم.', 'Nein danke, ich bin satt.']],
  ],
  5: [
    [OMA, ['goshnate?', 'گشنته؟', 'Hast du Hunger?'], ['âre, kheyli goshname.', 'آره، خیلی گشنمه.', 'Ja, ich habe großen Hunger.']],
    [TANTE, ['ghazâ khoshmazas?', 'غذا خوشمزه‌ست؟', 'Schmeckt das Essen?'], ['bah bah! kheyli khoshmazas!', 'به به! خیلی خوشمزه‌ست!', 'Mmh! Sehr lecker!']],
    [TANTE, ['bâzam mikhâi?', 'بازم می‌خوای؟', 'Möchtest du noch mehr?'], ['âre, ye kam dige, lotfan.', 'آره، یه کم دیگه، لطفاً.', 'Ja, noch ein bisschen, bitte.']],
  ],
  6: [
    [MINA, ['sâ’at chande?', 'ساعت چنده؟', 'Wie spät ist es?'], ['alân sâ’at panj-e.', 'الان ساعت پنجه.', 'Es ist jetzt fünf Uhr.']],
    [MINA, ['fardâ sâ’at chand mibinamet?', 'فردا ساعت چند می‌بینمت؟', 'Um wie viel Uhr sehen wir uns morgen?'], ['fardâ sâ’at dah mibinamet.', 'فردا ساعت ده می‌بینمت.', 'Wir sehen uns morgen um zehn.']],
  ],
  7: [
    [TANTE, ['kojâ zendegi mikoni?', 'کجا زندگی می‌کنی؟', 'Wo wohnst du?'], ['tu âlmân zendegi mikonam.', 'تو آلمان زندگی می‌کنم.', 'Ich lebe in Deutschland.']],
    [OMA, ['chi mikhâi, azizam?', 'چی می‌خوای، عزیزم؟', 'Was möchtest du, mein Lieber?'], ['ye châyi mikhâm, lotfan.', 'یه چایی می‌خوام، لطفاً.', 'Ich möchte einen Tee, bitte.']],
    [MINA, ['cherâ nemiâi?', 'چرا نمیای؟', 'Warum kommst du nicht?'], ['alân miâm!', 'الان میام!', 'Ich komme gleich!']],
  ],
  8: [
    [TANTE, ['che khabar? khânevâde khuban?', 'چه خبر؟ خانواده خوبن؟', 'Was gibt’s Neues? Geht’s der Familie gut?'], ['salâmati. hame khuban, salâm mirasunan.', 'سلامتی. همه خوبن، سلام می‌رسونن.', 'Alles gut. Allen geht’s gut, sie lassen grüßen.']],
    [OMA, ['chi shode? khaste-i?', 'چی شده؟ خسته‌ای؟', 'Was ist los? Bist du müde?'], ['âre, ye kam khastam.', 'آره، یه کم خسته‌م.', 'Ja, ich bin ein bisschen müde.']],
  ],
  9: [
    [MINA, ['tu vaght-e âzâdet chi kâr mikoni?', 'تو وقت آزادت چی کار می‌کنی؟', 'Was machst du in deiner Freizeit?'], ['vâlibâl bâzi mikonam. to chi?', 'والیبال بازی می‌کنم. تو چی؟', 'Ich spiele Volleyball. Und du?']],
    [MINA, ['mikhâi bâ ham bâzi konim?', 'می‌خوای با هم بازی کنیم؟', 'Wollen wir zusammen spielen?'], ['âre, vali ziâd balad nistam.', 'آره، ولی زیاد بلد نیستم.', 'Ja, aber ich kann das nicht so gut.']],
  ],
  10: [
    [TANTE, ['sobhâ sâ’at chand bidâr mishi?', 'صبحا ساعت چند بیدار می‌شی؟', 'Wann stehst du morgens auf?'], ['sâ’at haft bidâr misham.', 'ساعت هفت بیدار می‌شم.', 'Ich wache um sieben auf.']],
    [TANTE, ['madrese chetor-e?', 'مدرسه چطوره؟', 'Wie ist die Schule?'], ['sakht-e, vali jâleb-e.', 'سخته، ولی جالبه.', 'Es ist schwer, aber interessant.']],
  ],
  11: [
    [OMA, ['alo? sedâm miâd?', 'الو؟ صدام میاد؟', 'Hallo? Hörst du mich?'], ['na, khub nemishnavam. sedâtun ghat’ mishe.', 'نه، خوب نمی‌شنوم. صداتون قطع می‌شه.', 'Nein, ich höre nicht gut. Ihre Stimme ist immer wieder weg.']],
    [OMA, ['key zang mizani?', 'کی زنگ می‌زنی؟', 'Wann rufst du an?'], ['fardâ zang mizanam.', 'فردا زنگ می‌زنم.', 'Ich rufe morgen an.']],
  ],
  12: [
    [TANTE, ['eydet mobârak!', 'عیدت مبارک!', 'Frohes Fest!'], ['eyd-e shomâ ham mobârak!', 'عید شما هم مبارک!', 'Ihnen auch ein frohes Fest!']],
    [MINA, ['tavallodet che ruziye?', 'تولدت چه روزیه؟', 'Wann hast du Geburtstag?'], ['tavallodam tu tâbestun-e.', 'تولدم تو تابستونه.', 'Ich habe im Sommer Geburtstag.']],
  ],
  13: [
    [TANTE, ['diruz chi kâr kardi?', 'دیروز چی کار کردی؟', 'Was hast du gestern gemacht?'], ['bâ dustam raftam birun.', 'با دوستم رفتم بیرون.', 'Ich bin mit meinem Freund rausgegangen.']],
    [MINA, ['filmesh khub bud?', 'فیلمش خوب بود؟', 'War der Film gut?'], ['âre, âli bud!', 'آره، عالی بود!', 'Ja, er war super!']],
  ],
  14: [
    [MINA, ['fardâ miâi berim birun?', 'فردا میای بریم بیرون؟', 'Kommst du morgen mit raus?'], ['nemitunam biâm. bâyad dars bekhunam.', 'نمی‌تونم بیام. باید درس بخونم.', 'Ich kann nicht kommen. Ich muss lernen.']],
    [TANTE, ['mituni komakam koni?', 'می‌تونی کمکم کنی؟', 'Kannst du mir helfen?'], ['âre, hatman!', 'آره، حتماً!', 'Ja, auf jeden Fall!']],
  ],
  15: [
    [MINA, ['bachche ke budi, kojâ zendegi mikardi?', 'بچه که بودی، کجا زندگی می‌کردی؟', 'Wo hast du als Kind gewohnt?'], ['bachche ke budam, tu ye shahr-e kuchik zendegi mikardam.', 'بچه که بودم، تو یه شهر کوچیک زندگی می‌کردم.', 'Als Kind habe ich in einer kleinen Stadt gewohnt.']],
    [OMA, ['yâdete, bachche ke budi injâ bâzi mikardi?', 'یادته، بچه که بودی اینجا بازی می‌کردی؟', 'Weißt du noch, wie du als Kind hier gespielt hast?'], ['âre, yâdame. yâdesh bekheyr!', 'آره، یادمه. یادش بخیر!', 'Ja, ich erinnere mich. Das waren schöne Zeiten!']],
  ],
  16: [
    [MINA, ['be nazaret in film chetor-e?', 'به نظرت این فیلم چطوره؟', 'Wie findest du diesen Film?'], ['be nazaram khub-e.', 'به نظرم خوبه.', 'Ich finde ihn gut.']],
    [MINA, ['châyi mikhâi yâ âb?', 'چایی می‌خوای یا آب؟', 'Möchtest du Tee oder Wasser?'], ['farghi nadâre.', 'فرقی نداره.', 'Das ist egal.']],
  ],
  17: [
    [MINA, ['kojâi? gom shodi?', 'کجایی؟ گم شدی؟', 'Wo bist du? Hast du dich verlaufen?'], ['âre, gom shodam! ruberu-ye pârkam.', 'آره، گم شدم! روبه‌روی پارکم.', 'Ja, ich habe mich verlaufen! Ich bin gegenüber vom Park.']],
    [TANTE, ['madresat dur-e?', 'مدرسه‌ت دوره؟', 'Ist deine Schule weit weg?'], ['na, nazdik-e.', 'نه، نزدیکه.', 'Nein, sie ist in der Nähe.']],
  ],
  18: [
    [LADEN, ['befarmâyid, chi mikhâin?', 'بفرمایید، چی می‌خواین؟', 'Bitte schön, was möchten Sie?'], ['mersi, faghat negâh mikonam.', 'مرسی، فقط نگاه می‌کنم.', 'Danke, ich schaue nur.']],
    [LADEN, ['che rangi mikhâin?', 'چه رنگی می‌خواین؟', 'Welche Farbe möchten Sie?'], ['âbi, lotfan. in chande?', 'آبی، لطفاً. این چنده؟', 'Blau, bitte. Was kostet das?']],
  ],
  19: [
    [OMA, ['biâ bâ ham ghazâ dorost konim!', 'بیا با هم غذا درست کنیم!', 'Komm, wir kochen zusammen!'], ['bâshe! avval chi kâr konam?', 'باشه! اول چی کار کنم؟', 'Okay! Was soll ich zuerst machen?']],
    [OMA, ['inghadr namak bas-e?', 'این‌قدر نمک بسه؟', 'Reicht so viel Salz?'], ['âre, bas-e. mersi.', 'آره، بسه. مرسی.', 'Ja, das reicht. Danke.']],
  ],
  20: [
    [TANTE, ['chi shode? hâlet khub nist?', 'چی شده؟ حالت خوب نیست؟', 'Was ist los? Geht es dir nicht gut?'], ['na, saram dard mikone.', 'نه، سرم درد می‌کنه.', 'Nein, mein Kopf tut weh.']],
    [OMA, ['behtar shodi?', 'بهتر شدی؟', 'Geht es dir besser?'], ['âre, alân behtaram. negarân nabâshin!', 'آره، الان بهترم. نگران نباشین!', 'Ja, mir geht es jetzt besser. Machen Sie sich keine Sorgen!']],
  ],
  21: [
    [TANTE, ['unjâ havâ chetor-e?', 'اونجا هوا چطوره؟', 'Wie ist das Wetter bei euch?'], ['sard-e, bârun miâd.', 'سرده، بارون میاد.', 'Es ist kalt, es regnet.']],
    [OMA, ['key miâi irân?', 'کی میای ایران؟', 'Wann kommst du in den Iran?'], ['ishâllâ tâbestun. do hafte mimunam.', 'ایشالا تابستون. دو هفته می‌مونم.', 'Hoffentlich im Sommer. Ich bleibe zwei Wochen.']],
  ],
  22: [
    [MINA, ['dustet che shekliye?', 'دوستت چه شکلیه؟', 'Wie sieht dein Freund aus?'], ['ghadesh boland-e o eynak dâre.', 'قدش بلنده و عینک داره.', 'Er ist groß und hat eine Brille.']],
    [TANTE, ['dustet chetor âdamiye?', 'دوستت چطور آدمیه؟', 'Was für ein Mensch ist dein Freund?'], ['kheyli mehrabun-e. bâmazam hast.', 'خیلی مهربونه. بامزه‌م هست.', 'Er ist sehr lieb. Lustig ist er auch.']],
  ],
  23: [
    [TANTE, ['ba’d az madrese mikhâi chi kâr koni?', 'بعد از مدرسه می‌خوای چی کار کنی؟', 'Was willst du nach der Schule machen?'], ['mikhâm beram dâneshgâh.', 'می‌خوام برم دانشگاه.', 'Ich will zur Uni gehen.']],
    [TANTE, ['chi mikhâi bekhuni?', 'چی می‌خوای بخونی؟', 'Was willst du studieren?'], ['hanuz motma’en nistam. shâyad fizik.', 'هنوز مطمئن نیستم. شاید فیزیک.', 'Ich bin noch nicht sicher. Vielleicht Physik.']],
  ],
  24: [
    [OMA, ['fahmidi chi goftam?', 'فهمیدی چی گفتم؟', 'Hast du verstanden, was ich gesagt habe?'], ['na, bebakhshid. ye bâr-e dige begin, lotfan.', 'نه، ببخشید. یه بار دیگه بگین، لطفاً.', 'Nein, Entschuldigung. Sagen Sie es bitte noch einmal.']],
    [TANTE, ['fârsit kheyli khub shode!', 'فارسیت خیلی خوب شده!', 'Dein Persisch ist sehr gut geworden!'], ['jeddi? kheyli mamnun!', 'جدی؟ خیلی ممنون!', 'Echt? Vielen Dank!']],
  ],
  25: [
    [MINA, ['cherâ diruz nayumadi?', 'چرا دیروز نیومدی؟', 'Warum bist du gestern nicht gekommen?'], ['ma’zerat mikhâm, yâdam raft!', 'معذرت می‌خوام، یادم رفت!', 'Es tut mir leid, ich habe es vergessen!']],
    [MINA, ['az dastam nârâhati?', 'از دستم ناراحتی؟', 'Bist du sauer auf mich?'], ['na, eyb nadâre. âshti!', 'نه، عیب نداره. آشتی!', 'Nein, macht nichts. Alles wieder gut!']],
  ],
  26: [
    [TANTE, ['jom’e vaght dâri?', 'جمعه وقت داری؟', 'Hast du am Freitag Zeit?'], ['jom’e na. shanbe chetor-e?', 'جمعه نه. شنبه چطوره؟', 'Freitag nicht. Wie ist es mit Samstag?']],
    [TANTE, ['shâm biâ khune-ye mâ!', 'شام بیا خونه‌ی ما!', 'Komm zum Abendessen zu uns!'], ['kheyli mamnun! chizi biâram?', 'خیلی ممنون! چیزی بیارم؟', 'Vielen Dank! Soll ich etwas mitbringen?']],
  ],
  27: [
    [MINA, ['in pirhan behem miâd?', 'این پیرهن بهم میاد؟', 'Steht mir dieses Kleid?'], ['âre, kheyli behet miâd!', 'آره، خیلی بهت میاد!', 'Ja, das steht dir sehr gut!']],
    [LADEN, ['andâzatun-e?', 'اندازه‌تونه؟', 'Passt es Ihnen?'], ['na, barâm bozorg-e.', 'نه، برام بزرگه.', 'Nein, es ist mir zu groß.']],
  ],
  28: [
    [TANTE, ['to chi mikhori?', 'تو چی می‌خوری؟', 'Was isst du?'], ['man kabâb mikhoram. shomâ chi?', 'من کباب می‌خورم. شما چی؟', 'Ich nehme Kebab. Und Sie?']],
    [TANTE, ['emruz mehmun-e man!', 'امروز مهمون من!', 'Heute lade ich ein!'], ['na khâle, in daf’e nobat-e man-e!', 'نه خاله، این دفعه نوبت منه!', 'Nein, Tante, dieses Mal bin ich dran!']],
  ],
  29: [
    [TANTE, ['govâhinâme dâri?', 'گواهینامه داری؟', 'Hast du einen Führerschein?'], ['hanuz na. dâram migiram.', 'هنوز نه. دارم می‌گیرم.', 'Noch nicht. Ich mache ihn gerade.']],
    [MINA, ['kojâi? montazeretam!', 'کجایی؟ منتظرتم!', 'Wo bist du? Ich warte auf dich!'], ['tu râham. kheyli sholugh-e!', 'تو راهم. خیلی شلوغه!', 'Ich bin unterwegs. Es ist viel los!']],
  ],
  30: [
    [OMA, ['to mehmuni, beshin!', 'تو مهمونی، بشین!', 'Du bist Gast, setz dich!'], ['na, mikhâm komak konam!', 'نه، می‌خوام کمک کنم!', 'Nein, ich will helfen!']],
    [OMA, ['sofre-ro bendâz, azizam.', 'سفره رو بنداز، عزیزم.', 'Deck den Tisch, mein Lieber.'], ['chashm! ghâshoghâ kojân?', 'چشم! قاشقا کجان؟', 'Mach ich! Wo sind die Löffel?']],
  ],
  31: [
    [MINA, ['cherâ sâketi?', 'چرا ساکتی؟', 'Warum bist du so still?'], ['ye kam esteres dâram.', 'یه کم استرس دارم.', 'Ich bin etwas gestresst.']],
    [MINA, ['fardâ emtehân dâram. mitarsam!', 'فردا امتحان دارم. می‌ترسم!', 'Ich habe morgen eine Prüfung. Ich habe Angst!'], ['natars, to mituni!', 'نترس، تو می‌تونی!', 'Keine Angst, du schaffst das!']],
  ],
  32: [
    [MINA, ['cherâ javâb nemidi?', 'چرا جواب نمی‌دی؟', 'Warum antwortest du nicht?'], ['bebakhshid, alân didam!', 'ببخشید، الان دیدم!', 'Entschuldigung, ich habe es gerade erst gesehen!']],
    [OMA, ['aks-o ferestâdam. resid?', 'عکس رو فرستادم. رسید؟', 'Ich habe das Foto geschickt. Ist es angekommen?'], ['âre, resid. kheyli ghashang-e!', 'آره، رسید. خیلی قشنگه!', 'Ja, ist angekommen. Es ist sehr schön!']],
  ],
  33: [
    [MINA, ['az in âhang khoshet miâd?', 'از این آهنگ خوشت میاد؟', 'Gefällt dir dieses Lied?'], ['âre, âsheghesham! ki mikhune?', 'آره، عاشقشم! کی می‌خونه؟', 'Ja, ich liebe es! Wer singt das?']],
    [TANTE, ['pâsho, biâ beraghsim!', 'پاشو، بیا برقصیم!', 'Steh auf, komm, wir tanzen!'], ['âkhe balad nistam beraghsam!', 'آخه بلد نیستم برقصم!', 'Aber ich kann doch nicht tanzen!']],
  ],
  34: [
    [OMA, ['dustam fot karde.', 'دوستم فوت کرده.', 'Meine Freundin ist gestorben.'], ['kheyli mota’assefam. tasliyat migam.', 'خیلی متأسفم. تسلیت می‌گم.', 'Es tut mir sehr leid. Mein Beileid.']],
    [TANTE, ['emruz hâlam khub nist.', 'امروز حالم خوب نیست.', 'Heute geht es mir nicht gut.'], ['kâri az dastam bar miâd?', 'کاری از دستم برمیاد؟', 'Kann ich etwas für Sie tun?']],
  ],
  35: [
    [MINA, ['age pul dâshti, chi kâr mikardi?', 'اگه پول داشتی، چی کار می‌کردی؟', 'Was würdest du machen, wenn du Geld hättest?'], ['ye khune kenâr-e daryâ mikharidam.', 'یه خونه کنار دریا می‌خریدم.', 'Ich würde ein Haus am Meer kaufen.']],
    [OMA, ['tâbestun miâi pish-e mâ?', 'تابستون میای پیش ما؟', 'Kommst du im Sommer zu uns?'], ['age betunam, hatman miâm!', 'اگه بتونم، حتماً میام!', 'Wenn ich kann, komme ich auf jeden Fall!']],
  ],
  36: [
    [MINA, ['ye chizi ta’rif konam?', 'یه چیزی تعریف کنم؟', 'Soll ich dir was erzählen?'], ['âre, begu! chi shode?', 'آره، بگو! چی شده؟', 'Ja, erzähl! Was ist passiert?']],
    [MINA, ['yeho ye gorbe parid jelom!', 'یهو یه گربه پرید جلوم!', 'Plötzlich sprang eine Katze vor mich!'], ['jeddi? ba’desh chi shod?', 'جدی؟ بعدش چی شد؟', 'Echt? Und was ist dann passiert?']],
  ],
}

function satz(id: string, [um, fa, de]: Text): Satz {
  return { id, um, fa, de }
}

export const SCHNELLFRAGEN: SchnellFrage[] = Object.entries(NACH_LEKTION).flatMap(([nr, zeilen]) =>
  zeilen.map(([wer, frage, antwort], i) => {
    const id = `q${nr.padStart(2, '0')}-${i + 1}`
    return { id, lektion: Number(nr), wer, frage: satz(`${id}f`, frage), antwort: satz(`${id}a`, antwort) }
  }),
)
