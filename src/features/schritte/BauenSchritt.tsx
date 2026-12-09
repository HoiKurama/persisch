import { useMemo, useState } from 'react'
import { useEinstellungen } from '../../db/hooks'
import { bausteine, istRichtigGebaut, mische, saetzeZumBauen } from '../../logic/quiz'
import { spiele } from '../../ton/ton'
import { Persisch } from '../../ui/AusdruckAnzeige'
import { Knopf } from '../../ui/bausteine'
import { Abspielen } from '../../ui/Stern'
import type { SchrittProps } from './SchrittSeite'
import { Punkte } from './WoerterSchritt'

export function BauenSchritt({ l, fertig }: SchrittProps) {
  const e = useEinstellungen()
  const saetze = useMemo(() => saetzeZumBauen(l.ausdruecke, l.dialog.zeilen), [l])
  const [i, setI] = useState(0)
  const s = saetze[i]
  // Bausteine mit Index, damit doppelte Wörter (z. B. zweimal „ye“) unterscheidbar bleiben
  const teile = useMemo(() => mische(bausteine(s.um).map((w, n) => ({ w, n }))), [s])
  const [gewaehlt, setGewaehlt] = useState<number[]>([])
  const [ergebnis, setErgebnis] = useState<'richtig' | 'falsch' | null>(null)
  const [wackeln, setWackeln] = useState(0)

  const woerter = gewaehlt.map((n) => teile.find((t) => t.n === n)!.w)
  const alleGewaehlt = gewaehlt.length === teile.length

  function pruefen() {
    if (istRichtigGebaut(woerter, s)) {
      setErgebnis('richtig')
      spiele(s.id, e?.tempo ?? 1)
    } else {
      setErgebnis('falsch')
      setWackeln((w) => w + 1)
    }
  }
  function weiter() {
    setGewaehlt([])
    setErgebnis(null)
    if (i + 1 < saetze.length) setI(i + 1)
    else fertig()
  }

  return (
    <>
      <Punkte anzahl={saetze.length} aktuell={i} />
      <p className="text-tinte-2">Bau den Satz auf Persisch:</p>
      <p className="mt-1 text-xl font-bold">{s.de}</p>

      <div
        key={wackeln}
        className={`mt-5 flex min-h-20 flex-wrap content-start gap-2 rounded-3xl border-2 border-dashed p-3 ${
          ergebnis === 'richtig' ? 'border-firuze bg-firuze-zart' : ergebnis === 'falsch' ? 'wackeln border-anar' : 'border-linie'
        }`}
        aria-label="Dein Satz"
      >
        {gewaehlt.map((n) => (
          <button
            key={n}
            type="button"
            disabled={ergebnis === 'richtig'}
            onClick={() => {
              setErgebnis(null)
              setGewaehlt(gewaehlt.filter((x) => x !== n))
            }}
            className="um min-h-11 rounded-xl bg-flaeche px-3 text-lg shadow-sm"
          >
            {teile.find((t) => t.n === n)!.w}
          </button>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap gap-2" aria-label="Bausteine">
        {teile.map((t) => {
          const benutzt = gewaehlt.includes(t.n)
          return (
            <button
              key={t.n}
              type="button"
              disabled={benutzt || ergebnis === 'richtig'}
              onClick={() => {
                setErgebnis(null)
                setGewaehlt([...gewaehlt, t.n])
              }}
              className={`um min-h-11 rounded-xl border-2 border-linie bg-flaeche px-3 text-lg ${benutzt ? 'invisible' : 'hover:border-firuze'}`}
            >
              {t.w}
            </button>
          )
        })}
      </div>

      {ergebnis === 'richtig' && (
        <div className="mt-5 flex items-center gap-3 rounded-3xl bg-flaeche p-4">
          <Abspielen id={s.id} />
          <div>
            <p className="font-bold text-firuze">Richtig!</p>
            <Persisch text={s.fa} className="text-lg" />
          </div>
        </div>
      )}
      {ergebnis === 'falsch' && (
        <p className="mt-4 text-anar">
          Noch nicht. Richtig wäre: <span className="um">{s.um}</span>
        </p>
      )}

      <div className="mt-auto pt-6">
        {ergebnis === 'richtig' ? (
          <Knopf art="haupt" className="w-full" onClick={weiter}>
            {i + 1 < saetze.length ? 'Nächster Satz' : 'Weiter zum Nachsprechen'}
          </Knopf>
        ) : ergebnis === 'falsch' ? (
          <Knopf
            art="haupt"
            className="w-full"
            onClick={() => {
              setGewaehlt([])
              setErgebnis(null)
            }}
          >
            Nochmal versuchen
          </Knopf>
        ) : (
          <Knopf art="haupt" className="w-full" disabled={!alleGewaehlt} onClick={pruefen}>
            Prüfen
          </Knopf>
        )}
      </div>
    </>
  )
}
