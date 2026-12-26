// Zeigt einen Ausdruck: Umschrift groß, persische Schrift darunter, Bedeutung und Tipp.
import type { Ausdruck } from '../inhalt/typen'
import { useEinstellungen } from '../db/hooks'

export function Persisch({ text, className = '' }: { text: string; className?: string }) {
  const e = useEinstellungen()
  if (!text || (e && !e.schrift)) return null
  return (
    <p lang="fa" className={`fa text-tinte-2 ${className}`}>
      {text}
    </p>
  )
}

export function AusdruckAnzeige({ a, ohneDeutsch }: { a: Ausdruck; ohneDeutsch?: boolean }) {
  return (
    <div className="text-center">
      <p className="um text-[30px] leading-tight break-words">{a.um}</p>
      <Persisch text={a.fa} className="mt-1 text-[24px]" />
      {!ohneDeutsch && (
        <>
          <p className="mt-4 text-xl font-bold">{a.de}</p>
          {a.woertlich && <p className="mt-1 text-tinte-2">wörtlich: „{a.woertlich}“</p>}
          {a.tipp && <p className="mx-auto mt-4 max-w-[36ch] rounded-2xl bg-firuze-zart px-4 py-3 text-[15px]">{a.tipp}</p>}
        </>
      )}
    </div>
  )
}
