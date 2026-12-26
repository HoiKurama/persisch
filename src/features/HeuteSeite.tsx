import { useLiveQuery } from 'dexie-react-hooks'
import { Link, useNavigate } from 'react-router'
import { SCHRITT_INFO } from '../config/schritte'
import { naechsteLektionId } from '../db/aktionen'
import { db, SCHRITTE } from '../db/db'
import { useEinstellungen, useHeute } from '../db/hooks'
import { lektion, LEKTIONEN } from '../inhalt'
import { SCHRIFT } from '../inhalt/schrift'
import { serie } from '../logic/serie'
import { schritteProTag, vorschlag } from '../logic/sitzung'
import { Abschnitt, Flaeche, Knopf } from '../ui/bausteine'

function Ring({ anteil, mitte }: { anteil: number; mitte: React.ReactNode }) {
  const r = 42
  const u = 2 * Math.PI * r
  return (
    <div className="relative size-28 shrink-0">
      <svg viewBox="0 0 100 100" className="size-28 -rotate-90" aria-hidden="true">
        <circle cx="50" cy="50" r={r} fill="none" stroke="var(--flaeche-2)" strokeWidth="10" />
        {anteil > 0 && (
          <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke="var(--safran-fuell)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={`${Math.min(1, anteil) * u} ${u}`}
          />
        )}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">{mitte}</div>
    </div>
  )
}

export function HeuteSeite() {
  const e = useEinstellungen()
  const nav = useNavigate()
  const tag = useHeute()
  const daten = useLiveQuery(async () => {
    const [tage, staende, faellig, karten, schrift] = await Promise.all([
      db.tage.toArray(),
      db.lektionen.toArray(),
      db.karten.where('faellig').belowOrEqual(tag).count(),
      db.karten.toArray(),
      db.schrift.count(),
    ])
    return { tage, staende, faellig, karten, schrift }
  }, [tag])
  if (!e || !daten) return null

  const sekunden = daten.tage.find((t) => t.id === tag)?.sekunden ?? 0
  const minuten = Math.floor(sekunden / 60)
  const tageSerie = serie(daten.tage, tag)
  const naechste = naechsteLektionId(daten.staende)
  const v = vorschlag({ faellig: daten.faellig, naechsteLektionId: naechste, sekundenHeute: sekunden, ziel: e.tagesziel })
  const ausdruecke = new Set(daten.karten.map((k) => k.ausdruckId)).size
  const sicher = new Set(daten.karten.filter((k) => k.fach >= 4).map((k) => k.ausdruckId)).size

  const naechsteL = naechste ? lektion(naechste) : undefined
  const stand = daten.staende.find((s) => s.id === naechste)
  const naechsterSchritt = SCHRITTE.find((s) => !stand?.erledigt.includes(s)) ?? 'dialog'

  return (
    <main className="mx-auto w-full max-w-[560px] px-4 pb-32 pt-[max(24px,env(safe-area-inset-top))]">
      <header className="mb-6">
        <p className="um text-[34px] leading-none tracking-[-0.02em]">salâm!</p>
        <p lang="fa" className="fa text-left text-[22px] text-tinte-2">سلام!</p>
      </header>

      <Flaeche className="mb-6 flex items-center gap-5">
        <Ring
          anteil={sekunden / (e.tagesziel * 60)}
          mitte={
            <>
              <span className="text-[26px] font-bold leading-none">{minuten}</span>
              <span className="text-[13px] text-tinte-2">von {e.tagesziel} Min.</span>
            </>
          }
        />
        <div>
          <p className="text-lg font-bold">{sekunden >= e.tagesziel * 60 ? 'Tagesziel geschafft!' : 'Heute geübt'}</p>
          <p className="mt-1 text-tinte-2">
            {tageSerie === 0 ? 'Noch keine Serie. Heute geht’s los.' : tageSerie === 1 ? '1 Tag am Stück gelernt' : `${tageSerie} Tage am Stück gelernt`}
          </p>
          {ausdruecke > 0 && (
            <p className="mt-1 text-[15px] text-tinte-2">
              {ausdruecke} Ausdrücke im Kasten, {sicher} sitzen schon sicher
            </p>
          )}
        </div>
      </Flaeche>

      <Abschnitt titel="Weiterlernen">
        <Flaeche>
          {v.art === 'wiederholen' && (
            <>
              <p className="text-xl font-bold">{v.anzahl === 1 ? '1 Karte ist dran' : `${v.anzahl} Karten sind dran`}</p>
              <p className="mt-1 text-tinte-2">Erst wiederholen, dann geht es mit neuen Sätzen weiter. So bleibt mehr hängen.</p>
              <Knopf art="haupt" className="mt-4 w-full" onClick={() => nav('/wiederholen')}>
                Wiederholen
              </Knopf>
            </>
          )}
          {(v.art === 'lektion' || v.art === 'geschafft') && naechsteL && (
            <>
              {v.art === 'geschafft' && <p className="mb-3 font-bold text-safran">Dein Tagesziel hast du erreicht. Wenn du Lust hast, mach weiter.</p>}
              <p className="text-[15px] text-tinte-2">Lektion {naechsteL.nr}</p>
              <p className="text-xl font-bold">{naechsteL.titel}</p>
              <p className="mt-1 text-tinte-2">
                Als Nächstes: {SCHRITT_INFO[naechsterSchritt].titel}. Für dein Tagesziel passen etwa {schritteProTag(e.tagesziel)} Schritte.
              </p>
              <Knopf art="haupt" className="mt-4 w-full" onClick={() => nav(`/lektion/${naechsteL.id}/${naechsterSchritt}`)}>
                Weiter mit: {SCHRITT_INFO[naechsterSchritt].titel}
              </Knopf>
            </>
          )}
          {v.art === 'geschafft' && !naechsteL && <p className="text-xl font-bold">Tagesziel geschafft. Bis morgen!</p>}
          {v.art === 'alles-fertig' && (
            <>
              <p className="text-xl font-bold">Alle {LEKTIONEN.length} Lektionen sind fertig.</p>
              <p className="mt-1 text-tinte-2">
                {daten.schrift < SCHRIFT.length
                  ? 'Der Karteikasten hält alles frisch. Als Nächstes kannst du lernen, die persische Schrift zu lesen.'
                  : 'Der Karteikasten hält alles frisch. Führ jetzt so viele echte Gespräche wie möglich, mit der Familie oder im Rollenspiel.'}
              </p>
              <Knopf art="haupt" className="mt-4 w-full" onClick={() => nav(daten.schrift < SCHRIFT.length ? '/schrift' : '/lektionen')}>
                {daten.schrift < SCHRIFT.length ? 'Schrift lesen lernen' : 'Rollenspiel aussuchen'}
              </Knopf>
            </>
          )}
        </Flaeche>
      </Abschnitt>

      <p className="text-[15px] text-tinte-2">
        Du willst ein echtes Gespräch üben? Jede Lektion endet mit einem{' '}
        <Link to="/lektionen" className="font-bold text-firuze underline underline-offset-2">
          Rollenspiel
        </Link>{' '}
        im Sprachmodus von ChatGPT.
      </p>
    </main>
  )
}
