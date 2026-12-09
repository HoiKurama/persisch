// Der Abspielknopf: ein achtzackiger Fliesenstern (shamse). Beim Abspielen dreht er sich um 45°.
import { useEinstellungen } from '../db/hooks'
import { spiele, stoppe, useLaeuft } from '../ton/ton'

const STERN = 'M50 2 L61.5 22.3 L83.9 16.1 L77.7 38.5 L98 50 L77.7 61.5 L83.9 83.9 L61.5 77.7 L50 98 L38.5 77.7 L16.1 83.9 L22.3 61.5 L2 50 L22.3 38.5 L16.1 16.1 L38.5 22.3 Z'

export function SternForm({ groesse, laeuft, leise }: { groesse: number; laeuft: boolean; leise?: boolean }) {
  return (
    <svg width={groesse} height={groesse} viewBox="0 0 100 100" aria-hidden="true" className={laeuft ? 'stern-laeuft' : ''}>
      <g className="stern-form">
        <path d={STERN} fill={leise ? 'var(--firuze-zart)' : 'var(--firuze)'} />
      </g>
      {laeuft ? (
        <g fill={leise ? 'var(--firuze)' : 'var(--bg)'}>
          <rect x="38" y="36" width="8" height="28" rx="2" />
          <rect x="54" y="36" width="8" height="28" rx="2" />
        </g>
      ) : (
        <path d="M41 33 L68 50 L41 67 Z" fill={leise ? 'var(--firuze)' : 'var(--bg)'} strokeLinejoin="round" />
      )}
    </svg>
  )
}

/** Spielt die Tondatei zu `id` ab. `gross` für die Hauptkarte, sonst klein für Listen. */
export function Abspielen({ id, gross, leise, label = 'Anhören' }: { id: string; gross?: boolean; leise?: boolean; label?: string }) {
  const laeuft = useLaeuft() === id
  const e = useEinstellungen()
  return (
    <button
      type="button"
      aria-label={laeuft ? 'Anhalten' : label}
      onClick={() => (laeuft ? stoppe() : spiele(id, e?.tempo ?? 1))}
      className="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full"
      style={{ width: gross ? 96 : 48, height: gross ? 96 : 48 }}
    >
      <SternForm groesse={gross ? 96 : 44} laeuft={laeuft} leise={leise} />
    </button>
  )
}
