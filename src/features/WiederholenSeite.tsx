import { useLiveQuery } from 'dexie-react-hooks'
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { karteBewerten } from '../db/aktionen'
import { db, type EigenesWort } from '../db/db'
import { useEinstellungen, useHeute, useLernzeit } from '../db/hooks'
import { kartenInhalt } from '../inhalt'
import { vonISO } from '../logic/datum'
import type { Bewertung, Karte } from '../logic/leitner'
import { mische } from '../logic/quiz'
import { stelleWiederholungZusammen } from '../logic/sitzung'
import { spiele, stoppe } from '../ton/ton'
import { AusdruckAnzeige } from '../ui/AusdruckAnzeige'
import { Flaeche, Knopf, Seite } from '../ui/bausteine'
import { Melden } from '../ui/Melden'
import { Abspielen } from '../ui/Stern'

const BEWERTUNGEN: { wert: Bewertung; text: string; stil: string }[] = [
  { wert: 'nochmal', text: 'Nochmal', stil: 'bg-anar-zart text-anar' },
  { wert: 'schwer', text: 'Schwer', stil: 'bg-flaeche-2' },
  { wert: 'gut', text: 'Gut', stil: 'bg-firuze text-grund' },
]

function Sitzung({ start, eigene, zaehlt, ende }: { start: Karte[]; eigene: EigenesWort[]; zaehlt: boolean; ende: (anzahl: number) => void }) {
  const e = useEinstellungen()
  const [reihe, setReihe] = useState(start)
  const [i, setI] = useState(0)
  const [offen, setOffen] = useState(false)
  useLernzeit()
  const k = reihe[i]
  const inhalt = k && kartenInhalt(k.ausdruckId, eigene)
  const a = inhalt?.a
  const ton = inhalt?.ton
  const tempo = e?.tempo ?? 1

  useEffect(() => {
    if (k?.richtung === 'hoeren' && a && ton) spiele(a.id, tempo)
    return () => stoppe()
    // nur beim Wechsel der Karte
  }, [i, reihe.length])

  useEffect(() => {
    if (!k) ende(start.length)
  }, [k, ende, start.length])

  if (!k || !a) return null

  function aufdecken() {
    setOffen(true)
    if (k.richtung === 'sprechen' && ton) spiele(a!.id, tempo)
  }

  async function bewerten(b: Bewertung) {
    const neu = zaehlt ? await karteBewerten(k, b) : k
    if (b === 'nochmal') setReihe((r) => [...r, neu])
    setOffen(false)
    setI(i + 1)
  }

  return (
    <div className="flex min-h-[calc(100dvh-180px)] flex-col">
      <div className="mb-4 flex items-center justify-between text-[15px] text-tinte-2">
        <span>
          Karte {Math.min(i + 1, reihe.length)} von {reihe.length}
        </span>
        <span>{k.richtung === 'hoeren' ? ton ? 'Hören und verstehen' : 'Lesen und verstehen' : 'Selbst sagen'}</span>
      </div>
      <Flaeche className="flex flex-1 flex-col items-center justify-center text-center">
        {k.richtung === 'hoeren' ? (
          <>
            {ton ? <Abspielen id={a.id} gross /> : !offen && <p className="um max-w-full text-[30px] leading-tight break-words">{a.um}</p>}
            {!offen && <p className="mt-4 font-bold">Was bedeutet das?</p>}
          </>
        ) : (
          <>
            <p className="text-[15px] text-tinte-2">Sag laut auf Persisch:</p>
            <p className="mt-1 text-2xl font-bold">{a.de}</p>
            {offen && ton && (
              <div className="mt-4">
                <Abspielen id={a.id} />
              </div>
            )}
          </>
        )}
        {offen && (
          <div className="mt-5">
            <AusdruckAnzeige a={a} ohneDeutsch={k.richtung === 'sprechen'} />
            {ton && <Melden key={k.id} eintragId={a.id} />}
          </div>
        )}
      </Flaeche>
      <div className="mt-4">
        {offen ? (
          <>
            <p className="mb-2 text-center text-[15px] text-tinte-2">Wie gut wusstest du es?</p>
            <div className="grid grid-cols-3 gap-2">
              {BEWERTUNGEN.map((b) => (
                <button key={b.wert} type="button" onClick={() => bewerten(b.wert)} className={`min-h-13 rounded-2xl font-bold ${b.stil}`}>
                  {b.text}
                </button>
              ))}
            </div>
          </>
        ) : (
          <Knopf art="haupt" className="w-full" onClick={aufdecken}>
            Aufdecken
          </Knopf>
        )}
      </div>
    </div>
  )
}

