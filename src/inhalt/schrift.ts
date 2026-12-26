// Schrift-Kurs: 32 Buchstaben in 8 Einheiten. Jede Einheit liest nur Wörter aus Buchstaben, die schon dran waren
// (geprüft in inhalt.test.ts). Tondateien: s-<id>.m4a für Buchstabennamen und Wörter.

export interface Buchstabe {
  id: string
  zeichen: string
  /** Name des Buchstabens in Umschrift */
  name: string
  /** Laut in Umschrift, siehe config/umschrift.ts */
  laut: string
  /** Woran man ihn erkennt oder worauf man achten muss */
  tipp: string
  /** false: verbindet sich nicht mit dem nächsten Buchstaben (nur 7 Stück) */
  verbindet: boolean
  /** Text für die Sprachausgabe (der Name, ausgeschrieben) */
  tts: string
}

export interface LeseWort {
  id: string
  fa: string
  um: string
  de: string
  tts?: string
}

export interface SchriftEinheit {
  id: string
  nr: number
  titel: string
  /** Was man vor den Buchstaben wissen sollte */
  einleitung: string
  buchstaben: Buchstabe[]
  woerter: LeseWort[]
}

export const SCHRIFT: SchriftEinheit[] = [
  {
    id: 's1',
    nr: 1,
    titel: 'Der Anfang',
    einleitung:
      'Persisch liest du von rechts nach links. Die Buchstaben eines Wortes hängen meist zusammen und sehen am Anfang, in der Mitte und am Ende etwas anders aus. Achte immer auf die Punkte: Sie machen den Unterschied.',
    buchstaben: [
      { id: 'alef', zeichen: 'ا', name: 'alef', laut: 'â', verbindet: false, tts: 'اَلِف', tipp: 'Ein senkrechter Strich. In der Mitte und am Ende meist â. Am Wortanfang steht für â ein Dach darauf: آ. Ohne Dach steht er am Anfang für a, e oder o.' },
      { id: 'be', zeichen: 'ب', name: 'be', laut: 'b', verbindet: true, tts: 'بِه', tipp: 'Eine Schale mit einem Punkt darunter.' },
      { id: 'pe', zeichen: 'پ', name: 'pe', laut: 'p', verbindet: true, tts: 'پِه', tipp: 'Dieselbe Schale mit drei Punkten darunter.' },
      { id: 'te', zeichen: 'ت', name: 'te', laut: 't', verbindet: true, tts: 'تِه', tipp: 'Dieselbe Schale mit zwei Punkten darüber.' },
    ],
    woerter: [
      { id: 'ab', fa: 'آب', um: 'âb', de: 'Wasser' },
      { id: 'baba', fa: 'بابا', um: 'bâbâ', de: 'Papa' },
      { id: 'pa', fa: 'پا', um: 'pâ', de: 'Fuß, Bein' },
      { id: 'tab', fa: 'تاب', um: 'tâb', de: 'Schaukel' },
    ],
  },
  {
    id: 's2',
    nr: 2,
    titel: 'Kurze Vokale fehlen',
    einleitung:
      'Die kurzen Vokale a, e und o schreibt man normalerweise nicht. من besteht nur aus m und n, gelesen wird es man (ich). Die fehlenden Vokale erkennst du, weil du das Wort schon kennst.',
    buchstaben: [
      { id: 'mim', zeichen: 'م', name: 'mim', laut: 'm', verbindet: true, tts: 'میم', tipp: 'Ein kleiner Kreis, am Wortende mit einem Schwanz nach unten.' },
      { id: 'nun', zeichen: 'ن', name: 'nun', laut: 'n', verbindet: true, tts: 'نون', tipp: 'Eine tiefe Schale mit einem Punkt darüber. Am Anfang und in der Mitte nur ein Zacken mit Punkt.' },
      { id: 'ye', zeichen: 'ی', name: 'ye', laut: 'i / y', verbindet: true, tts: 'یِه', tipp: 'Am Anfang und in der Mitte hat er zwei Punkte darunter, am Ende keine. Steht für i oder y.' },
      { id: 'dal', zeichen: 'د', name: 'dâl', laut: 'd', verbindet: false, tts: 'دال', tipp: 'Ein kleiner Winkel. Verbindet sich nicht nach links.' },
    ],
    woerter: [
      { id: 'man', fa: 'من', um: 'man', de: 'ich', tts: 'مَن' },
      { id: 'maman', fa: 'مامان', um: 'mâmân', de: 'Mama' },
      { id: 'dayi', fa: 'دایی', um: 'dâyi', de: 'Onkel (Bruder der Mutter)' },
      { id: 'bia', fa: 'بیا', um: 'biâ', de: 'komm' },
      { id: 'nim', fa: 'نیم', um: 'nim', de: 'halb' },
    ],
  },
  {
    id: 's3',
    nr: 3,
    titel: 'Buchstaben, die loslassen',
    einleitung:
      'Sieben Buchstaben verbinden sich nie mit dem nächsten: ا د ذ ر ز ژ و. Danach entsteht eine kleine Lücke mitten im Wort. Ein neues Wort beginnt dort aber nicht.',
    buchstaben: [
      { id: 'vav', zeichen: 'و', name: 'vâv', laut: 'u / v', verbindet: false, tts: 'واو', tipp: 'Ein Kringel mit Schwanz. Meist u, am Wortanfang v, manchmal o.' },
      { id: 're', zeichen: 'ر', name: 're', laut: 'r', verbindet: false, tts: 'رِه', tipp: 'Ein Bogen unter die Zeile. Flacher und länger als د.' },
      { id: 'ze', zeichen: 'ز', name: 'ze', laut: 'z', verbindet: false, tts: 'زِه', tipp: 'Wie ر, mit einem Punkt darüber.' },
      { id: 'he2', zeichen: 'ه', name: 'he', laut: 'h', verbindet: true, tts: 'هِه', tipp: 'Verändert sich stark: am Anfang wie zwei Schlaufen, allein ein Tropfen. Am Wortende spricht man statt h oft e.' },
    ],
    woerter: [
      { id: 'nun-brot', fa: 'نون', um: 'nun', de: 'Brot' },
      { id: 'dah', fa: 'ده', um: 'dah', de: 'zehn', tts: 'دَه' },
      { id: 'ruz', fa: 'روز', um: 'ruz', de: 'Tag' },
      { id: 'baradar', fa: 'برادر', um: 'barâdar', de: 'Bruder' },
      { id: 'hame', fa: 'همه', um: 'hame', de: 'alle' },
      { id: 'zud', fa: 'زود', um: 'zud', de: 'früh, schnell' },
    ],
  },
  {
    id: 's4',
    nr: 4,
    titel: 'Endlich salâm',
    einleitung: 'Mit diesen vier Buchstaben kannst du das wichtigste Wort lesen: سلام. Darin steckt eine Besonderheit: ل und ا verschmelzen zu einem eigenen Zeichen, لا.',
    buchstaben: [
      { id: 'sin', zeichen: 'س', name: 'sin', laut: 's', verbindet: true, tts: 'سین', tipp: 'Drei kleine Zacken, ohne Punkte.' },
      { id: 'shin', zeichen: 'ش', name: 'shin', laut: 'sh', verbindet: true, tts: 'شین', tipp: 'Wie س, mit drei Punkten darüber.' },
      { id: 'lam', zeichen: 'ل', name: 'lâm', laut: 'l', verbindet: true, tts: 'لام', tipp: 'Ein hoher Haken. Anders als ا verbindet er sich nach links.' },
      { id: 'kaf', zeichen: 'ک', name: 'kâf', laut: 'k', verbindet: true, tts: 'کاف', tipp: 'Ein hoher Strich mit einem schrägen Dach.' },
    ],
    woerter: [
      { id: 'salam', fa: 'سلام', um: 'salâm', de: 'Hallo' },
      { id: 'esm', fa: 'اسم', um: 'esm', de: 'Name' },
      { id: 'shab', fa: 'شب', um: 'shab', de: 'Nacht, Abend' },
      { id: 'yek', fa: 'یک', um: 'yek', de: 'eins' },
      { id: 'ketab', fa: 'کتاب', um: 'ketâb', de: 'Buch' },
      { id: 'sib', fa: 'سیب', um: 'sib', de: 'Apfel' },
    ],
  },
  {
    id: 's5',
    nr: 5,
    titel: 'Die Bauchigen',
    einleitung: 'Vier Buchstaben mit derselben Form und einem dicken Bauch am Wortende. Nur die Punkte unterscheiden sie. In خوا spricht man das و nicht mit: خواهر liest man khâhar.',
    buchstaben: [
      { id: 'jim', zeichen: 'ج', name: 'jim', laut: 'j', verbindet: true, tts: 'جیم', tipp: 'Ein Punkt im Bauch.' },
      { id: 'che', zeichen: 'چ', name: 'che', laut: 'ch', verbindet: true, tts: 'چِه', tipp: 'Drei Punkte im Bauch.' },
      { id: 'he1', zeichen: 'ح', name: 'he', laut: 'h', verbindet: true, tts: 'حِه', tipp: 'Ohne Punkt. Klingt genau wie ه.' },
      { id: 'khe', zeichen: 'خ', name: 'khe', laut: 'kh', verbindet: true, tts: 'خِه', tipp: 'Ein Punkt darüber.' },
    ],
    woerter: [
      { id: 'khub', fa: 'خوب', um: 'khub', de: 'gut' },
      { id: 'khale', fa: 'خاله', um: 'khâle', de: 'Tante (Schwester der Mutter)' },
      { id: 'chayi', fa: 'چایی', um: 'châyi', de: 'Tee' },
      { id: 'jun', fa: 'جون', um: 'jun', de: 'lieb (hinter Namen)' },
      { id: 'hala', fa: 'حالا', um: 'hâlâ', de: 'jetzt' },
      { id: 'khahar', fa: 'خواهر', um: 'khâhar', de: 'Schwester' },
    ],
  },
  {
    id: 's6',
    nr: 6,
    titel: 'Köpfe mit Punkten',
    einleitung: 'ف und ق haben einen runden Kopf und unterscheiden sich durch einen oder zwei Punkte. ق und غ klingen im Teheraner Persisch gleich: beide gh.',
    buchstaben: [
      { id: 'gaf', zeichen: 'گ', name: 'gâf', laut: 'g', verbindet: true, tts: 'گاف', tipp: 'Wie ک, mit einem zweiten Strich im Dach.' },
      { id: 'fe', zeichen: 'ف', name: 'fe', laut: 'f', verbindet: true, tts: 'فِه', tipp: 'Runder Kopf mit einem Punkt, am Ende eine flache Schale.' },
      { id: 'ghaf', zeichen: 'ق', name: 'ghâf', laut: 'gh', verbindet: true, tts: 'قاف', tipp: 'Runder Kopf mit zwei Punkten, am Ende eine tiefe Schale.' },
      { id: 'gheyn', zeichen: 'غ', name: 'gheyn', laut: 'gh', verbindet: true, tts: 'غِین', tipp: 'Vorne offen wie eine kleine 3 von hinten, ein Punkt darüber.' },
    ],
    woerter: [
      { id: 'bozorg', fa: 'بزرگ', um: 'bozorg', de: 'groß' },
      { id: 'farsi', fa: 'فارسی', um: 'fârsi', de: 'Persisch' },
      { id: 'ghashang', fa: 'قشنگ', um: 'ghashang', de: 'schön' },
      { id: 'barf', fa: 'برف', um: 'barf', de: 'Schnee' },
      { id: 'gol', fa: 'گل', um: 'gol', de: 'Blume', tts: 'گُل' },
      { id: 'chagh', fa: 'چاق', um: 'châgh', de: 'dick' },
    ],
  },
  {
    id: 's7',
    nr: 7,
    titel: 'Eyn und die Seltenen',
    einleitung: 'ع hat keinen eigenen Klang. Am Wortanfang hörst du nur den Vokal danach, in der Mitte einen kurzen Stopp (’). ذ und ژ sind seltener, sehen aber wie alte Bekannte aus.',
    buchstaben: [
      { id: 'eyn', zeichen: 'ع', name: 'eyn', laut: '’', verbindet: true, tts: 'عِین', tipp: 'Wie غ, aber ohne Punkt.' },
      { id: 'zal', zeichen: 'ذ', name: 'zâl', laut: 'z', verbindet: false, tts: 'ذال', tipp: 'Wie د, mit einem Punkt darüber. Klingt wie ز.' },
      { id: 'zhe', zeichen: 'ژ', name: 'zhe', laut: 'zh', verbindet: false, tts: 'ژِه', tipp: 'Wie ز, aber mit drei Punkten.' },
    ],
    woerter: [
      { id: 'amu', fa: 'عمو', um: 'amu', de: 'Onkel (Bruder des Vaters)' },
      { id: 'amme', fa: 'عمه', um: 'amme', de: 'Tante (Schwester des Vaters)' },
      { id: 'azizam', fa: 'عزیزم', um: 'azizam', de: 'mein Schatz' },
      { id: 'saat', fa: 'ساعت', um: 'sâ’at', de: 'Uhr, Stunde' },
      { id: 'ghaza', fa: 'غذا', um: 'ghazâ', de: 'Essen' },
      { id: 'zhale', fa: 'ژاله', um: 'zhâle', de: 'Tau (auch ein Vorname)' },
    ],
  },
  {
    id: 's8',
    nr: 8,
    titel: 'Gleicher Klang, andere Form',
    einleitung: 'Diese fünf stehen vor allem in Wörtern aus dem Arabischen. Sie klingen wie Buchstaben, die du schon kennst. Beim Lesen reicht es, sie zu erkennen. Danach kennst du das ganze Alphabet.',
    buchstaben: [
      { id: 'se', zeichen: 'ث', name: 'se', laut: 's', verbindet: true, tts: 'ثِه', tipp: 'Die Schale von ب mit drei Punkten darüber. Klingt wie س.' },
      { id: 'sad', zeichen: 'ص', name: 'sâd', laut: 's', verbindet: true, tts: 'صاد', tipp: 'Eine liegende Schlaufe. Klingt wie س.' },
      { id: 'zad', zeichen: 'ض', name: 'zâd', laut: 'z', verbindet: true, tts: 'ضاد', tipp: 'Wie ص, mit einem Punkt. Klingt wie ز.' },
      { id: 'ta', zeichen: 'ط', name: 'tâ', laut: 't', verbindet: true, tts: 'طا', tipp: 'Eine Schlaufe mit einem hohen Strich. Klingt wie ت.' },
      { id: 'za', zeichen: 'ظ', name: 'zâ', laut: 'z', verbindet: true, tts: 'ظا', tipp: 'Wie ط, mit einem Punkt. Klingt wie ز.' },
    ],
    woerter: [
      { id: 'sobh', fa: 'صبح', um: 'sobh', de: 'Morgen' },
      { id: 'hazer', fa: 'حاضر', um: 'hâzer', de: 'fertig, bereit' },
      { id: 'khodahafez', fa: 'خداحافظ', um: 'khodâhâfez', de: 'Tschüss' },
      { id: 'tala', fa: 'طلا', um: 'talâ', de: 'Gold' },
      { id: 'mesl', fa: 'مثل', um: 'mesl', de: 'wie, ähnlich', tts: 'مِثل' },
      { id: 'sad-hundert', fa: 'صد', um: 'sad', de: 'hundert', tts: 'صَد' },
    ],
  },
]

export const ALLE_BUCHSTABEN: Buchstabe[] = SCHRIFT.flatMap((e) => e.buchstaben)

export function schriftEinheit(id: string): SchriftEinheit | undefined {
  return SCHRIFT.find((e) => e.id === id)
}

/** ID der Tondatei zu einem Buchstaben oder Lesewort. */
export function schriftTonId(eintrag: { id: string }): string {
  return `s-${eintrag.id}`
}

const ZWJ = '\u200d' // unsichtbarer Verbinder: zeigt die Form, die ein Buchstabe neben einem Nachbarn hat

/** Wie der Buchstabe allein, am Anfang, in der Mitte und am Ende eines Wortes aussieht. */
export function formen(b: Buchstabe): { wo: string; form: string }[] {
  const { zeichen: z, verbindet } = b
  return [
    { wo: 'allein', form: z },
    { wo: 'Anfang', form: verbindet ? z + ZWJ : z },
    { wo: 'Mitte', form: verbindet ? ZWJ + z + ZWJ : ZWJ + z },
    { wo: 'Ende', form: ZWJ + z },
  ]
}
