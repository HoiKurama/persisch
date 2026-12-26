import { useLiveQuery } from 'dexie-react-hooks'
import { useRef, useState } from 'react'
import { wortLoeschen, wortSpeichern, type WortEingabe } from '../db/aktionen'
import { db, type EigenesWort } from '../db/db'
import { useLernzeit } from '../db/hooks'
import { Persisch } from '../ui/AusdruckAnzeige'
import { Flaeche, Knopf, Seite } from '../ui/bausteine'

const LEER: WortEingabe = { um: '', de: '', fa: '', tipp: '' }

const FELDER: { feld: keyof WortEingabe; titel: string; beispiel: string; pflicht?: boolean }[] = [
  { feld: 'um', titel: 'Persisch, so wie du es hörst', beispiel: 'z. B. ghorbunet beram', pflicht: true },
  { feld: 'de', titel: 'Deutsch', beispiel: 'z. B. Hab dich lieb', pflicht: true },
  { feld: 'tipp', titel: 'Notiz (freiwillig)', beispiel: 'z. B. sagt man zum Abschied' },
  { feld: 'fa', titel: 'Persische Schrift (freiwillig)', beispiel: 'قربونت برم' },
]

export function EigeneSeite() {
  const woerter = useLiveQuery(async () => (await db.eigene.toArray()).sort((a, b) => (a.am < b.am ? 1 : -1)))
  const [eingabe, setEingabe] = useState(LEER)
  const [aendert, setAendert] = useState<string | null>(null)
  const [hinweis, setHinweis] = useState('')
  const formular = useRef<HTMLFormElement>(null)
  useLernzeit()
  if (!woerter) return null

  const bereit = eingabe.um.trim() !== '' && eingabe.de.trim() !== ''

  function zuruecksetzen() {
    setEingabe(LEER)
    setAendert(null)
  }

  async function speichern() {
    if (!bereit) return
    const w = eingabe
    const id = aendert ?? undefined
    // Sofort leeren, damit doppeltes Tippen das Wort nicht zweimal anlegt
    zuruecksetzen()
    try {
      await wortSpeichern(w, id)
      setHinweis(id ? `„${w.um.trim()}“ ist geändert.` : `„${w.um.trim()}“ liegt im Karteikasten und ist ab morgen dran.`)
    } catch {
      setEingabe(w)
      setAendert(id ?? null)
      setHinweis('Speichern hat nicht geklappt. Versuch es nochmal.')
    }
  }

  function bearbeiten(w: EigenesWort) {
    setEingabe({ um: w.um, de: w.de, fa: w.fa, tipp: w.tipp ?? '' })
    setAendert(w.id)
    setHinweis('')
    formular.current?.scrollIntoView({ block: 'center' })
  }

  async function loeschen(w: EigenesWort) {
    if (!confirm(`„${w.um}“ löschen? Die Karten dazu verschwinden auch.`)) return
    await wortLoeschen(w.id)
    if (aendert === w.id) zuruecksetzen()
    setHinweis(`„${w.um}“ ist gelöscht.`)
  }

  return (
    <Seite titel="Eigene Wörter" unter="Etwas bei der Familie aufgeschnappt? Trag es ein, dann übst du es im Karteikasten mit.">
      <form
        ref={formular}
        onSubmit={(ev) => {
          ev.preventDefault()
          void speichern()
        }}
      >
        <Flaeche className="grid gap-4">
          <h2 className="text-lg font-bold">{aendert ? 'Wort ändern' : 'Neues Wort'}</h2>
          {FELDER.map((f) => (
            <label key={f.feld} className="block text-[15px] font-bold">
              {f.titel}
              <input
                value={eingabe[f.feld] ?? ''}
                onChange={(ev) => setEingabe({ ...eingabe, [f.feld]: ev.target.value })}
                required={f.pflicht}
                placeholder={f.beispiel}
                maxLength={200}
                autoCorrect={f.feld === 'um' ? 'off' : undefined}
                autoCapitalize={f.feld === 'um' ? 'none' : undefined}
                spellCheck={f.feld === 'um' ? false : undefined}
                lang={f.feld === 'fa' ? 'fa' : undefined}
                dir={f.feld === 'fa' ? 'rtl' : undefined}
                className={`mt-1 min-h-12 w-full rounded-xl border-2 border-linie bg-grund px-3 text-[17px] font-normal placeholder:text-tinte-2 ${f.feld === 'fa' ? 'fa' : ''}`}
              />
            </label>
          ))}
          <p className="text-[15px] text-tinte-2">Für das lange â: Halte auf der Tastatur das a gedrückt. Ein normales a geht auch.</p>
          <div className="flex gap-2">
            {aendert && <Knopf onClick={zuruecksetzen}>Abbrechen</Knopf>}
            <Knopf type="submit" art="haupt" className="flex-1" disabled={!bereit}>
              {aendert ? 'Änderung speichern' : 'In den Karteikasten'}
            </Knopf>
          </div>
        </Flaeche>
      </form>

      <p role="status" className={hinweis ? 'mt-4 rounded-2xl bg-firuze-zart p-3 font-bold break-words' : ''}>
        {hinweis}
      </p>

      <h2 className="mb-2 mt-8 text-lg font-bold">Deine Wörter{woerter.length > 0 && ` (${woerter.length})`}</h2>
      {woerter.length === 0 ? (
        <p className="text-tinte-2">Noch keine. Eigene Wörter haben keinen Ton. Lass sie dir am besten von jemandem aus der Familie vorsprechen.</p>
      ) : (
        <ul className="divide-y divide-linie rounded-3xl bg-flaeche px-4">
          {woerter.map((w) => (
            <li key={w.id} className="py-3">
              <p className="font-bold leading-snug break-words">{w.de}</p>
              <p className="um leading-snug break-words text-firuze">{w.um}</p>
              <Persisch text={w.fa} className="text-left text-[16px]" />
              {w.tipp && <p className="text-[15px] break-words text-tinte-2">{w.tipp}</p>}
              <div className="-ml-2 mt-1 flex">
                <button type="button" onClick={() => bearbeiten(w)} className="min-h-11 rounded-xl px-2 text-[15px] text-tinte-2 hover:text-tinte">
                  Ändern
                </button>
                <button type="button" onClick={() => loeschen(w)} className="min-h-11 rounded-xl px-2 text-[15px] text-anar">
                  Löschen
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Seite>
  )
}
