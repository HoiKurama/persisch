import { useEffect, useRef, useState } from 'react'
import { useEinstellungen } from '../../db/hooks'
import type { Lektion } from '../../inhalt/typen'
import { pause, spiele, stoppe } from '../../ton/ton'
import { Persisch } from '../../ui/AusdruckAnzeige'
import { Flaeche, Knopf } from '../../ui/bausteine'

/** Der Dialog der Lektion mit verteilten Rollen: Die App spricht die anderen, du sprichst Sâm. */
export function DialogMitsprechen({ l }: { l: Lektion }) {
  const e = useEinstellungen()
  const tempo = e?.tempo ?? 1
  const zeilen = l.dialog.zeilen
  const [i, setI] = useState<number | null>(null)
  const [hilfe, setHilfe] = useState(false)
  // Die Zeile ist abgespielt und wartet auf „Weiter“, weil das Abspielen unterbrochen wurde
  const [wartet, setWartet] = useState(false)
  const unten = useRef<HTMLDivElement>(null)
  const z = i === null ? undefined : zeilen[i]
  const duBistDran = z?.sprecher === 'Sâm'

  /** Spielt die Zeile und geht danach weiter. `gilt` sagt, ob sie noch die aktuelle ist. */
  async function spieleZeile(id: string, nr: number, gilt: () => boolean) {
    const ganz = await spiele(id, tempo)
    if (!gilt()) return
    if (!ganz) return setWartet(true)
    await pause(400)
    if (gilt()) geheZu(nr + 1)
  }

  function geheZu(nr: number) {
    setHilfe(false)
    setWartet(false)
    setI(nr)
  }

  const aktuell = useRef<number | null>(null)
  useEffect(() => {
    aktuell.current = i
    if (i !== null) unten.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
    let gilt = true
    if (z && i !== null && !duBistDran) void spieleZeile(z.id, i, () => gilt)
    return () => {
      gilt = false
      aktuell.current = null
      stoppe()
    }
    // nur beim Wechsel der Zeile
  }, [i])

  if (i === null) {
    return (
      <Flaeche>
        <p className="text-lg font-bold">Zum Aufwärmen: Sprich Sâms Rolle</p>
        <p className="mt-1 text-tinte-2">Du spielst den Dialog dieser Lektion nach. Die App spricht die anderen, du bist Sâm.</p>
        <Knopf className="mt-4 w-full" onClick={() => geheZu(0)}>
          Dialog starten
        </Knopf>
      </Flaeche>
    )
  }

  return (
    <Flaeche>
      <ol className="grid gap-2">
        {zeilen.slice(0, i + 1).map((x, n) => {
          const sam = x.sprecher === 'Sâm'
          const verdeckt = sam && n === i && !hilfe
          return (
            <li key={x.id} className={`max-w-[88%] rounded-2xl px-3 py-2 ${sam ? 'justify-self-end bg-firuze-zart' : 'justify-self-start bg-flaeche-2'}`}>
              <p className="text-[13px] font-bold text-tinte-2">{sam ? 'Du (Sâm)' : x.sprecher}</p>
              {verdeckt ? (
                <p>
                  Sag auf Persisch: <strong>{x.de}</strong>
                </p>
              ) : (
                <>
                  <p className="um leading-snug">{x.um}</p>
                  <Persisch text={x.fa} className="text-[16px]" />
                  <p className="text-[15px] text-tinte-2">{x.de}</p>
                </>
              )}
            </li>
          )
        })}
      </ol>
      <div ref={unten} className="mt-4 scroll-mb-6">
        {!z ? (
          <>
            <p className="mb-3 font-bold text-firuze">Geschafft! Du hast das ganze Gespräch geführt.</p>
            <Knopf className="w-full" onClick={() => geheZu(0)}>
              Nochmal
            </Knopf>
          </>
        ) : wartet ? (
          <Knopf className="w-full" onClick={() => geheZu(i + 1)}>
            Weiter
          </Knopf>
        ) : duBistDran ? (
          <div className="grid grid-cols-[auto_1fr] gap-2">
            <Knopf disabled={hilfe} onClick={() => setHilfe(true)}>
              Tipp
            </Knopf>
            <Knopf
              art="haupt"
              onClick={() => {
                setHilfe(true)
                void spieleZeile(z.id, i, () => aktuell.current === i)
              }}
            >
              Gesagt, Vorbild hören
            </Knopf>
          </div>
        ) : (
          <p className="text-center text-tinte-2">Hör zu …</p>
        )}
      </div>
    </Flaeche>
  )
}
