import { useLiveQuery } from 'dexie-react-hooks'
import { useEffect, useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { db } from '../db/db'
import { useEinstellungen } from '../db/hooks'
import { LEKTIONEN } from '../inhalt'
import { SCHNELLFRAGEN, type Satz, type SchnellFrage } from '../inhalt/antworten'
import { ANTWORT_SEKUNDEN, antwortRunde, passendeFragen } from '../logic/antworten'
import { spiele, stoppe } from '../ton/ton'
import { Persisch } from '../ui/AusdruckAnzeige'
import { Flaeche, Knopf, Seite } from '../ui/bausteine'
import { Melden } from '../ui/Melden'
import { Abspielen } from '../ui/Stern'
import { Punkte } from './schritte/WoerterSchritt'
import { Geschafft, UebungsRahmen } from './UebungsRahmen'

/** Fragen zu Lektionen, bei denen der Schritt „Wörter“ erledigt ist. */
function usePassende(): SchnellFrage[] | undefined {
  return useLiveQuery(async () => {
    const staende = await db.lektionen.toArray()
    const gelernt = LEKTIONEN.filter((l) => staende.some((s) => s.id === l.id && s.erledigt.includes('woerter'))).map((l) => l.nr)
    return passendeFragen(SCHNELLFRAGEN, new Set(gelernt))
  })
}

export function AntwortenSeite() {
  const nav = useNavigate()
  const passende = usePassende()
  if (!passende) return null
  return (
    <Seite titel="Schnell antworten" unter="Im echten Gespräch hast du keine Zeit zum Überlegen. Genau das übst du hier.">
      <Flaeche>
        <ol className="grid list-decimal gap-2 pl-5">
          <li>Jemand sagt etwas zu dir, ohne Text.</li>
          <li>Du antwortest laut auf Persisch. Du hast {ANTWORT_SEKUNDEN} Sekunden.</li>
          <li>Dann hörst du eine mögliche Antwort. Deine darf anders sein.</li>
        </ol>
        <Knopf art="haupt" className="mt-5 w-full" onClick={() => nav('/antworten/ueben')}>
          Los
        </Knopf>
        <p className="mt-2 text-[15px] text-tinte-2">
          {passende.length} Fragen passen zu deinen Lektionen. Mit jeder Lektion werden es mehr.
        </p>
      </Flaeche>
      {passende.length < SCHNELLFRAGEN.length && (
        <Knopf className="mt-4 w-full" onClick={() => nav('/antworten/ueben?alle=1')}>
          Aus allen {SCHNELLFRAGEN.length} Fragen üben
        </Knopf>
      )}
    </Seite>
  )
}

function Uhr({ rest }: { rest: number }) {
  const u = 2 * Math.PI * 44
  return (
    <div className="relative size-36" role="timer" aria-label={`Noch ${rest} Sekunden`}>
      <svg viewBox="0 0 100 100" className="size-36 -rotate-90" aria-hidden="true">
        <circle cx="50" cy="50" r="44" fill="none" stroke="var(--flaeche-2)" strokeWidth="8" />
        <circle
          cx="50"
          cy="50"
          r="44"
          fill="none"
          stroke="var(--safran-fuell)"
          strokeWidth="8"
          strokeDasharray={u}
          strokeDashoffset={u * (1 - rest / ANTWORT_SEKUNDEN)}
          className="motion-safe:transition-[stroke-dashoffset] motion-safe:duration-300"
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-5xl font-bold">{rest}</span>
    </div>
  )
}

function Zeile({ s, titel }: { s: Satz; titel: string }) {
  return (
    <div className="rounded-3xl bg-flaeche p-4">
      <p className="mb-1 text-[15px] text-tinte-2">{titel}</p>
      <div className="flex items-start gap-3">
        <Abspielen id={s.id} leise />
        <div className="min-w-0 flex-1">
          <p className="um text-xl leading-snug">{s.um}</p>
          <Persisch text={s.fa} className="text-left text-[18px]" />
          <p className="mt-1">{s.de}</p>
          <div className="-ml-2">
            <Melden eintragId={s.id} />
          </div>
        </div>
      </div>
    </div>
  )
}

function Runde({ start, ende }: { start: SchnellFrage[]; ende: (schnell: number) => void }) {
  const tempo = useEinstellungen()?.tempo ?? 1
  const [reihe, setReihe] = useState(start)
  const [i, setI] = useState(0)
  const [phase, setPhase] = useState<'frage' | 'antworten' | 'loesung'>('frage')
  const [rest, setRest] = useState(ANTWORT_SEKUNDEN)
  const [schnell, setSchnell] = useState(0)
  // Erhöht sich bei jedem neuen Vorspielen, damit ein altes nicht mehr die Uhr startet
  const lauf = useRef(0)
  const f = reihe[i]

  async function vorspielen() {
    const nr = ++lauf.current
    setPhase('frage')
    await spiele(f.frage.id, tempo)
    if (lauf.current !== nr) return
    setRest(ANTWORT_SEKUNDEN)
    setPhase('antworten')
  }

  function aufloesen() {
    lauf.current++
    setPhase('loesung')
    void spiele(f.antwort.id, tempo)
  }

  useEffect(() => {
    void vorspielen()
    return () => {
      lauf.current++
      stoppe()
    }
    // nur beim Wechsel der Frage
  }, [i])

  useEffect(() => {
    if (phase !== 'antworten') return
    const id = window.setTimeout(() => (rest <= 1 ? aufloesen() : setRest(rest - 1)), 1000)
    return () => window.clearTimeout(id)
  }, [phase, rest])

  function weiter(gut: boolean) {
    // Als „schnell“ zählt nur der erste Versuch
    const neu = schnell + (gut && i < start.length ? 1 : 0)
    setSchnell(neu)
    if (gut && i + 1 >= reihe.length) return ende(neu)
    if (!gut) setReihe([...reihe, f])
    setI(i + 1)
  }

  return (
    <>
      <Punkte anzahl={reihe.length} aktuell={i} />
      {phase === 'loesung' ? (
        <>
          <div className="grid gap-3">
            <Zeile key={f.frage.id} s={f.frage} titel={`${f.wer} sagt`} />
            <Zeile key={f.antwort.id} s={f.antwort} titel="Eine mögliche Antwort" />
          </div>
          <div className="mt-auto pt-4">
            <p className="mb-2 text-center text-[15px] text-tinte-2">Hattest du rechtzeitig eine passende Antwort?</p>
            <div className="grid grid-cols-2 gap-2">
              <button type="button" onClick={() => weiter(false)} className="min-h-13 rounded-2xl bg-anar-zart font-bold text-anar">
                Nochmal
              </button>
              <button type="button" onClick={() => weiter(true)} className="min-h-13 rounded-2xl bg-firuze font-bold text-grund">
                Ja
              </button>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="flex flex-1 flex-col items-center justify-center rounded-3xl bg-flaeche px-5 py-6 text-center">
            <p className="mb-5 text-xl font-bold">{phase === 'frage' ? `${f.wer} sagt …` : 'Antworte laut!'}</p>
            {phase === 'frage' ? <Abspielen id={f.frage.id} gross /> : <Uhr rest={rest} />}
            {phase === 'antworten' && <p className="mt-5 text-tinte-2">{f.wer} wartet auf deine Antwort.</p>}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <Knopf className="px-2" onClick={vorspielen}>
              Nochmal hören
            </Knopf>
            <Knopf art="haupt" className="px-2" disabled={phase === 'frage'} onClick={aufloesen}>
              Fertig
            </Knopf>
          </div>
        </>
      )}
    </>
  )
}

export function AntwortenUebenSeite() {
  const nav = useNavigate()
  const alle = useSearchParams()[0].get('alle') === '1'
  const passende = usePassende()
  return (
    <UebungsRahmen zurueck="/antworten" ueber="Übung" titel="Schnell antworten">
      {passende && <Runden vorrat={alle ? SCHNELLFRAGEN : passende} zurUebersicht={() => nav('/antworten', { replace: true })} />}
    </UebungsRahmen>
  )
}

function Runden({ vorrat, zurUebersicht }: { vorrat: SchnellFrage[]; zurUebersicht: () => void }) {
  const [runde, setRunde] = useState(() => antwortRunde(vorrat))
  const [schnell, setSchnell] = useState<number | null>(null)
  if (schnell === null) return <Runde start={runde} ende={setSchnell} />
  return (
    <Geschafft fehler={runde.length - schnell} text="Runde geschafft" unter={`${schnell} von ${runde.length} beim ersten Mal rechtzeitig beantwortet.`}>
      <Knopf
        art="haupt"
        onClick={() => {
          setRunde(antwortRunde(vorrat))
          setSchnell(null)
        }}
      >
        Noch eine Runde
      </Knopf>
      <Knopf onClick={zurUebersicht}>Zur Übersicht</Knopf>
    </Geschafft>
  )
}
