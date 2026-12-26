import 'fake-indexeddb/auto'
import { beforeEach, describe, expect, it } from 'vitest'
import { GoftoguDB } from './db'
import { kartenAnlegen, karteBewerten, lernzeitDazu, meldungenAlsText, melden, naechsteLektionId, schriftErledigt, schrittErledigt, verbFehler, wortLoeschen, wortSpeichern } from './aktionen'
import { BackupFehler, exportiere, pruefeBackup, spieleEin } from './backup'
import { kartenInhalt, LEKTIONEN } from '../inhalt'

let d: GoftoguDB
let n = 0
beforeEach(() => {
  d = new GoftoguDB(`test-${n++}`)
})

const TAG = '2026-12-09'

describe('Lektionsfortschritt', () => {
  it('nach „Wörter“ landen alle Ausdrücke als je zwei Karten im Kasten', async () => {
    await schrittErledigt('l01', 'dialog', TAG, d)
    expect(await d.karten.count()).toBe(0)
    await schrittErledigt('l01', 'woerter', TAG, d)
    expect(await d.karten.count()).toBe(LEKTIONEN[0].ausdruecke.length * 2)
  })

  it('Lektion ist fertig, wenn alle sechs Schritte erledigt sind', async () => {
    for (const s of ['dialog', 'woerter', 'quiz', 'bauen', 'sprechen'] as const) await schrittErledigt('l01', s, TAG, d)
    expect((await d.lektionen.get('l01'))?.fertigAm).toBeUndefined()
    await schrittErledigt('l01', 'rollenspiel', TAG, d)
    expect((await d.lektionen.get('l01'))?.fertigAm).toBe(TAG)
    expect(naechsteLektionId(await d.lektionen.toArray())).toBe('l02')
  })

  it('Karten erneut anlegen überschreibt keinen Fortschritt', async () => {
    await kartenAnlegen('l01', TAG, d)
    const k = (await d.karten.get('l01-salam:hoeren'))!
    await karteBewerten(k, 'gut', '2026-12-10', d)
    await kartenAnlegen('l01', TAG, d)
    expect((await d.karten.get('l01-salam:hoeren'))?.fach).toBe(2)
  })
})

describe('Lernzeit und Meldungen', () => {
  it('zählt Sekunden pro Tag zusammen', async () => {
    await lernzeitDazu(30, TAG, d)
    await lernzeitDazu(45, TAG, d)
    expect((await d.tage.get(TAG))?.sekunden).toBe(75)
  })

  it('Meldungen werden lesbar zum Kopieren', async () => {
    await melden({ eintragId: 'l01-salam', art: 'aussprache', notiz: 'zu schnell' }, d)
    const t = meldungenAlsText(await d.meldungen.toArray())
    expect(t).toContain('salâm')
    expect(t).toContain('Klingt falsch')
    expect(t).toContain('zu schnell')
  })
})

describe('Eigene Wörter', () => {
  it('neues Wort bekommt zwei Karten, Ändern behält den Lernstand, Löschen räumt auf', async () => {
    await kartenAnlegen('l01', TAG, d)
    const vorher = await d.karten.count()
    await wortSpeichern({ um: ' ghorme ', de: 'Eintopf', fa: '', tipp: ' ' }, undefined, TAG, d)
    const [w] = await d.eigene.toArray()
    expect(w).toMatchObject({ um: 'ghorme', de: 'Eintopf', tipp: undefined })
    expect(kartenInhalt(w.id, [w])).toEqual({ a: w, ton: false })
    const k = (await d.karten.get(`${w.id}:hoeren`))!
    await karteBewerten(k, 'gut', TAG, d)
    await wortSpeichern({ um: 'ghorme sabzi', de: 'Kräutereintopf', fa: 'قرمه سبزی' }, w.id, TAG, d)
    expect((await d.eigene.get(w.id))?.de).toBe('Kräutereintopf')
    expect((await d.karten.get(k.id))?.fach).toBe(2)
    expect(await d.karten.count()).toBe(vorher + 2)
    await wortLoeschen(w.id, d)
    expect(await d.eigene.count()).toBe(0)
    expect(await d.karten.count()).toBe(vorher)
  })

  it('speichert nichts ohne Persisch oder Deutsch', async () => {
    await expect(wortSpeichern({ um: ' ', de: 'x', fa: '' }, undefined, TAG, d)).rejects.toThrow()
    expect(await d.karten.count()).toBe(0)
  })

  it('kommt ins Backup und wieder heraus', async () => {
    await wortSpeichern({ um: 'nun', de: 'Brot', fa: '' }, undefined, TAG, d)
    const ziel = new GoftoguDB(`test-eigene-${n}`)
    await spieleEin(ziel, pruefeBackup(JSON.parse(JSON.stringify(await exportiere(d)))))
    expect((await ziel.eigene.toArray())[0].um).toBe('nun')
    expect(await ziel.karten.count()).toBe(2)
  })
})

