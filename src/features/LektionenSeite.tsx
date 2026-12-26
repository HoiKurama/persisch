import { useLiveQuery } from 'dexie-react-hooks'
import { Link } from 'react-router'
import { naechsteLektionId } from '../db/aktionen'
import { db, SCHRITTE } from '../db/db'
import { LEKTIONEN } from '../inhalt'
import { SCHRIFT } from '../inhalt/schrift'
import { Seite } from '../ui/bausteine'
import { IconHaken, IconSuche } from '../ui/Icons'

export function LektionenSeite() {
  const staende = useLiveQuery(() => db.lektionen.toArray(), [], [])
  const schrift = useLiveQuery(() => db.schrift.count(), [], 0)
  const naechste = naechsteLektionId(staende)
  return (
    <Seite titel="Lektionen" unter="Am besten der Reihe nach. Jede Lektion hat sechs kurze Schritte.">
      <div className="mb-6 grid grid-cols-2 gap-3">
        <Link to="/schrift" className="flex flex-col rounded-3xl bg-firuze-zart p-4 hover:brightness-95">
          <span lang="fa" aria-hidden="true" className="fa text-left text-[26px] leading-[1.5]! text-firuze">
            الفبا
          </span>
          <span className="font-bold">Schrift lesen</span>
          <span className="text-[15px] text-tinte-2">
            {schrift === 0 ? 'Das Alphabet lernen' : `${schrift} von ${SCHRIFT.length} Einheiten`}
          </span>
        </Link>
        <Link to="/nachschlagen" className="flex flex-col rounded-3xl bg-firuze-zart p-4 hover:brightness-95">
          <span className="flex h-[39px] items-center text-firuze">
            <IconSuche />
          </span>
          <span className="font-bold">Nachschlagen</span>
          <span className="text-[15px] text-tinte-2">Alle Ausdrücke durchsuchen</span>
        </Link>
      </div>
      <ol className="grid gap-3">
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
    </Seite>
  )
}
