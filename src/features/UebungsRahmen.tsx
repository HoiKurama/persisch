import { useEffect, type ReactNode } from 'react'
import { Link } from 'react-router'
import { useLernzeit } from '../db/hooks'
import { stoppe } from '../ton/ton'
import { IconSchliessen } from '../ui/Icons'

/** Vollbild-Rahmen für Übungen: Schließen-Knopf, Titel, zählt Lernzeit. */
export function UebungsRahmen({ zurueck, ueber, titel, children }: { zurueck: string; ueber: string; titel: string; children: ReactNode }) {
  useLernzeit()
  useEffect(() => () => stoppe(), [])
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-[560px] flex-col px-4 pb-[max(20px,env(safe-area-inset-bottom))] pt-[max(8px,env(safe-area-inset-top))]">
      <header className="mb-4 flex items-center gap-2">
        <Link to={zurueck} aria-label="Übung verlassen" className="-ml-2 flex size-11 items-center justify-center rounded-xl text-tinte-2 hover:bg-flaeche-2">
          <IconSchliessen />
        </Link>
        <div className="min-w-0 flex-1">
          <p className="text-[13px] text-tinte-2">{ueber}</p>
          <h1 className="truncate text-lg font-bold leading-tight">{titel}</h1>
        </div>
      </header>
      {children}
    </main>
  )
}

export function Geschafft({ fehler, text, unter, children }: { fehler: number; text: string; unter?: string; children: ReactNode }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center text-center">
      <p className="um text-3xl">âfarin!</p>
      <p className="mt-1 text-xl font-bold">{text}</p>
      <p className="mt-2 text-tinte-2">
        {unter ?? (fehler === 0 ? 'Alles beim ersten Versuch richtig.' : fehler === 1 ? 'Ein Fehler, danach hat es geklappt.' : `${fehler} Fehler, am Ende hat es geklappt.`)}
      </p>
      <div className="mt-8 grid w-full gap-3">{children}</div>
    </div>
  )
}