describe('Verbformen im Karteikasten', () => {
  it('legt nur die falsche Richtung an und wirft eine sichere Karte zurück', async () => {
    await verbFehler('v-raftan-f1', 'sprechen', TAG, d)
    expect(await d.karten.toArray()).toMatchObject([{ id: 'v-raftan-f1:sprechen', fach: 1, faellig: '2026-12-10' }])
    expect(kartenInhalt('v-raftan-f1', [])).toMatchObject({ a: { um: 'man raftam' }, ton: true })
    await d.karten.update('v-raftan-f1:sprechen', { fach: 4, faellig: '2026-12-20', wiederholungen: 3 })
    await verbFehler('v-raftan-f1', 'sprechen', TAG, d)
    expect(await d.karten.get('v-raftan-f1:sprechen')).toMatchObject({ fach: 1, faellig: '2026-12-10', wiederholungen: 3 })
    await d.karten.update('v-raftan-f1:sprechen', { faellig: '2026-12-01' })
    await verbFehler('v-raftan-f1', 'sprechen', TAG, d)
    expect((await d.karten.get('v-raftan-f1:sprechen'))?.faellig).toBe('2026-12-01')
  })
})

describe('Backup', () => {
  it('nimmt den Schrift-Kurs mit und liest auch alte Backups ohne ihn ein', async () => {
    await schriftErledigt('s1', TAG, d)
    await schriftErledigt('s1', '2027-01-01', d)
    const b = pruefeBackup(JSON.parse(JSON.stringify(await exportiere(d))))
    const neu = new GoftoguDB(`test-schrift-${n}`)
    await spieleEin(neu, b)
    expect(await neu.schrift.toArray()).toEqual([{ id: 's1', fertigAm: TAG }])
    await spieleEin(neu, pruefeBackup({ app: 'goftogu', version: 1, daten: { lektionen: [{ id: 'l01', erledigt: [] }] } }))
    expect(await neu.lektionen.count()).toBe(1)
  })

  it('exportieren und in eine leere Datenbank einlesen', async () => {
    await schrittErledigt('l01', 'woerter', TAG, d)
    await lernzeitDazu(120, TAG, d)
    const b = pruefeBackup(JSON.parse(JSON.stringify(await exportiere(d))))
    const ziel = new GoftoguDB(`test-${n++}`)
    await spieleEin(ziel, b)
    expect(await ziel.karten.count()).toBe(20)
    expect((await ziel.tage.get(TAG))?.sekunden).toBe(120)
  })

  it('lehnt fremde oder kaputte Dateien verständlich ab', () => {
    expect(() => pruefeBackup({ app: 'mein-tag', version: 1, daten: {} })).toThrow(BackupFehler)
    expect(() => pruefeBackup({ app: 'goftogu', version: 99, daten: {} })).toThrow(/neueren Version/)
    expect(() => pruefeBackup({ app: 'goftogu', version: 1, daten: { karten: [{ x: 1 }] } })).toThrow(/beschädigt/)
  })
})
