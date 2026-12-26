import { useLiveQuery } from 'dexie-react-hooks'
import { useState } from 'react'
import { useNavigate } from 'react-router'
import { db } from '../db/db'
import { ALLE_AUSDRUECKE, LEKTIONEN } from '../inhalt'
import { suche } from '../logic/suche'
import { Persisch } from '../ui/AusdruckAnzeige'
import { Knopf, Seite } from '../ui/bausteine'
import { Abspielen } from '../ui/Stern'

export function NachschlagenSeite() {
  const [frage, setFrage] = useState('')
  const nav = useNavigate()
  const eigene = suche(frage, useLiveQuery(() => db.eigene.toArray(), [], []))
  const treffer = new Set(suche(frage, ALLE_AUSDRUECKE))
  return (
    <Seite titel="Nachschlagen" unter="Alle Ausdrücke aus den Lektionen und deine eigenen Wörter, zum schnellen Finden mitten im Gespräch.">
      <input
        type="search"
        value={frage}
        onChange={(e) => setFrage(e.target.value)}
        placeholder="Deutsch oder Persisch, z. B. danke"
        aria-label="Ausdruck suchen"
        autoCorrect="off"
        autoCapitalize="none"
        className="mb-6 min-h-13 w-full rounded-2xl border-2 border-linie bg-flaeche px-4 text-[17px] placeholder:text-tinte-2"
      />
      {treffer.size === 0 && eigene.length === 0 && (
        <>
          <p className="mb-4 text-tinte-2">Nichts gefunden. Versuch es mit einem anderen oder kürzeren Wort.</p>
          <Knopf onClick={() => nav('/eigene')}>Eigenes Wort eintragen</Knopf>
        </>
      )}
      {eigene.length > 0 && (
        <section className="mb-6">
          <h2 className="mb-2 font-bold text-tinte-2">Eigene Wörter</h2>
          <ul className="divide-y divide-linie rounded-3xl bg-flaeche px-4">
            {eigene.map((w) => (
              <li key={w.id} className="py-2.5 break-words">
                <p className="font-bold leading-snug">{w.de}</p>
                <p className="um leading-snug text-firuze">{w.um}</p>
                <Persisch text={w.fa} className="text-left text-[16px]" />
              </li>
            ))}
          </ul>
        </section>
      )}
      {LEKTIONEN.map((l) => {
        const liste = l.ausdruecke.filter((a) => treffer.has(a))
        if (!liste.length) return null
        return (
          <section key={l.id} className="mb-6">
            <h2 className="mb-2 font-bold text-tinte-2">
              {l.nr}. {l.titel}
            </h2>
            <ul className="divide-y divide-linie rounded-3xl bg-flaeche px-3">
              {liste.map((a) => (
                <li key={a.id} className="flex items-center gap-3 py-2.5">
                  <Abspielen id={a.id} leise />
                  <div className="min-w-0 flex-1">
                    <p className="font-bold leading-snug">{a.de}</p>
                    <p className="um leading-snug text-firuze">{a.um}</p>
                    <Persisch text={a.fa} className="text-left text-[16px]" />
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )
      })}
    </Seite>
  )
}
