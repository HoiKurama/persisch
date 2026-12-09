// Kleine wiederverwendbare Bausteine der Oberfläche.
import type { ReactNode } from 'react'

export function Seite({ titel, unter, aktion, children }: { titel: string; unter?: ReactNode; aktion?: ReactNode; children: ReactNode }) {
  return (
    <main className="mx-auto w-full max-w-[560px] px-4 pb-32 pt-[max(20px,env(safe-area-inset-top))]">
      <header className="mb-5 flex items-start justify-between gap-3">
        <div>
          <h1 className="text-[28px] font-bold leading-tight tracking-[-0.015em]">{titel}</h1>
          {unter && <p className="mt-1 text-tinte-2">{unter}</p>}
        </div>
        {aktion}
      </header>
      {children}
    </main>
  )
}

export function Abschnitt({ titel, children, className = '' }: { titel?: string; children: ReactNode; className?: string }) {
  return (
    <section className={`mb-8 ${className}`}>
      {titel && <h2 className="mb-3 text-lg font-bold">{titel}</h2>}
      {children}
    </section>
  )
}

type KnopfArt = 'haupt' | 'neben' | 'leise' | 'gefahr'
const knopfStil: Record<KnopfArt, string> = {
  haupt: 'bg-firuze text-grund hover:brightness-110',
  neben: 'bg-flaeche-2 text-tinte hover:bg-linie',
  leise: 'text-tinte hover:bg-flaeche-2',
  gefahr: 'bg-anar text-grund hover:brightness-110',
}

export function Knopf({ art = 'neben', className = '', ...rest }: React.ButtonHTMLAttributes<HTMLButtonElement> & { art?: KnopfArt }) {
  return (
    <button
      type="button"
      className={`inline-flex min-h-12 min-w-12 cursor-pointer items-center justify-center gap-2 rounded-2xl px-5 font-bold transition-[filter,background-color] disabled:cursor-not-allowed disabled:opacity-40 ${knopfStil[art]} ${className}`}
      {...rest}
    />
  )
}

export function Flaeche({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-3xl bg-flaeche p-5 ${className}`}>{children}</div>
}

/** Auswahl aus wenigen Möglichkeiten (z. B. Tagesziel, Tempo). */
export function Wahl<T extends string | number>({
  wert,
  optionen,
  aendern,
  name,
}: {
  wert: T
  optionen: { wert: T; text: string; unter?: string }[]
  aendern: (w: T) => void
  name: string
}) {
  return (
    <div role="radiogroup" aria-label={name} className="grid gap-2" style={{ gridTemplateColumns: `repeat(${optionen.length}, minmax(0, 1fr))` }}>
      {optionen.map((o) => {
        const an = o.wert === wert
        return (
          <button
            key={String(o.wert)}
            type="button"
            role="radio"
            aria-checked={an}
            onClick={() => aendern(o.wert)}
            className={`min-h-12 rounded-2xl border-2 px-2 py-2 text-center font-bold transition-colors ${
              an ? 'border-firuze bg-firuze-zart text-tinte' : 'border-linie bg-flaeche text-tinte-2 hover:border-tinte-2'
            }`}
          >
            {o.text}
            {o.unter && <span className="mt-0.5 block text-[13px] font-normal leading-snug">{o.unter}</span>}
          </button>
        )
      })}
    </div>
  )
}

export function Schalter({ an, aendern, text, unter }: { an: boolean; aendern: (an: boolean) => void; text: string; unter?: string }) {
  return (
    <button type="button" role="switch" aria-checked={an} onClick={() => aendern(!an)} className="flex min-h-12 w-full items-center justify-between gap-4 text-left">
      <span>
        <span className="block font-bold">{text}</span>
        {unter && <span className="block text-[15px] text-tinte-2">{unter}</span>}
      </span>
      <span className={`relative h-8 w-13 shrink-0 rounded-full transition-colors ${an ? 'bg-firuze' : 'bg-linie'}`}>
        <span className={`absolute top-1 h-6 w-6 rounded-full bg-flaeche shadow transition-[left] ${an ? 'left-6' : 'left-1'}`} />
      </span>
    </button>
  )
}
