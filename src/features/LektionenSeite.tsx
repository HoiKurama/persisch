import { useLiveQuery } from 'dexie-react-hooks'
import { Link } from 'react-router'
import { naechsteLektionId } from '../db/aktionen'
import { db, SCHRITTE } from '../db/db'
import { LEKTIONEN } from '../inhalt'
import { GESCHICHTEN } from '../inhalt/geschichten'
import { SCHRIFT } from '../inhalt/schrift'
import { Seite } from '../ui/bausteine'
import { IconHaken } from '../ui/Icons'

function Kachel({ zu, titel, unter }: { zu: string; titel: string; unter: string }) {
  return (
    <Link to={zu} className="flex flex-col rounded-3xl bg-firuze-zart p-4 hover:brightness-95">
      <span className="font-bold">{titel}</span>
      <span className="text-[15px] leading-snug text-tinte-2">{unter}</span>
    </Link>
  )
}

export function LektionenSeite() {
  const staende = useLiveQuery(() => db.lektionen.toArray(), [], [])
  const schrift = useLiveQuery(() => db.schrift.count(), [], 0)
  const geschichten = useLiveQuery(() => db.geschichten.count(), [], 0)
  const eigene = useLiveQuery(() => db.eigene.count(), [], 0)
  const naechste = naechsteLektionId(staende)
  return (
    <Seite titel="Lektionen" unter="Am besten der Reihe nach. Jede Lektion hat sechs kurze Schritte.">
      <div className="mb-6 grid grid-cols-2 gap-3">
        <Kachel zu="/hoeren" titel="Hörgeschichten" unter={geschichten ? `${geschichten} von ${GESCHICHTEN.length} gehört` : 'Verwandten zuhören'} />
        <Kachel zu="/verben" titel="Verb-Trainer" unter="Gestern und heute" />
        <Kachel zu="/antworten" titel="Schnell antworten" unter="Fünf Sekunden Zeit" />
        <Kachel zu="/schrift" titel="Schrift lesen" unter={schrift ? `${schrift} von ${SCHRIFT.length} Einheiten` : 'Das Alphabet lernen'} />
        <Kachel zu="/nachschlagen" titel="Nachschlagen" unter="Ausdrücke suchen" />
        <Kachel zu="/eigene" titel="Eigene Wörter" unter={eigene ? `${eigene} eingetragen` : 'Von der Familie'} />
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