export function WiederholenSeite() {
  const e = useEinstellungen()
  const nav = useNavigate()
  const tag = useHeute()
  const daten = useLiveQuery(async () => {
    const [alle, eigene] = await Promise.all([db.karten.toArray(), db.eigene.toArray()])
    // Karten ohne Inhalt (z. B. nach einem alten Backup) überspringen
    return { eigene, karten: alle.filter((k) => kartenInhalt(k.ausdruckId, eigene)) }
  })
  const [sitzung, setSitzung] = useState<{ karten: Karte[]; zaehlt: boolean } | null>(null)
  const [geschafft, setGeschafft] = useState<number | null>(null)

  if (!e || !daten) return null
  const { karten, eigene } = daten

  if (sitzung) {
    return (
      <Seite titel={sitzung.zaehlt ? 'Wiederholen' : 'Freies Üben'}>
        <Sitzung
          start={sitzung.karten}
          eigene={eigene}
          zaehlt={sitzung.zaehlt}
          ende={(n) => {
            setSitzung(null)
            setGeschafft(n)
          }}
        />
      </Seite>
    )
  }

  const plan = stelleWiederholungZusammen(karten, tag, e.tagesziel)
  const naechste = karten.filter((k) => k.faellig > tag).sort((a, b) => (a.faellig < b.faellig ? -1 : 1))[0]

  return (
    <Seite titel="Wiederholen" unter="Der Karteikasten zeigt dir jeden Ausdruck wieder, kurz bevor du ihn vergessen würdest.">
      {geschafft !== null && (
        <p className="mb-4 rounded-2xl bg-firuze-zart p-4 font-bold">
          Fertig! {geschafft} {geschafft === 1 ? 'Karte' : 'Karten'} geübt. <span className="um">âfarin!</span> (Bravo!)
        </p>
      )}
      {karten.length === 0 ? (
        <Flaeche>
          <p className="text-lg font-bold">Der Karteikasten ist noch leer.</p>
          <p className="mt-1 text-tinte-2">Nach dem Schritt „Wörter und Sätze“ einer Lektion landen die Ausdrücke hier. Dazu kommen eigene Wörter und Verbformen, die im Verb-Trainer falsch waren.</p>
          <Knopf art="haupt" className="mt-4 w-full" onClick={() => nav('/lektion/l01')}>
            Zu Lektion 1
          </Knopf>
        </Flaeche>
      ) : plan.length > 0 ? (
        <Flaeche>
          <p className="text-xl font-bold">{plan.length === 1 ? '1 Karte ist dran' : `${plan.length} Karten sind dran`}</p>
          <p className="mt-1 text-tinte-2">
            Bei manchen Karten hörst du etwas und sagst, was es bedeutet. Bei anderen siehst du Deutsch und sagst es laut auf Persisch. Dann deckst du auf und bewertest
            ehrlich.
          </p>
          <Knopf art="haupt" className="mt-4 w-full" onClick={() => setSitzung({ karten: plan, zaehlt: true })}>
            Los
          </Knopf>
        </Flaeche>
      ) : (
        <Flaeche>
          <p className="text-xl font-bold">Gerade ist nichts dran.</p>
          {naechste && (
            <p className="mt-1 text-tinte-2">
              Die nächsten Karten kommen am {vonISO(naechste.faellig).toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' })}.
            </p>
          )}
          <Knopf className="mt-4 w-full" onClick={() => setSitzung({ karten: mische(karten).slice(0, 10), zaehlt: false })}>
            10 zufällige Karten üben
          </Knopf>
          <p className="mt-2 text-[14px] text-tinte-2">Freies Üben ändert nichts an deinem Plan.</p>
        </Flaeche>
      )}

      <Link to="/eigene" className="mt-4 flex min-h-14 flex-col justify-center rounded-3xl bg-firuze-zart px-5 py-3 hover:brightness-95">
        <span className="font-bold">Eigenes Wort eintragen</span>
        <span className="text-[15px] leading-snug text-tinte-2">{eigene.length ? `${eigene.length} schon im Kasten` : 'Aufgeschnapptes von der Familie'}</span>
      </Link>

      <Faecher karten={karten} />
    </Seite>
  )
}

function Faecher({ karten }: { karten: Karte[] }) {
  if (!karten.length) return null
  const proFach = [1, 2, 3, 4, 5].map((f) => karten.filter((k) => k.fach === f).length)
  const max = Math.max(...proFach, 1)
  return (
    <section className="mt-8">
      <h2 className="mb-1 text-lg font-bold">Dein Karteikasten</h2>
      <p className="mb-3 text-[15px] text-tinte-2">Fach 1 = ganz neu, Fach 5 = sitzt sicher.</p>
      <div className="flex h-32 items-end gap-2">
        {proFach.map((n, i) => (
          <div key={i} className="flex flex-1 flex-col items-center gap-1">
            <span className="text-[14px] font-bold">{n}</span>
            <div className="w-full rounded-t-xl bg-safran-fuell" style={{ height: `${Math.max(4, (n / max) * 80)}px`, opacity: 0.45 + i * 0.13 }} />
            <span className="text-[13px] text-tinte-2">Fach {i + 1}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
