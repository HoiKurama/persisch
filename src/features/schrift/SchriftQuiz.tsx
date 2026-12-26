import { useEffect, useState } from 'react'
import { useEinstellungen } from '../../db/hooks'
import { mische } from '../../logic/quiz'
import type { SchriftFrage } from '../../logic/schrift'
import { spiele, stoppe } from '../../ton/ton'
import { Knopf } from '../../ui/bausteine'
import { Abspielen } from '../../ui/Stern'
import { Punkte } from '../schritte/WoerterSchritt'

const AUFGABE: Record<SchriftFrage['art'], string> = {
  laut: 'Welcher Laut ist das?',
  lesen: 'Lies das Wort:',
  finden: 'Welches Wort hörst du?',
}

/** Vier Antworten zur Wahl. Falsch beantwortete Fragen kommen am Ende nochmal. */
export function SchriftQuiz({ fragen, fertig }: { fragen: SchriftFrage[]; fertig: (fehler: number) => void }) {
  const e = useEinstellungen()
  const tempo = e?.tempo ?? 1
  const [reihe, setReihe] = useState(fragen)
  const [i, setI] = useState(0)
  const [gewaehlt, setGewaehlt] = useState<string | null>(null)
  const [fehler, setFehler] = useState(0)
  const f = reihe[i]

  useEffect(() => {
    if (f.art === 'finden') spiele(f.tonId, tempo)
    return () => stoppe()
    // nur beim Wechsel der Frage
  }, [i])

  function waehle(o: string) {
    if (gewaehlt) return
    setGewaehlt(o)
    if (o !== f.richtig) {
      setFehler(fehler + 1)
      // Neu gemischt, damit man sich nicht nur die Position der Antwort merkt
      setReihe([...reihe, { ...f, optionen: mische(f.optionen) }])
    }
    if (f.art !== 'finden') spiele(f.tonId, tempo)
  }

  function weiter() {
    if (i + 1 >= reihe.length) return fertig(fehler)
    setGewaehlt(null)
    setI(i + 1)
  }

  return (
    <>
      <Punkte anzahl={reihe.length} aktuell={i} />
      <div className="flex min-h-52 flex-col items-center justify-center rounded-3xl bg-flaeche px-5 py-5 text-center">
        <p className="font-bold">{AUFGABE[f.art]}</p>
        {f.art === 'finden' ? (
          <div className="mt-3">
            <Abspielen id={f.tonId} gross />
          </div>
        ) : (
          <p lang="fa" className="fa text-[64px] leading-[1.6]!">
            {f.fa}
          </p>
        )}
        {gewaehlt && (
          <p className="mt-2">
            <span className="um text-xl">{f.um}</span> <span className="text-tinte-2">– {f.de}</span>
          </p>
        )}
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2" role="group" aria-label="Antworten">
        {f.optionen.map((o) => {
          const zustand = !gewaehlt
            ? 'border-linie bg-flaeche hover:border-tinte-2'
            : o === f.richtig
              ? 'border-firuze bg-firuze-zart'
              : o === gewaehlt
                ? 'border-anar bg-anar-zart'
                : 'border-linie bg-flaeche opacity-50'
          return (
            <button key={`${i}-${o}`} type="button" onClick={() => waehle(o)} className={`min-h-16 rounded-2xl border-2 px-3 transition-colors ${zustand}`}>
              {f.art === 'finden' ? (
                <span lang="fa" className="fa text-[26px]">
                  {o}
                </span>
              ) : (
                <span className="um text-xl">{o}</span>
              )}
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
