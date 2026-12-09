import type { Schritt } from '../db/db'

export const SCHRITT_INFO: Record<Schritt, { titel: string; kurz: string }> = {
  dialog: { titel: 'Dialog hören', kurz: 'Erst nur zuhören, dann mitlesen' },
  woerter: { titel: 'Wörter und Sätze', kurz: 'Jeden Ausdruck anhören und verstehen' },
  quiz: { titel: 'Hören-Quiz', kurz: 'Hören und die Bedeutung wählen' },
  bauen: { titel: 'Sätze bauen', kurz: 'Bausteine in die richtige Reihenfolge bringen' },
  sprechen: { titel: 'Nachsprechen', kurz: 'Aufnehmen und mit dem Vorbild vergleichen' },
  rollenspiel: { titel: 'Rollenspiel', kurz: 'Ein echtes Gespräch mit ChatGPT' },
}
