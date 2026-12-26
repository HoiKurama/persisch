// Alles, was Daten verändert, an einem Ort (damit die Seiten schlank bleiben).

import { lektion, LEKTIONEN, tonEintrag } from '../inhalt'
import { toISO } from '../logic/datum'
import { bewerte, neueKarten, type Bewertung, type Karte } from '../logic/leitner'
import { db, SCHRITTE, standardEinstellungen, type Einstellungen, type GoftoguDB, type Meldung, type Schritt } from './db'

export function heute(): string {
  return toISO(new Date())
}

export async function speichereEinstellungen(teil: Partial<Einstellungen>, d: GoftoguDB = db) {
  const alt = (await d.einstellungen.get('app')) ?? standardEinstellungen()
  await d.einstellungen.put({ ...alt, ...teil, id: 'app' })
}

/** Markiert einen Lektionsschritt als erledigt. Nach „Wörter“ kommen die Ausdrücke in den Karteikasten. */
export async function schrittErledigt(lektionId: string, schritt: Schritt, tag = heute(), d: GoftoguDB = db) {
  await d.transaction('rw', d.lektionen, d.karten, async () => {
    const alt = (await d.lektionen.get(lektionId)) ?? { id: lektionId, erledigt: [] }
    const erledigt = alt.erledigt.includes(schritt) ? alt.erledigt : [...alt.erledigt, schritt]
    const fertig = SCHRITTE.every((s) => erledigt.includes(s))
    await d.lektionen.put({ ...alt, erledigt, fertigAm: alt.fertigAm ?? (fertig ? tag : undefined) })
    if (schritt === 'woerter') await kartenAnlegen(lektionId, tag, d)
  })
}

/** Legt fehlende Karten einer Lektion an. Vorhandene bleiben, wie sie sind. */
export async function kartenAnlegen(lektionId: string, tag: string, d: GoftoguDB = db) {
  const l = lektion(lektionId)
  if (!l) return
  const neu = l.ausdruecke.flatMap((a) => neueKarten(a.id, tag))
  const vorhanden = new Set((await d.karten.bulkGet(neu.map((k) => k.id))).filter(Boolean).map((k) => k!.id))
  await d.karten.bulkPut(neu.filter((k) => !vorhanden.has(k.id)))
}

export async function karteBewerten(k: Karte, b: Bewertung, tag = heute(), d: GoftoguDB = db): Promise<Karte> {
  const neu = bewerte(k, b, tag)
  await d.karten.put(neu)
  return neu
}

/** Merkt sich eine geschaffte Einheit im Schrift-Kurs (das erste Datum bleibt). */
export async function schriftErledigt(id: string, tag = heute(), d: GoftoguDB = db) {
  if (!(await d.schrift.get(id))) await d.schrift.put({ id, fertigAm: tag })
}

export async function geschichteErledigt(id: string, tag = heute(), d: GoftoguDB = db) {
  if (!(await d.geschichten.get(id))) await d.geschichten.put({ id, fertigAm: tag })
}

/** Zählt Lernzeit für heute hoch. */
export async function lernzeitDazu(sekunden: number, tag = heute(), d: GoftoguDB = db) {
  await d.transaction('rw', d.tage, async () => {
    const alt = await d.tage.get(tag)
    await d.tage.put({ id: tag, sekunden: (alt?.sekunden ?? 0) + sekunden })
  })
}

export async function melden(m: Omit<Meldung, 'id' | 'am'>, d: GoftoguDB = db) {
  await d.meldungen.put({ ...m, id: crypto.randomUUID(), am: new Date().toISOString() })
}

/** Erste Lektion, die noch nicht fertig ist. */
export function naechsteLektionId(staende: { id: string; fertigAm?: string }[]): string | null {
  const fertig = new Set(staende.filter((s) => s.fertigAm).map((s) => s.id))
  return LEKTIONEN.find((l) => !fertig.has(l.id))?.id ?? null
}

/** Text der Meldungen zum Kopieren (z. B. um ihn Claude zu schicken). */
export function meldungenAlsText(meldungen: Meldung[]): string {
  const art = { aussprache: 'Klingt falsch', uebersetzung: 'Übersetzung stimmt nicht', anderes: 'Anderes' }
  return meldungen
    .map((m) => {
      const z = tonEintrag(m.eintragId)
      const was = z ? `${z.um} – ${z.fa} – „${z.de}“` : m.eintragId
      return `- [${m.eintragId}] ${art[m.art]}: ${was}${m.notiz ? `\n  Notiz: ${m.notiz}` : ''}`
    })
    .join('\n')
}
