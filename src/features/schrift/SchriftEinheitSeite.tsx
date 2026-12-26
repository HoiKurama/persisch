import { useLiveQuery } from 'dexie-react-hooks'
import { useEffect, useMemo, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router'
import { schriftErledigt } from '../../db/aktionen'
import { db } from '../../db/db'
import { useEinstellungen } from '../../db/hooks'
import { formen, SCHRIFT, schriftEinheit, schriftTonId, type SchriftEinheit } from '../../inhalt/schrift'
import { fragenFuerEinheit, gemischteFragen } from '../../logic/schrift'
import { spiele } from '../../ton/ton'
import { Knopf } from '../../ui/bausteine'
import { Melden } from '../../ui/Melden'
import { Abspielen } from '../../ui/Stern'
import { Geschafft, UebungsRahmen } from '../UebungsRahmen'
import { Punkte } from '../schritte/WoerterSchritt'
import { SchriftQuiz } from './SchriftQuiz'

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
    <UebungsRahmen zurueck="/schrift" ueber={`Schrift · Einheit ${einheit.nr} von ${SCHRIFT.length}`} titel={einheit.titel}>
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
    </UebungsRahmen>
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
    <UebungsRahmen zurueck="/schrift" ueber="Schrift" titel="Gemischt üben">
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
    </UebungsRahmen>
  )
}

export function SchriftUebenSeite() {
  const staende = useLiveQuery(() => db.schrift.toArray())
  if (!staende) return null
  const gelernt = SCHRIFT.filter((e) => staende.some((s) => s.id === e.id))
  if (!gelernt.length) return <Navigate to="/schrift" replace />
  return <Gemischt gelernt={gelernt} />
}
