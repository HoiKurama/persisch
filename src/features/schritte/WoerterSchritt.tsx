import { useEffect, useState } from 'react'
import { useEinstellungen } from '../../db/hooks'
import { spiele } from '../../ton/ton'
import { AusdruckAnzeige } from '../../ui/AusdruckAnzeige'
import { Knopf } from '../../ui/bausteine'
import { Melden } from '../../ui/Melden'
import { Abspielen } from '../../ui/Stern'
import type { SchrittProps } from './SchrittSeite'

/** Fortschritt als Punkte, z. B. für „3 von 10“. */
export function Punkte({ anzahl, aktuell }: { anzahl: number; aktuell: number }) {
  return (
    <div className="mb-5 flex gap-1" aria-label={`${aktuell + 1} von ${anzahl}`}>
      {Array.from({ length: anzahl }, (_, i) => (
        <span key={i} className={`h-1.5 flex-1 rounded-full ${i <= aktuell ? 'bg-safran-fuell' : 'bg-flaeche-2'}`} />
      ))}
    </div>
  )
}

export function WoerterSchritt({ l, fertig }: SchrittProps) {
  const e = useEinstellungen()
  const [i, setI] = useState(0)
  const a = l.ausdruecke[i]
  const letzte = i === l.ausdruecke.length - 1

  // Jeder neue Ausdruck wird einmal automatisch vorgespielt
  useEffect(() => {
    spiele(a.id, e?.tempo ?? 1)
  }, [a.id])

  return (
    <>
      <Punkte anzahl={l.ausdruecke.length} aktuell={i} />
      <div className="flex flex-1 flex-col items-center justify-center rounded-3xl bg-flaeche px-5 py-8">
        <Abspielen id={a.id} gross />
        <div className="mt-6">
          <AusdruckAnzeige a={a} />
        </div>
        <div className="mt-4">
          <Melden key={a.id} eintragId={a.id} />
        </div>
      </div>
      <p className="mt-3 text-center text-[15px] text-tinte-2">Sprich jeden Ausdruck einmal laut mit.</p>
      <div className="mt-4 grid grid-cols-[auto_1fr] gap-3">
        <Knopf onClick={() => setI(i - 1)} disabled={i === 0}>
          Zurück
        </Knopf>
        <Knopf art="haupt" onClick={() => (letzte ? fertig() : setI(i + 1))}>
          {letzte ? 'In den Karteikasten' : 'Nächster Ausdruck'}
        </Knopf>
      </div>
    </>
  )
}
