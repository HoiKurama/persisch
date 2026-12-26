import { useLiveQuery } from 'dexie-react-hooks'
import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router'
import { schriftErledigt } from '../../db/aktionen'
import { db } from '../../db/db'
import { useEinstellungen, useLernzeit } from '../../db/hooks'
import { formen, SCHRIFT, schriftEinheit, schriftTonId, type SchriftEinheit } from '../../inhalt/schrift'
import { fragenFuerEinheit, gemischteFragen } from '../../logic/schrift'
import { spiele, stoppe } from '../../ton/ton'
import { Knopf } from '../../ui/bausteine'
import { IconSchliessen } from '../../ui/Icons'
import { Melden } from '../../ui/Melden'
import { Abspielen } from '../../ui/Stern'
import { Punkte } from '../schritte/WoerterSchritt'
import { SchriftQuiz } from './SchriftQuiz'

function Rahmen({ ueber, titel, children }: { ueber: string; titel: string; children: ReactNode }) {
  useLernzeit()
  useEffect(() => () => stoppe(), [])
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-[560px] flex-col px-4 pb-[max(20px,env(safe-area-inset-bottom))] pt-[max(8px,env(safe-area-inset-top))]">
      <header className="mb-4 flex items-center gap-2">
        <Link to="/schrift" aria-label="Übung verlassen" className="-ml-2 flex size-11 items-center justify-center rounded-xl text-tinte-2 hover:bg-flaeche-2">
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

function Geschafft({ fehler, text, children }: { fehler: number; text: string; children: ReactNode }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center text-center">
      <p className="um text-3xl">âfarin!</p>
      <p className="mt-1 text-xl font-bold">{text}</p>
      <p className="mt-2 text-tinte-2">
        {fehler === 0 ? 'Alles beim ersten Versuch richtig.' : fehler === 1 ? 'Ein Fehler, danach hat es geklappt.' : `${fehler} Fehler, am Ende hat es geklappt.`}
      </p>
      <div className="mt-8 grid w-full gap-3">{children}</div>
    </div>
  )
}

