import { useLiveQuery } from 'dexie-react-hooks'
import { useEffect, useMemo, useRef, useState } from 'react'
import { db } from '../../db/db'
import { useEinstellungen } from '../../db/hooks'
import { aufnahmeMoeglich, useAufnahme } from '../../ton/aufnahme'
import { pause, spiele, spieleUrl, stoppe, useLaeuft } from '../../ton/ton'
import { AusdruckAnzeige } from '../../ui/AusdruckAnzeige'
import { Knopf } from '../../ui/bausteine'
import { IconMikro, IconStopp } from '../../ui/Icons'
import { Abspielen } from '../../ui/Stern'
import type { SchrittProps } from './SchrittSeite'
import { Punkte } from './WoerterSchritt'

export function SprechenSchritt({ l, fertig }: SchrittProps) {
  const e = useEinstellungen()
  const tempo = e?.tempo ?? 1
  const [i, setI] = useState(0)
  const a = l.ausdruecke[i]
  const letzte = i === l.ausdruecke.length - 1
  const laeuft = useLaeuft()

  const aufnahme = useLiveQuery(() => db.aufnahmen.get(a.id), [a.id])
  const url = useMemo(() => (aufnahme ? URL.createObjectURL(aufnahme.blob) : null), [aufnahme])
  useEffect(() => () => void (url && URL.revokeObjectURL(url)), [url])

  const rec = useAufnahme((blob, typ) => {
    db.aufnahmen.put({ id: a.id, blob, typ, am: new Date().toISOString() })
  })
  const nimmtAuf = rec.status === 'nimmt-auf'

  // Erhöht sich bei jedem Vergleich und beim Weiterblättern, damit ein alter Vergleich nicht dazwischenfunkt
  const vergleich = useRef(0)
  useEffect(() => () => void vergleich.current++, [])

  async function vergleichen() {
    if (!url) return
    const nr = ++vergleich.current
    if (!(await spiele(a.id, tempo))) return
    await pause(400)
    if (vergleich.current === nr) await spieleUrl(url, 'eigene', 1)
  }

  function geheZu(neu: number) {
    vergleich.current++
    rec.stoppe()
    stoppe()
    setI(neu)
  }

  async function aufnehmen() {
    vergleich.current++
    if (nimmtAuf) return rec.stoppe()
    stoppe()
    rec.starte()
  }

  if (!aufnahmeMoeglich()) {
    return (
      <div className="flex flex-1 flex-col">
        <p className="rounded-2xl bg-anar-zart p-4">
          Dieser Browser kann nicht aufnehmen. Sprich die Ausdrücke trotzdem laut nach. Auf dem iPhone klappt die Aufnahme in Safari.
        </p>
        <Knopf art="haupt" className="mt-auto w-full" onClick={fertig}>
          Weiter zum Rollenspiel
        </Knopf>
      </div>
    )
  }

  return (
    <>
      <Punkte anzahl={l.ausdruecke.length} aktuell={i} />
      <div className="flex flex-col items-center rounded-3xl bg-flaeche px-5 py-6">
        <AusdruckAnzeige a={a} ohneDeutsch />
        <p className="mt-2 text-tinte-2">{a.de}</p>
      </div>

      <ol className="mt-4 grid gap-3">
        <li className="flex items-center gap-3">
          <Abspielen id={a.id} label="Vorbild anhören" />
          <span>
            <span className="block font-bold">1. Vorbild anhören</span>
            <span className="block text-[15px] text-tinte-2">So oft du willst</span>
          </span>
        </li>
        <li className="flex items-center gap-3">
          <button
            type="button"
            onClick={aufnehmen}
            aria-label={nimmtAuf ? 'Aufnahme beenden' : 'Aufnahme starten'}
            className={`flex size-12 shrink-0 items-center justify-center rounded-full ${nimmtAuf ? 'animate-pulse bg-anar text-grund' : 'bg-anar-zart text-anar'}`}
          >
            {nimmtAuf ? <IconStopp /> : <IconMikro />}
          </button>
          <span>
            <span className="block font-bold">2. {nimmtAuf ? 'Sprich jetzt … dann tippen' : 'Selbst aufnehmen'}</span>
            <span className="block text-[15px] text-tinte-2">Laut und deutlich, auch wenn es komisch klingt</span>
          </span>
        </li>
        <li className="flex items-center gap-3">
          <Knopf disabled={!url || nimmtAuf} onClick={vergleichen} className="w-12 px-0" aria-label="Vergleichen">
            ⇄
          </Knopf>
          <span>
            <span className="block font-bold">3. Vergleichen</span>
            <span className="block text-[15px] text-tinte-2">
              {laeuft === 'eigene' ? 'Jetzt: deine Aufnahme' : laeuft === a.id && url ? 'Jetzt: das Vorbild' : 'Erst das Vorbild, dann du'}
            </span>
          </span>
        </li>
      </ol>
      {rec.fehler && <p className="mt-3 rounded-2xl bg-anar-zart p-3 text-[15px]">{rec.fehler}</p>}

      <div className="mt-auto grid grid-cols-[auto_1fr] gap-3 pt-6">
        <Knopf onClick={() => geheZu(i - 1)} disabled={i === 0}>
          Zurück
        </Knopf>
        <Knopf art="haupt" onClick={() => (letzte ? fertig() : geheZu(i + 1))}>
          {letzte ? 'Weiter zum Rollenspiel' : 'Nächster Ausdruck'}
        </Knopf>
      </div>
    </>
  )
}
