// Datumsangaben als lokale Tage im Format JJJJ-MM-TT (ohne Uhrzeit, ohne Zeitzonen-Ärger).

export function toISO(d: Date): string {
  const j = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const t = String(d.getDate()).padStart(2, '0')
  return `${j}-${m}-${t}`
}

export function vonISO(iso: string): Date {
  const [j, m, t] = iso.split('-').map(Number)
  return new Date(j, m - 1, t)
}

export function plusTage(iso: string, tage: number): string {
  const d = vonISO(iso)
  d.setDate(d.getDate() + tage)
  return toISO(d)
}
