import { useLiveQuery } from 'dexie-react-hooks'
import { useEffect } from 'react'
import { db, type Einstellungen } from './db'
import { heute, lernzeitDazu } from './aktionen'

export function useEinstellungen(): Einstellungen | undefined {
  return useLiveQuery(() => db.einstellungen.get('app'))
}

/**
 * Zählt Lernzeit, solange die Seite sichtbar ist und in den letzten 45 Sekunden etwas getippt wurde.
 * Alle 5 Sekunden wird gespeichert.
 */
export function useLernzeit() {
  useEffect(() => {
    let zuletzt = Date.now()
    const aktiv = () => (zuletzt = Date.now())
    const id = window.setInterval(() => {
      if (document.visibilityState === 'visible' && Date.now() - zuletzt < 45_000) lernzeitDazu(5, heute())
    }, 5000)
    window.addEventListener('pointerdown', aktiv)
    window.addEventListener('keydown', aktiv)
    return () => {
      window.clearInterval(id)
      window.removeEventListener('pointerdown', aktiv)
      window.removeEventListener('keydown', aktiv)
    }
  }, [])
}
