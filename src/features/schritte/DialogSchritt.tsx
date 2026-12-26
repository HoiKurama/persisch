import { useEffect, useRef, useState } from 'react'
import { useEinstellungen } from '../../db/hooks'
import { pause, spiele, stoppe, useLaeuft } from '../../ton/ton'
import { Persisch } from '../../ui/AusdruckAnzeige'
import { Knopf, Schalter } from '../../ui/bausteine'
import { Melden } from '../../ui/Melden'
import { Abspielen } from '../../ui/Stern'
import type { SchrittProps } from './SchrittSeite'

export function DialogSchritt({ l, fertig }: SchrittProps) {
  const e = useEinstellungen()
  const laeuft = useLaeuft()
  const [deutsch, setDeutsch] = useState(false)
  const [allesLaeuft, setAllesLaeuft] = useState(false)
  // Jeder Durchlauf hat eine Nummer. Ändert sie sich, hört der alte Durchlauf auf.
  const lauf = useRef(0)
  useEffect(() => () => void lauf.current++, [])

  async function allesAbspielen() {
    const nr = ++lauf.current
    if (allesLaeuft) {
      stoppe()
      setAllesLaeuft(false)
      return
    }
    setAllesLaeuft(true)
    for (const z of l.dialog.zeilen) {
      // false: angehalten oder ein einzelner Satz angetippt
      if (!(await spiele(z.id, e?.tempo ?? 1))) break
      await pause(500)
      if (lauf.current !== nr) return
    }
    if (lauf.current === nr) setAllesLaeuft(false)
  }

  return (
    <>
      <p className="text-tinte-2">{l.dialog.szene}</p>
      <p className="mt-1 text-[15px] text-tinte-2">Hör den Dialog erst ein-, zweimal ohne Deutsch. Dann blende die Übersetzung ein.</p>

      <div className="my-4 flex flex-wrap items-center gap-3">
        <Knopf art="haupt" onClick={allesAbspielen}>
          {allesLaeuft ? 'Anhalten' : 'Ganzen Dialog abspielen'}
        </Knopf>
      </div>
      <div className="mb-4 rounded-2xl bg-flaeche px-4 py-1">
        <Schalter an={deutsch} aendern={setDeutsch} text="Deutsch zeigen" />
      </div>

      <ol className="grid gap-3 pb-6">
        {l.dialog.zeilen.map((z) => {
          const sam = z.sprecher === 'Sâm'
          return (
            <li key={z.id} className={`flex ${sam ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[88%] rounded-3xl p-3 pr-2 transition-shadow ${sam ? 'rounded-br-md bg-firuze-zart' : 'rounded-bl-md bg-flaeche'} ${
                  laeuft === z.id ? 'ring-2 ring-firuze' : ''
                }`}
              >
                <p className="text-[13px] font-bold text-tinte-2">{z.sprecher}</p>
                <div className="flex items-start gap-2">
                  <div className="min-w-0 flex-1">
                    <p className="um text-lg leading-snug">{z.um}</p>
                    <Persisch text={z.fa} className="text-[17px]" />
                    {deutsch && <p className="mt-1 text-[15px]">{z.de}</p>}
                  </div>
                  <Abspielen id={z.id} leise={!sam} />
                </div>
                {deutsch && (
                  <div className="-mb-2 text-right">
                    <Melden eintragId={z.id} />
                  </div>
                )}
              </div>
            </li>
          )
        })}
      </ol>
      <Knopf art="haupt" className="mt-auto w-full" onClick={fertig}>
        Weiter zu den Wörtern
      </Knopf>
    </>
  )
}
