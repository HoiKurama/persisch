import type { Lektion } from './typen.ts'

export const lektion36: Lektion = {
  id: 'l36',
  nr: 36,
  titel: 'Spannend erzählen',
  kurz: 'Eine kleine Geschichte erzählen, bei der alle zuhören.',
  einleitung:
    'Jetzt bist du dran. Mit ein paar Wörtern wie yeho (plötzlich) und âkharesh (am Ende) wird aus einem Erlebnis eine gute Geschichte.',
  dialog: {
    szene: 'Sâm kommt nass zur Tür herein und muss sofort etwas loswerden.',
    zeilen: [
      { id: 'd36-1', sprecher: 'Sâm', stimme: 'farid', fa: 'خاله، بذارین یه چیزی تعریف کنم!', um: 'khâle, bezârin ye chizi ta’rif konam!', de: 'Tante, ich muss Ihnen etwas erzählen!' },
      { id: 'd36-2', sprecher: 'Tante', stimme: 'dilara', fa: 'بگو ببینم، چی شده؟', um: 'begu bebinam, chi shode?', de: 'Erzähl mal, was ist passiert?' },
      { id: 'd36-3', sprecher: 'Sâm', stimme: 'farid', fa: 'داشتم میومدم خونه، یهو یه گربه پرید جلوم!', um: 'dâshtam miumadam khune, yeho ye gorbe parid jelom!', de: 'Ich war gerade auf dem Heimweg, da sprang plötzlich eine Katze vor mich!' },
      { id: 'd36-4', sprecher: 'Tante', stimme: 'dilara', fa: 'خب، بعدش چی شد؟', um: 'khob, ba’desh chi shod?', de: 'Und was ist dann passiert?' },
      { id: 'd36-5', sprecher: 'Sâm', stimme: 'farid', fa: 'ترسیدم و افتادم تو آب!', um: 'tarsidam o oftâdam tu âb!', de: 'Ich habe mich erschreckt und bin ins Wasser gefallen!' },
      { id: 'd36-6', sprecher: 'Tante', stimme: 'dilara', fa: 'وای خدا! چیزیت که نشد؟', um: 'vây khodâ! chizit ke nashod?', de: 'Oh Gott! Dir ist doch nichts passiert?' },
      { id: 'd36-7', sprecher: 'Sâm', stimme: 'farid', fa: 'نه، ولی همه داشتن می‌خندیدن!', um: 'na, vali hame dâshtan mikhandidan!', de: 'Nein, aber alle haben gelacht!' },
    ],
  },
  ausdruecke: [
    { id: 'l36-tarif', fa: 'یه چیزی تعریف کنم؟', um: 'ye chizi ta’rif konam?', de: 'Soll ich dir was erzählen?' },
    { id: 'l36-bezarbegam', fa: 'بذار بگم.', um: 'bezâr begam.', de: 'Lass mich ausreden. / Lass mich erzählen.' },
    { id: 'l36-dashtammiraftam', fa: 'داشتم می‌رفتم خونه.', um: 'dâshtam miraftam khune.', de: 'Ich war gerade auf dem Heimweg.' },
    { id: 'l36-yeho', fa: 'یهو', um: 'yeho', de: 'plötzlich' },
    { id: 'l36-badesh', fa: 'بعدش چی شد؟', um: 'ba’desh chi shod?', de: 'Was ist dann passiert?', tipp: 'Damit zeigst du beim Zuhören, dass es dich interessiert.' },
    { id: 'l36-avval', fa: 'اول، بعد، آخرش', um: 'avval, ba’d, âkharesh', de: 'zuerst, dann, am Ende' },
    { id: 'l36-bavaram', fa: 'باورم نمی‌شد!', um: 'bâvaram nemishod!', de: 'Ich konnte es nicht glauben!' },
    { id: 'l36-bavarkon', fa: 'باور کن!', um: 'bâvar kon!', de: 'Glaub mir!' },
    { id: 'l36-khande', fa: 'از خنده مردم!', um: 'az khande mordam!', de: 'Ich habe mich totgelacht!', tts: 'از خنده مُردَم!' },
    { id: 'l36-kholase', fa: 'خلاصه…', um: 'kholâse…', de: 'kurz gesagt …', tipp: 'So kommst du zum Schluss, wenn die Geschichte zu lang wird.' },
  ],
  grammatik: [
    {
      titel: 'Gerade, als …',
      text:
        'dâshtam + mi- + Vergangenheit beschreibt, was gerade lief, als etwas passierte: dâshtam ghazâ mikhordam, yeho telefon zang zad (Ich aß gerade, da klingelte plötzlich das Telefon).',
    },
    {
      titel: 'So baust du eine Geschichte',
      text:
        'Fang mit Zeit und Ort an (diruz tu madrese budam), dann kommt yeho …, dann ba’desh … und zum Schluss âkharesh … oder kholâse …. Kurze Sätze wirken am besten.',
    },
  ],
  rollenspiel: {
    rolle: 'meine Tante (khâle), die gern Geschichten hört und viel nachfragt',
    szene: 'Mir ist heute etwas Lustiges passiert und ich erzähle es meiner Tante.',
    aufgaben: ['Fang spannend an (ye chizi ta’rif konam?)', 'Benutze yeho, ba’desh und âkharesh', 'Antworte auf ihre Nachfragen'],
  },
}
