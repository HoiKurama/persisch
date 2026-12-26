import { useLiveQuery } from 'dexie-react-hooks'
import { Link, useNavigate } from 'react-router'
import { db } from '../../db/db'
import { useEinstellungen } from '../../db/hooks'
import { ALLE_BUCHSTABEN, SCHRIFT, schriftTonId } from '../../inhalt/schrift'
import { spiele } from '../../ton/ton'
import { Abschnitt, Flaeche, Knopf, Seite } from '../../ui/bausteine'
import { IconHaken } from '../../ui/Icons'

/** Übliche Reihenfolge im persischen Alphabet */
const REIHENFOLGE = [...'ابپتثجچحخدذرزژسشصضطظعغفقکگلمنوهی']
const ALPHABET = REIHENFOLGE.map((z) => ALLE_BUCHSTABEN.find((b) => b.zeichen === z)!)

export function SchriftSeite() {
  const nav = useNavigate()
  const e = useEinstellungen()
  const staende = useLiveQuery(() => db.schrift.toArray())
  if (!staende) return null
  const fertig = new Set(staende.map((s) => s.id))
  const naechste = SCHRIFT.find((x) => !fertig.has(x.id))

  return (
    <Seite titel="Schrift lesen" unter="32 Buchstaben in acht kurzen Einheiten. Du kannst jederzeit anfangen, auch neben den Lektionen.">
      {fertig.size > 0 && (
        <Flaeche className="mb-6">
          <p className="text-lg font-bold">{naechste ? 'Gelerntes auffrischen' : 'Du kennst alle 32 Buchstaben'}</p>
          <p className="mt-1 text-tinte-2">Zwölf gemischte Fragen aus allem, was du schon hattest.</p>
          <Knopf art={naechste ? 'neben' : 'haupt'} className="mt-4 w-full" onClick={() => nav('/schrift/ueben')}>
            Gemischt üben
          </Knopf>
        </Flaeche>
      )}

      <ol className="mb-8 grid gap-3">
        {SCHRIFT.map((x) => (
          <li key={x.id}>
            <Link
              to={`/schrift/${x.id}`}
              className={`flex items-center gap-4 rounded-3xl bg-flaeche p-4 hover:bg-flaeche-2 ${x === naechste ? 'ring-2 ring-firuze' : ''}`}
            >
              <span
                className={`flex size-12 shrink-0 items-center justify-center rounded-2xl text-lg font-bold ${fertig.has(x.id) ? 'bg-firuze text-grund' : 'bg-flaeche-2'}`}
              >
                {fertig.has(x.id) ? <IconHaken /> : x.nr}
              </span>
              <span className="min-w-0 flex-1 font-bold">{x.titel}</span>
              <span lang="fa" className="fa shrink-0 text-[22px] text-tinte-2">
                {x.buchstaben.map((b) => b.zeichen).join(' ')}
              </span>
            </Link>
          </li>
        ))}
      </ol>

      <Abschnitt titel="Das ganze Alphabet">
        <p className="mb-3 text-tinte-2">Tipp auf einen Buchstaben, um seinen Namen zu hören.</p>
        <div dir="rtl" className="grid grid-cols-4 gap-2">
          {ALPHABET.map((b) => (
            <button key={b.id} type="button" onClick={() => spiele(schriftTonId(b), e?.tempo ?? 1)} className="rounded-2xl bg-flaeche py-2 hover:bg-flaeche-2">
              <span lang="fa" className="fa block text-[30px] leading-[1.7]!">
                {b.zeichen}
              </span>
              <span dir="ltr" className="um block text-[15px]">
                {b.laut}
              </span>
            </button>
          ))}
        </div>
      </Abschnitt>
    </Seite>
  )
}
