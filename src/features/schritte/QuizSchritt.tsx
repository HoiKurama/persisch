import { useEffect, useMemo, useState } from 'react'
import { useEinstellungen } from '../../db/hooks'
import { ALLE_AUSDRUECKE } from '../../inhalt'
import type { Ausdruck } from '../../inhalt/typen'
import { antworten, mische } from '../../logic/quiz'
import { spiele } from '../../ton/ton'
import { Persisch } from '../../ui/AusdruckAnzeige'
import { Knopf } from '../../ui/bausteine'
import { Abspielen } from '../../ui/Stern'
import type { SchrittProps } from './SchrittSeite'
import { Punkte } from './WoerterSchritt'

/** Hören → Bedeutung wählen. Falsch beantwortete Fragen kommen am Ende nochmal. */
export function QuizSchritt({ l, fertig }: SchrittProps) {
  const e = useEinstellungen()
  const [reihe, setReihe] = useState<Ausdruck[]>(() => mische(l.ausdruecke))
  const [i, setI] = useState(0)
  const [gewaehlt, setGewaehlt] = useState<string | null>(null)
  const [fehler, setFehler] = useState(0)
  const a = reihe[i]
  const optionen = useMemo(() => (a ? antworten(a, l.ausdruecke, ALLE_AUSDRUECKE) : []), [a, i, l.ausdruecke])

  useEffect(() => {
    if (a) spiele(a.id, e?.tempo ?? 1)
    // nur beim Wechsel der Frage
  }, [i, reihe.length])

  if (!a) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <p className="text-2xl font-bold">Geschafft!</p>
        <p className="mt-2 text-tinte-2">
          {fehler === 0 ? 'Alles beim ersten Versuch richtig.' : `${fehler} Fehler, beim zweiten Versuch hat es geklappt.`}
        </p>
        <Knopf art="haupt" className="mt-8 w-full" onClick={fertig}>
          Weiter zum Sätze bauen
        </Knopf>
      </div>
    )
  }

  const richtig = gewaehlt === a.id
  function waehle(id: string) {
    if (gewaehlt) return
    setGewaehlt(id)
    if (id !== a.id) {
      setFehler((f) => f + 1)
      setReihe((r) => [...r, a])
    }
  }
  function weiter() {
    setGewaehlt(null)
    setI(i + 1)
  }

  return (
    <>
      <Punkte anzahl={reihe.length} aktuell={i} />
      <div className="flex flex-col items-center rounded-3xl bg-flaeche px-5 py-6 text-center">
        <Abspielen id={a.id} gross />
        <p className="mt-3 font-bold">Was hörst du?</p>
        {gewaehlt && (
          <div className="mt-3">
            <p className="um text-2xl">{a.um}</p>
            <Persisch text={a.fa} className="text-xl" />
          </div>
        )}
      </div>
      <div className="mt-4 grid gap-2" role="group" aria-label="Antworten">
        {optionen.map((o) => {
          const istRichtig = o.id === a.id
          const zustand = !gewaehlt
            ? 'border-linie bg-flaeche hover:border-tinte-2'
            : istRichtig
              ? 'border-firuze bg-firuze-zart'
              : o.id === gewaehlt
                ? 'border-anar bg-anar-zart'
                : 'border-linie bg-flaeche opacity-50'
          return (
            <button
              key={`${i}-${o.id}`}
              type="button"
              onClick={() => waehle(o.id)}
              className={`min-h-14 rounded-2xl border-2 px-4 text-left font-bold transition-colors ${zustand}`}
            >
              {o.de}
            </button>
          )
        })}
      </div>
      {gewaehlt && (
        <div className="mt-auto pt-4">
          <p className={`mb-3 font-bold ${richtig ? 'text-firuze' : 'text-anar'}`}>{richtig ? 'Richtig!' : 'Nicht ganz. Die Frage kommt am Ende nochmal.'}</p>
          <Knopf art="haupt" className="w-full" onClick={weiter}>
            Weiter
          </Knopf>
        </div>
      )}
    </>
  )
}
