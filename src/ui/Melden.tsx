// Knopf „Melden“: sammelt Einträge, die falsch klingen oder falsch übersetzt sind (Liste unter „Mehr“).
import { useRef, useState } from 'react'
import { melden } from '../db/aktionen'
import type { Meldung } from '../db/db'
import { Knopf } from './bausteine'
import { IconFlagge } from './Icons'

const ARTEN: { wert: Meldung['art']; text: string }[] = [
  { wert: 'aussprache', text: 'Klingt falsch' },
  { wert: 'uebersetzung', text: 'Übersetzung stimmt nicht' },
  { wert: 'anderes', text: 'Anderes' },
]

export function Melden({ eintragId }: { eintragId: string }) {
  const dlg = useRef<HTMLDialogElement>(null)
  const [art, setArt] = useState<Meldung['art']>('aussprache')
  const [notiz, setNotiz] = useState('')
  const [gemeldet, setGemeldet] = useState(false)

  async function absenden() {
    await melden({ eintragId, art, notiz: notiz.trim() })
    setNotiz('')
    setGemeldet(true)
    dlg.current?.close()
  }

  return (
    <>
      <button
        type="button"
        onClick={() => dlg.current?.showModal()}
        className="inline-flex min-h-11 items-center gap-1.5 rounded-xl px-2 text-[15px] text-tinte-2 hover:text-tinte"
      >
        <IconFlagge />
        {gemeldet ? 'Gemeldet' : 'Melden'}
      </button>
      <dialog ref={dlg} className="m-auto w-[min(92vw,420px)] rounded-3xl bg-flaeche p-5 text-tinte">
        <h2 className="text-lg font-bold">Was stimmt nicht?</h2>
        <p className="mt-1 text-[15px] text-tinte-2">Die Meldung landet unter „Mehr“. Von dort kannst du alle Meldungen kopieren und Claude schicken.</p>
        <div className="mt-4 grid gap-2">
          {ARTEN.map((a) => (
            <label key={a.wert} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-2 hover:bg-flaeche-2">
              <input type="radio" name="art" checked={art === a.wert} onChange={() => setArt(a.wert)} className="size-5 accent-[var(--firuze)]" />
              {a.text}
            </label>
          ))}
        </div>
        <label className="mt-3 block text-[15px] font-bold">
          Notiz (freiwillig)
          <textarea value={notiz} onChange={(e) => setNotiz(e.target.value)} rows={2} className="mt-1 w-full rounded-xl border border-linie bg-grund p-2 font-normal" />
        </label>
        <div className="mt-4 flex justify-end gap-2">
          <Knopf art="leise" onClick={() => dlg.current?.close()}>
            Abbrechen
          </Knopf>
          <Knopf art="haupt" onClick={absenden}>
            Melden
          </Knopf>
        </div>
      </dialog>
    </>
  )
}