/** Buchstaben und danach die Lesewörter, eine Karte nach der anderen. */
function Karten({ einheit, fertig }: { einheit: SchriftEinheit; fertig: () => void }) {
  const e = useEinstellungen()
  const [i, setI] = useState(0)
  const { buchstaben, woerter } = einheit
  const anzahl = buchstaben.length + woerter.length
  const b = i < buchstaben.length ? buchstaben[i] : undefined
  const w = b ? undefined : woerter[i - buchstaben.length]
  const tonId = schriftTonId((b ?? w)!)

  useEffect(() => {
    spiele(tonId, e?.tempo ?? 1)
  }, [tonId])

  return (
    <>
      <Punkte anzahl={anzahl} aktuell={i} />
      {i === 0 && <p className="mb-4 rounded-2xl bg-firuze-zart p-4 text-[16px]">{einheit.einleitung}</p>}
      <div className="flex flex-1 flex-col items-center justify-center rounded-3xl bg-flaeche px-4 py-5 text-center">
        {b && (
          <>
            <p lang="fa" className="fa text-[80px] leading-[1.5]!">
              {b.zeichen}
            </p>
            <div className="flex items-center gap-3">
              <Abspielen id={tonId} />
              <p className="text-left">
                <span className="um block text-2xl leading-tight">{b.laut}</span>
                <span className="text-[15px] text-tinte-2">heißt {b.name}</span>
              </p>
            </div>
            <dl dir="rtl" className="mt-5 grid w-full grid-cols-4 gap-1.5">
              {formen(b).map((x) => (
                <div key={x.wo} className="flex flex-col-reverse rounded-2xl bg-flaeche-2 py-1.5">
                  <dt dir="ltr" className="text-[13px] text-tinte-2">
                    {x.wo}
                  </dt>
                  <dd lang="fa" className="fa text-[32px] leading-[1.7]!">
                    {x.form}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 max-w-[40ch] text-[16px]">{b.tipp}</p>
          </>
        )}
        {w && (
          <>
            <p className="text-tinte-2">Lies von rechts nach links:</p>
            <p lang="fa" className="fa text-[60px] leading-[1.7]!">
              {w.fa}
            </p>
            <p className="um text-[28px] leading-tight">{w.um}</p>
            <p className="mb-3 mt-1 text-xl font-bold">{w.de}</p>
            <Abspielen id={tonId} />
          </>
        )}
        <Melden key={tonId} eintragId={tonId} />
      </div>
      <div className="mt-4 grid grid-cols-[auto_1fr] gap-3">
        <Knopf onClick={() => setI(i - 1)} disabled={i === 0}>
          Zurück
        </Knopf>
        <Knopf art="haupt" onClick={() => (i + 1 < anzahl ? setI(i + 1) : fertig())}>
          {i + 1 === anzahl ? 'Weiter zur Übung' : i + 1 === buchstaben.length ? 'Weiter zu den Wörtern' : b ? 'Nächster Buchstabe' : 'Nächstes Wort'}
        </Knopf>
      </div>
    </>
  )
}

function Einheit({ einheit }: { einheit: SchriftEinheit }) {
  const nav = useNavigate()
  const [ueben, setUeben] = useState(false)
  const [fehler, setFehler] = useState<number | null>(null)
  const fragen = useMemo(() => fragenFuerEinheit(einheit, SCHRIFT.slice(0, einheit.nr)), [einheit])
  const naechste = SCHRIFT[einheit.nr]

  return (
    <Rahmen ueber={`Schrift · Einheit ${einheit.nr} von ${SCHRIFT.length}`} titel={einheit.titel}>
      {fehler !== null ? (
        <Geschafft fehler={fehler} text={naechste ? `Einheit ${einheit.nr} geschafft` : 'Du kennst jetzt alle 32 Buchstaben'}>
          {naechste && (
            <Knopf art="haupt" onClick={() => nav(`/schrift/${naechste.id}`, { replace: true })}>
              Weiter mit Einheit {naechste.nr}
            </Knopf>
          )}
          <Knopf art={naechste ? 'neben' : 'haupt'} onClick={() => nav('/schrift', { replace: true })}>
            Zur Übersicht
          </Knopf>
        </Geschafft>
      ) : ueben ? (
        <SchriftQuiz
          fragen={fragen}
          fertig={(n) => {
            void schriftErledigt(einheit.id)
            setFehler(n)
          }}
        />
      ) : (
        <Karten einheit={einheit} fertig={() => setUeben(true)} />
      )}
    </Rahmen>
  )
}

export function SchriftEinheitSeite() {
  const { id = '' } = useParams()
  const einheit = schriftEinheit(id)
  if (!einheit) return <Navigate to="/schrift" replace />
  // key: beim Wechsel zur nächsten Einheit startet alles frisch
  return <Einheit key={einheit.id} einheit={einheit} />
}

function Gemischt({ gelernt }: { gelernt: SchriftEinheit[] }) {
  const nav = useNavigate()
  const [runde, setRunde] = useState(0)
  const [fehler, setFehler] = useState<number | null>(null)
  const fragen = useMemo(() => gemischteFragen(gelernt), [runde])
  return (
    <Rahmen ueber="Schrift" titel="Gemischt üben">
      {fehler === null ? (
        <SchriftQuiz key={runde} fragen={fragen} fertig={setFehler} />
      ) : (
        <Geschafft fehler={fehler} text="Runde geschafft">
          <Knopf
            art="haupt"
            onClick={() => {
              setFehler(null)
              setRunde(runde + 1)
            }}
          >
            Noch eine Runde
          </Knopf>
          <Knopf onClick={() => nav('/schrift', { replace: true })}>Zur Übersicht</Knopf>
        </Geschafft>
      )}
    </Rahmen>
  )
}

export function SchriftUebenSeite() {
  const staende = useLiveQuery(() => db.schrift.toArray())
  if (!staende) return null
  const gelernt = SCHRIFT.filter((e) => staende.some((s) => s.id === e.id))
  if (!gelernt.length) return <Navigate to="/schrift" replace />
  return <Gemischt gelernt={gelernt} />
}
