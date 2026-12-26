// JSON-Backup: Lernstand exportieren und wieder einlesen (auch zum Umziehen zwischen Safari und Home-Bildschirm-App).

import { BACKUP_TABELLEN, type BackupTabelle, type GoftoguDB } from './db'

export const BACKUP_APP = 'goftogu'
export const BACKUP_VERSION = 3

export interface Backup {
  app: typeof BACKUP_APP
  version: number
  exportiertAm: string
  daten: Partial<Record<BackupTabelle, unknown[]>>
}

export class BackupFehler extends Error {}

export async function exportiere(d: GoftoguDB, jetzt = new Date()): Promise<Backup> {
  const daten: Backup['daten'] = {}
  for (const t of BACKUP_TABELLEN) daten[t] = await d.table(t).toArray()
  return { app: BACKUP_APP, version: BACKUP_VERSION, exportiertAm: jetzt.toISOString(), daten }
}

export function pruefeBackup(roh: unknown): Backup {
  if (typeof roh !== 'object' || roh === null) throw new BackupFehler('Die Datei enthält kein gültiges Backup.')
  const b = roh as Partial<Backup>
  if (b.app !== BACKUP_APP) throw new BackupFehler('Die Datei ist kein Backup von Goftogu.')
  if (typeof b.version !== 'number' || b.version > BACKUP_VERSION) {
    throw new BackupFehler('Das Backup stammt aus einer neueren Version. Lade die App neu und versuche es nochmal.')
  }
  if (typeof b.daten !== 'object' || b.daten === null) throw new BackupFehler('Im Backup fehlen die Daten.')
  for (const [name, zeilen] of Object.entries(b.daten)) {
    if (!(BACKUP_TABELLEN as readonly string[]).includes(name)) throw new BackupFehler(`Unbekannter Bereich „${name}“ im Backup.`)
    if (!Array.isArray(zeilen) || zeilen.some((z) => typeof z !== 'object' || z === null || typeof (z as { id?: unknown }).id !== 'string')) {
      throw new BackupFehler(`Der Bereich „${name}“ ist beschädigt.`)
    }
  }
  return b as Backup
}

/** Ersetzt den Lernstand komplett durch das Backup. */
export async function spieleEin(d: GoftoguDB, b: Backup) {
  await d.transaction('rw', BACKUP_TABELLEN.map((t) => d.table(t)), async () => {
    for (const t of BACKUP_TABELLEN) {
      await d.table(t).clear()
      const zeilen = b.daten[t]
      if (zeilen?.length) await d.table(t).bulkPut(zeilen)
    }
  })
}
