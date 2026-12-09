import { useState } from 'react'
import { speichereEinstellungen } from '../db/aktionen'
import type { Tagesziel } from '../logic/sitzung'
import { ZIEL_OPTIONEN } from '../config/ziele'
import { Knopf, Wahl } from '../ui/bausteine'
import { SternForm } from '../ui/Stern'

export function Willkommen() {
  const [ziel, setZiel] = useState<Tagesziel>(15)
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-[560px] flex-col px-4 pb-10 pt-[max(40px,env(safe-area-inset-top))]">
      <div className="flex items-center gap-4">
        <SternForm groesse={56} laeuft={false} />
        <div>
          <h1 className="text-[32px] font-bold leading-none tracking-[-0.02em]">Goftogu</h1>
          <p lang="fa" className="fa text-left text-[22px] text-tinte-2">گفتگو</p>
        </div>
      </div>
      <p className="mt-6 text-xl leading-snug">
        Goftogu heißt „Gespräch“. Hier lernst du Persisch so, wie deine Familie spricht: Alltagspersisch aus Teheran.
      </p>
      <ul className="mt-5 grid gap-2 text-tinte-2">
        <li>Du hörst echte Sätze und sprichst sie nach.</li>
        <li>Die Umschrift in lateinischen Buchstaben hilft beim Lesen. Die persische Schrift steht darunter.</li>
        <li>Ein Karteikasten fragt dich ab, kurz bevor du etwas vergisst.</li>
      </ul>

      <h2 className="mb-3 mt-8 text-lg font-bold">Wie viel Zeit willst du am Tag üben?</h2>
      <Wahl name="Tagesziel" wert={ziel} optionen={ZIEL_OPTIONEN} aendern={setZiel} />
      <p className="mt-2 text-[15px] text-tinte-2">Kannst du jederzeit unter „Mehr“ ändern.</p>

      <Knopf art="haupt" className="mt-auto w-full text-lg" onClick={() => speichereEinstellungen({ eingerichtet: true, tagesziel: ziel })}>
        Los geht’s
      </Knopf>
    </main>
  )
}
