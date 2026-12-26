import { useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { verbFehler } from '../db/aktionen'
import { useEinstellungen } from '../db/hooks'
import { VERBEN, type Zeit } from '../inhalt/verben'
import { verbFragen } from '../logic/verben'
import { spiele } from '../ton/ton'
import { Flaeche, Knopf, Seite } from '../ui/bausteine'
import { AuswahlQuiz } from './AuswahlQuiz'
import { Geschafft, UebungsRahmen } from './UebungsRahmen'

const ZEITEN: { zeit: Zeit; titel: string }[] = [
  { zeit: 'jetzt', titel: 'Gegenwart' },
  { zeit: 'frueher', titel: 'Vergangenheit' },
]

export function VerbenSeite() {
  const nav = useNavigate()
  const tempo = useEinstellungen()?.tempo ?? 1
  return (
    <Seite titel="Verb-Trainer" unter="Zwölf Verben, mit denen du fast alles sagen kannst. Die Vergangenheit kommt in Lektion 13 dran.">
      <Flaeche className="mb-6">
        <p className="text-lg font-bold">Zwölf gemischte Fragen</p>
        <p className="mt-1 text-tinte-2">Achte auf die Endung: Sie verrät, wer etwas tut. Was falsch war, kommt in den Karteikasten.</p>
        <Knopf art="haupt" className="mt-4 w-full" onClick={() => nav('/verben/ueben')}>
          Alles üben
        </Knopf>
        <Knopf className="mt-2 w-full" onClick={() => nav('/verben/ueben?nur=jetzt')}>
          Nur Gegenwart üben
        </Knopf>
      </Flaeche>
      <div className="grid gap-2">
        {VERBEN.map((v) => (
          <details key={v.id} className="rounded-2xl bg-flaeche px-4">
            <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-3 font-bold">
              {v.de}
              <span className="um text-firuze">{v.formen[0].um}</span>
            </summary>
            <p className="pb-2 text-[15px] text-tinte-2">Tipp auf eine Form, um sie zu hören.</p>
            {ZEITEN.map((z) => (
              <div key={z.zeit} className="pb-3">
                <h2 className="mb-1 text-[15px] font-bold text-tinte-2">{z.titel}</h2>
                {v.formen
                  .filter((f) => f.zeit === z.zeit)
                  .map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => spiele(f.id, tempo)}
                      className="grid min-h-11 w-full grid-cols-2 items-center gap-3 border-t border-linie text-left hover:bg-flaeche-2"
                    >
                      <span className="um">{f.um}</span>
                      <span className="text-[15px] text-tinte-2">{f.de}</span>
                    </button>
                  ))}
              </div>
            ))}
          </details>
        ))}
      </div>
    </Seite>
  )
}

export function VerbenUebenSeite() {
  const nav = useNavigate()
  const nur = useSearchParams()[0].get('nur') === 'jetzt' ? 'jetzt' : undefined
  const [runde, setRunde] = useState(0)
  const [fehler, setFehler] = useState<number | null>(null)
  const fragen = useMemo(() => verbFragen(VERBEN, 12, Math.random, nur), [runde, nur])
  return (
    <UebungsRahmen zurueck="/verben" ueber="Verb-Trainer" titel={nur ? 'Gegenwart üben' : 'Alles üben'}>
      {fehler === null ? (
        <AuswahlQuiz
          key={runde}
          fragen={fragen}
          fertig={setFehler}
          // Fragen ohne Text sind Hörfragen
          falsch={(f) => f.tonId && void verbFehler(f.tonId, f.frage ? 'sprechen' : 'hoeren')}
        />
      ) : (
        <Geschafft fehler={fehler} text="Runde geschafft">
          {fehler > 0 && <p className="rounded-2xl bg-firuze-zart p-3 text-[15px]">Was falsch war, liegt jetzt im Karteikasten und ist ab morgen dran.</p>}
          <Knopf
            art="haupt"
            onClick={() => {
              setFehler(null)
              setRunde(runde + 1)
            }}
          >
            Noch eine Runde
          </Knopf>
          <Knopf onClick={() => nav('/verben', { replace: true })}>Zur Übersicht</Knopf>
        </Geschafft>
      )}
    </UebungsRahmen>
  )
}
