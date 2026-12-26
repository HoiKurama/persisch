import { useEffect, useState } from 'react'
import { useEinstellungen } from '../db/hooks'
import { mische } from '../logic/quiz'
import type { AuswahlFrage } from '../logic/verben'
import { spiele, stoppe } from '../ton/ton'
import { Knopf } from '../ui/bausteine'
import { Abspielen } from '../ui/Stern'
import { Punkte } from './schritte/WoerterSchritt'

/** Frage mit vier Antworten. Falsch beantwortete Fragen kommen am Ende neu gemischt nochmal. */
export function AuswahlQuiz({ fragen, fertig, falsch }: { fragen: AuswahlFrage[]; fertig: (fehler: number) => void; falsch?: (f: AuswahlFrage) => void }) {
  const tempo = useEinstellungen()?.tempo ?? 1
  const [reihe, setReihe] = useState(fragen)
  const [i, setI] = useState(0)
  const [gewaehlt, setGewaehlt] = useState<string | null>(null)
  const [fehler, setFehler] = useState(0)
  const f = reihe[i]
  const nurTon = !f.frage

  useEffect(() => {
    if (nurTon && f.tonId) spiele(f.tonId, tempo)
    return () => stoppe()
    // nur beim Wechsel der Frage
  }, [i])

  function waehle(o: string) {
    if (gewaehlt) return
    setGewaehlt(o)
    if (o !== f.richtig) {
      setFehler(fehler + 1)
      falsch?.(f)
      setReihe([...reihe, { ...f, optionen: mische(f.optionen) }])
    }
    if (!nurTon && f.tonId) spiele(f.tonId, tempo)
  }

  function weiter() {
    if (i + 1 >= reihe.length) return fertig(fehler)
    setGewaehlt(null)
    setI(i + 1)
  }

  return (
    <>
      <Punkte anzahl={reihe.length} aktuell={i} />
      <div className="flex min-h-40 flex-col items-center justify-center rounded-3xl bg-flaeche px-5 py-5 text-center">
        <p className="text-tinte-2">{f.aufgabe}</p>
        {f.frage ? (
          <p className="mt-1 text-2xl font-bold">{f.frage}</p>
        ) : (
          <div className="mt-3">{f.tonId && <Abspielen id={f.tonId} gross />}</div>
        )}
        {gewaehlt && f.loesung && <p className="um mt-3 text-lg">{f.loesung}</p>}
      </div>
      <div className="mt-4 grid gap-2" role="group" aria-label="Antworten">
        {f.optionen.map((o) => {
          const zustand = !gewaehlt
            ? 'border-linie bg-flaeche hover:border-tinte-2'
            : o === f.richtig
              ? 'border-firuze bg-firuze-zart'
              : o === gewaehlt
                ? 'border-anar bg-anar-zart'
                : 'border-linie bg-flaeche opacity-50'
          return (
            <button key={`${i}-${o}`} type="button" onClick={() => waehle(o)} className={`min-h-14 rounded-2xl border-2 px-4 text-left font-bold transition-colors ${zustand}`}>
              {o}
            </button>
          )
        })}
      </div>
      {gewaehlt && (
        <div className="mt-auto pt-4">
          <p className={`mb-3 font-bold ${gewaehlt === f.richtig ? 'text-firuze' : 'text-anar'}`}>
            {gewaehlt === f.richtig ? 'Richtig!' : 'Nicht ganz. Die Frage kommt am Ende nochmal.'}
          </p>
          <Knopf art="haupt" className="w-full" onClick={weiter}>
            Weiter
          </Knopf>
        </div>
      )}
    </>
  )
}
