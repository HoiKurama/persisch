import { useLiveQuery } from 'dexie-react-hooks'
import { Link } from 'react-router'
import { naechsteLektionId } from '../db/aktionen'
import { db, SCHRITTE } from '../db/db'
import { DEMNAECHST, LEKTIONEN } from '../inhalt'
import { Abschnitt, Seite } from '../ui/bausteine'
import { IconHaken } from '../ui/Icons'

export function LektionenSeite() {
  const staende = useLiveQuery(() => db.lektionen.toArray(), [], [])
  const naechste = naechsteLektionId(staende)
  return (
    <Seite titel="Lektionen" unter="Am besten der Reihe nach. Jede Lektion hat sechs kurze Schritte.">
      <ol className="mb-8 grid gap-3">
        {LEKTIONEN.map((l) => {
          const s = staende.find((x) => x.id === l.id)
          const anzahl = s?.erledigt.length ?? 0
          const fertig = !!s?.fertigAm
          return (
            <li key={l.id}>
              <Link
                to={`/lektion/${l.id}`}
                className={`flex items-center gap-4 rounded-3xl bg-flaeche p-4 hover:bg-flaeche-2 ${l.id === naechste ? 'ring-2 ring-firuze' : ''}`}
              >
                <span
                  className={`flex size-12 shrink-0 items-center justify-center rounded-2xl text-lg font-bold ${
                    fertig ? 'bg-firuze text-grund' : 'bg-flaeche-2'
                  }`}
                >
                  {fertig ? <IconHaken /> : l.nr}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-bold">{l.titel}</span>
                  <span className="block text-[15px] leading-snug text-tinte-2">{l.kurz}</span>
                  {!fertig && anzahl > 0 && (
                    <span className="mt-2 flex gap-1" aria-label={`${anzahl} von ${SCHRITTE.length} Schritten erledigt`}>
                      {SCHRITTE.map((x) => (
                        <span key={x} className={`h-1.5 flex-1 rounded-full ${s?.erledigt.includes(x) ? 'bg-safran-fuell' : 'bg-flaeche-2'}`} />
                      ))}
                    </span>
                  )}
                </span>
              </Link>
            </li>
          )
        })}
      </ol>

      <Abschnitt titel="Kommt bald">
        <ol className="grid gap-1">
          {DEMNAECHST.map((l) => (
            <li key={l.nr} className="flex items-baseline gap-3 px-1 py-1.5 text-tinte-2">
              <span className="w-6 text-right font-bold">{l.nr}</span>
              <span>
                <span className="font-bold">{l.titel}</span> – {l.kurz}
              </span>
            </li>
          ))}
        </ol>
      </Abschnitt>
    </Seite>
  )
}
