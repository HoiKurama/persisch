import { useLiveQuery } from 'dexie-react-hooks'
import { Link, Navigate, useParams } from 'react-router'
import { SCHRITT_INFO } from '../config/schritte'
import { db, SCHRITTE } from '../db/db'
import { lektion } from '../inhalt'
import { Abschnitt } from '../ui/bausteine'
import { IconHaken, IconZurueck } from '../ui/Icons'

export function LektionSeite() {
  const { id = '' } = useParams()
  const l = lektion(id)
  const stand = useLiveQuery(() => db.lektionen.get(id), [id])
  if (!l) return <Navigate to="/lektionen" replace />
  const erledigt = stand?.erledigt ?? []
  const naechster = SCHRITTE.find((s) => !erledigt.includes(s))

  return (
    <main className="mx-auto w-full max-w-[560px] px-4 pb-32 pt-[max(12px,env(safe-area-inset-top))]">
      <Link to="/lektionen" className="-ml-2 inline-flex min-h-11 items-center gap-1 rounded-xl pr-3 text-tinte-2 hover:text-tinte">
        <IconZurueck /> Lektionen
      </Link>
      <p className="mt-2 text-tinte-2">Lektion {l.nr}</p>
      <h1 className="text-[28px] font-bold leading-tight tracking-[-0.015em]">{l.titel}</h1>
      <p className="mt-2 max-w-[60ch]">{l.einleitung}</p>

      <ol className="my-6 grid gap-2">
        {SCHRITTE.map((s, i) => {
          const fertig = erledigt.includes(s)
          const dran = s === naechster
          return (
            <li key={s}>
              <Link
                to={`/lektion/${l.id}/${s}`}
                className={`flex items-center gap-4 rounded-2xl p-3 ${dran ? 'bg-firuze-zart' : 'bg-flaeche hover:bg-flaeche-2'}`}
              >
                <span
                  className={`flex size-10 shrink-0 items-center justify-center rounded-full font-bold ${
                    fertig ? 'bg-firuze text-grund' : dran ? 'bg-flaeche text-firuze' : 'bg-flaeche-2 text-tinte-2'
                  }`}
                >
                  {fertig ? <IconHaken /> : i + 1}
                </span>
                <span>
                  <span className="block font-bold">{SCHRITT_INFO[s].titel}</span>
                  <span className="block text-[15px] text-tinte-2">{SCHRITT_INFO[s].kurz}</span>
                </span>
              </Link>
            </li>
          )
        })}
      </ol>

      <Abschnitt titel="Kurz erklärt">
        <div className="grid gap-3">
          {l.grammatik.map((g) => (
            <div key={g.titel} className="rounded-2xl border border-linie p-4">
              <h3 className="font-bold">{g.titel}</h3>
              <p className="mt-1 text-[16px] text-tinte-2">{g.text}</p>
            </div>
          ))}
        </div>
      </Abschnitt>
    </main>
  )
}
