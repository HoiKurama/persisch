import { useEffect } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router'
import { SCHRITT_INFO } from '../../config/schritte'
import { schrittErledigt } from '../../db/aktionen'
import { SCHRITTE, type Schritt } from '../../db/db'
import { useLernzeit } from '../../db/hooks'
import { lektion } from '../../inhalt'
import type { Lektion } from '../../inhalt/typen'
import { stoppe } from '../../ton/ton'
import { IconSchliessen } from '../../ui/Icons'
import { BauenSchritt } from './BauenSchritt'
import { DialogSchritt } from './DialogSchritt'
import { QuizSchritt } from './QuizSchritt'
import { RollenspielSchritt } from './RollenspielSchritt'
import { SprechenSchritt } from './SprechenSchritt'
import { WoerterSchritt } from './WoerterSchritt'

export interface SchrittProps {
  l: Lektion
  fertig: () => void
}

const INHALT: Record<Schritt, (p: SchrittProps) => React.ReactNode> = {
  dialog: DialogSchritt,
  woerter: WoerterSchritt,
  quiz: QuizSchritt,
  bauen: BauenSchritt,
  sprechen: SprechenSchritt,
  rollenspiel: RollenspielSchritt,
}

export function SchrittSeite() {
  const { id = '', schritt = '' } = useParams()
  const nav = useNavigate()
  const l = lektion(id)
  useLernzeit()
  useEffect(() => () => stoppe(), [schritt])

  if (!l || !(SCHRITTE as readonly string[]).includes(schritt)) return <Navigate to="/lektionen" replace />
  const s = schritt as Schritt
  const i = SCHRITTE.indexOf(s)
  const Inhalt = INHALT[s]

  async function fertig() {
    await schrittErledigt(l!.id, s)
    const weiter = SCHRITTE[i + 1]
    nav(weiter ? `/lektion/${l!.id}/${weiter}` : `/lektion/${l!.id}`, { replace: true })
  }

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-[560px] flex-col px-4 pb-[max(20px,env(safe-area-inset-bottom))] pt-[max(8px,env(safe-area-inset-top))]">
      <header className="mb-4 flex items-center gap-2">
        <Link to={`/lektion/${l.id}`} aria-label="Schritt verlassen" className="-ml-2 flex size-11 items-center justify-center rounded-xl text-tinte-2 hover:bg-flaeche-2">
          <IconSchliessen />
        </Link>
        <div className="min-w-0 flex-1">
          <p className="text-[13px] text-tinte-2">
            Lektion {l.nr} · Schritt {i + 1} von {SCHRITTE.length}
          </p>
          <h1 className="truncate text-lg font-bold leading-tight">{SCHRITT_INFO[s].titel}</h1>
        </div>
      </header>
      {/* key: beim Wechsel des Schritts startet der Inhalt frisch */}
      <Inhalt key={s} l={l} fertig={fertig} />
    </main>
  )
}
