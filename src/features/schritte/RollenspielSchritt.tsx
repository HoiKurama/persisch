import { useMemo, useState } from 'react'
import { LEKTIONEN } from '../../inhalt'
import { rolleFuerDich, rollenspielText } from '../../logic/rollenspiel'
import { Knopf } from '../../ui/bausteine'
import { IconKopieren } from '../../ui/Icons'
import { Abspielen } from '../../ui/Stern'
import { DialogMitsprechen } from './DialogMitsprechen'
import type { SchrittProps } from './SchrittSeite'

export function RollenspielSchritt({ l, fertig }: SchrittProps) {
  // Bekannt: diese und die fünf Lektionen davor (alle zusammen würden den Text viel zu lang machen)
  const bekannt = useMemo(() => LEKTIONEN.filter((x) => x.nr <= l.nr && x.nr > l.nr - 6).flatMap((x) => x.ausdruecke), [l.nr])
  const text = useMemo(() => rollenspielText(l, bekannt), [l, bekannt])
  const [kopiert, setKopiert] = useState(false)

  async function kopieren() {
    try {
      await navigator.clipboard.writeText(text)
      setKopiert(true)
    } catch {
      setKopiert(false)
      alert('Kopieren hat nicht geklappt. Markiere den Text unten und kopiere ihn von Hand.')
    }
  }

  return (
    <>
      <DialogMitsprechen l={l} />
      <p className="mt-6">
        Jetzt wird es echt: Du sprichst mit ChatGPT, und ChatGPT spielt <strong>{rolleFuerDich(l.rollenspiel.rolle)}</strong>.
      </p>

      <ol className="my-5 grid gap-3">
        {[
          ['Text kopieren', 'Tipp auf den Knopf unten.'],
          ['ChatGPT öffnen und Text senden', 'Neuen Chat starten, Text einfügen und abschicken.'],
          ['Sprachmodus starten', 'Tipp auf das Symbol mit den Schallwellen rechts neben dem Eingabefeld und antworte laut.'],
          ['„Stopp“ sagen', 'Dann bekommst du eine Rückmeldung auf Deutsch.'],
        ].map(([t, u], n) => (
          <li key={t} className="flex gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-firuze-zart font-bold text-firuze">{n + 1}</span>
            <span>
              <span className="block font-bold">{t}</span>
              <span className="block text-[15px] text-tinte-2">{u}</span>
            </span>
          </li>
        ))}
      </ol>

      <div className="grid gap-2">
        <Knopf art="haupt" onClick={kopieren}>
          <IconKopieren /> {kopiert ? 'Text kopiert' : 'Text kopieren'}
        </Knopf>
        <a
          href="https://chatgpt.com/"
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-12 items-center justify-center rounded-2xl bg-flaeche-2 px-5 font-bold hover:bg-linie"
        >
          ChatGPT öffnen
        </a>
      </div>

      <details className="mt-3 rounded-2xl bg-flaeche p-4">
        <summary className="min-h-8 cursor-pointer font-bold">Text ansehen</summary>
        <pre className="mt-3 whitespace-pre-wrap font-sans text-[15px] text-tinte-2 select-all">{text}</pre>
      </details>

      <h2 className="mb-2 mt-6 font-bold">Deine Ziele im Gespräch</h2>
      <ul className="grid gap-1.5">
        {l.rollenspiel.aufgaben.map((a) => (
          <li key={a} className="flex gap-2">
            <span className="text-firuze">✦</span> {a}
          </li>
        ))}
      </ul>

      <h2 className="mb-2 mt-6 font-bold">Spickzettel</h2>
      <ul className="mb-6 grid gap-1">
        {l.ausdruecke.map((a) => (
          <li key={a.id} className="flex items-center gap-2">
            <Abspielen id={a.id} leise />
            <span>
              <span className="um">{a.um}</span> <span className="text-tinte-2">– {a.de}</span>
            </span>
          </li>
        ))}
      </ul>

      <Knopf art="haupt" className="mt-auto w-full" onClick={fertig}>
        Rollenspiel erledigt
      </Knopf>
    </>
  )
}
