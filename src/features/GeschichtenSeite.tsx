import { useLiveQuery } from 'dexie-react-hooks'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router'
import { geschichteErledigt } from '../db/aktionen'
import { db } from '../db/db'
import { useEinstellungen } from '../db/hooks'
import { GESCHICHTEN, geschichte, type Geschichte } from '../inhalt/geschichten'
import { mische } from '../logic/quiz'
import { pause, spiele, stoppe, useLaeuft } from '../ton/ton'
import { Persisch } from '../ui/AusdruckAnzeige'
import { Knopf, Schalter, Seite } from '../ui/bausteine'
import { IconHaken } from '../ui/Icons'
import { Melden } from '../ui/Melden'
import { Abspielen } from '../ui/Stern'
import { AuswahlQuiz } from './AuswahlQuiz'
import { UebungsRahmen } from './UebungsRahmen'

export function GeschichtenSeite() {
  const staende = useLiveQuery(() => db.geschichten.toArray(), [], [])
  return (
    <Seite titel="Hörgeschichten" unter="Minâ, die Tante, Oma und Opa erzählen. Du musst nicht jedes Wort verstehen, nur worum es geht.">
      <ol className="grid gap-3">
        {GESCHICHTEN.map((g, i) => {
          const fertig = staende.some((s) => s.id === g.id)
          return (
            <li key={g.id}>
              <Link to={`/hoeren/${g.id}`} className="flex items-center gap-4 rounded-3xl bg-flaeche p-4 hover:bg-flaeche-2">
                <span className={`flex size-12 shrink-0 items-center justify-center rounded-2xl text-lg font-bold ${fertig ? 'bg-firuze text-grund' : 'bg-flaeche-2'}`}>
                  {fertig ? <IconHaken /> : i + 1}
                </span>
                <span>
                  <span className="block font-bold">{g.titel}</span>
                  <span className="block text-[15px] text-tinte-2">Passt nach Lektion {g.abLektion}</span>
                </span>
              </Link>
            </li>
          )
        })}
      </ol>
    </Seite>
  )
}

/** Spielt alle Sätze nacheinander. */
function useVorlesen(g: Geschichte) {
  const tempo = useEinstellungen()?.tempo ?? 1
  const [liest, setLiest] = useState(false)
  const lauf = useRef(0)
  useEffect(() => () => void lauf.current++, [])

  async function umschalten() {
    const nr = ++lauf.current
    if (liest) {
      stoppe()
      setLiest(false)
      return
    }
    setLiest(true)
    for (const s of g.saetze) {
      if (!(await spiele(s.id, tempo))) break
      await pause(350)
      if (lauf.current !== nr) return
    }
    if (lauf.current === nr) setLiest(false)
  }
  return { liest, umschalten }
}

function Ablauf({ g }: { g: Geschichte }) {
  const nav = useNavigate()
  const laeuft = useLaeuft()
  const { liest, umschalten } = useVorlesen(g)
  const [teil, setTeil] = useState<'hoeren' | 'fragen' | 'lesen'>('hoeren')
  const [fehler, setFehler] = useState(0)
  const [deutsch, setDeutsch] = useState(false)
  const fragen = useMemo(
    () => g.fragen.map((f) => ({ aufgabe: `${g.erzaehlt} erzählt`, frage: f.frage, optionen: mische(f.antworten), richtig: f.antworten[0] })),
    [g],
  )

  if (teil === 'fragen') {
    return (
      <AuswahlQuiz
        fragen={fragen}
        fertig={(n) => {
          void geschichteErledigt(g.id)
          setFehler(n)
          setTeil('lesen')
        }}
      />
    )
  }

  if (teil === 'hoeren') {
    return (
      <>
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <p className="text-xl font-bold">{g.erzaehlt} erzählt</p>
          <p className="mt-2 max-w-[34ch] text-tinte-2">Hör ein paarmal zu, ohne Text. Danach kommen drei Fragen auf Deutsch.</p>
          <Knopf art="haupt" className="mt-6" onClick={umschalten}>
            {liest ? 'Anhalten' : 'Geschichte anhören'}
          </Knopf>
          <div className="mt-6 flex gap-1.5" aria-hidden="true">
            {g.saetze.map((s) => (
              <span key={s.id} className={`size-3 rounded-full ${laeuft === s.id ? 'bg-safran-fuell' : 'bg-flaeche-2'}`} />
            ))}
          </div>
        </div>
        <Knopf className="w-full" onClick={() => setTeil('fragen')}>
          Weiter zu den Fragen
        </Knopf>
      </>
    )
  }

  return (
    <>
      <p className="font-bold text-firuze">{fehler === 0 ? 'Alles richtig verstanden!' : 'Geschafft! Lies jetzt nach, was du überhört hast.'}</p>
      <Knopf art="haupt" className="my-4 self-start" onClick={umschalten}>
        {liest ? 'Anhalten' : 'Nochmal mit Text anhören'}
      </Knopf>
      <div className="mb-4 rounded-2xl bg-flaeche px-4 py-1">
        <Schalter an={deutsch} aendern={setDeutsch} text="Deutsch zeigen" />
      </div>
      <ol className="mb-6 grid gap-2">
        {g.saetze.map((s) => (
          <li key={s.id} className={`flex items-start gap-3 rounded-2xl bg-flaeche p-3 ${laeuft === s.id ? 'ring-2 ring-firuze' : ''}`}>
            <Abspielen id={s.id} leise />
            <div className="min-w-0 flex-1">
              <p className="um text-lg leading-snug">{s.um}</p>
              <Persisch text={s.fa} className="text-left text-[17px]" />
              {deutsch && <p className="mt-1 text-[15px]">{s.de}</p>}
              {deutsch && <Melden eintragId={s.id} />}
            </div>
          </li>
        ))}
      </ol>
      <Knopf art="haupt" className="mt-auto w-full" onClick={() => nav('/hoeren', { replace: true })}>
        Fertig
      </Knopf>
    </>
  )
}

export function GeschichteSeite() {
  const { id = '' } = useParams()
  const g = geschichte(id)
  if (!g) return <Navigate to="/hoeren" replace />
  return (
    <UebungsRahmen zurueck="/hoeren" ueber="Hörgeschichte" titel={g.titel}>
      <Ablauf key={g.id} g={g} />
    </UebungsRahmen>
  )
}
