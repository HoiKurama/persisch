// Abspielen der Tondateien. Es läuft immer nur ein Ton gleichzeitig.
//
// Zwei Eigenheiten von Safari auf dem iPhone bestimmen den Aufbau:
// 1. Ein <audio>-Element darf nur nach einem Tippen starten. Einmal freigegeben, darf dasselbe Element immer wieder
//    spielen. Deshalb gibt es genau eins, und das erste Tippen gibt es mit einem stillen Ton frei.
// 2. Safari lädt Ton in Stücken (Range-Anfragen). Der Offline-Speicher der App antwortet aber mit der ganzen Datei,
//    und Safari spielt dann nichts ab. Deshalb wird die Datei erst komplett geholt und dann aus dem Speicher gespielt.

import { useSyncExternalStore } from 'react'

const STILLE =
  'data:audio/wav;base64,UklGRnQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YVAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA=='

let element: HTMLAudioElement | null = null
let laeuft: string | null = null
let abbrechen: (() => void) | null = null
const hoerer = new Set<() => void>()
const geholt = new Map<string, Promise<string>>()

function audio(): HTMLAudioElement {
  element ??= new Audio()
  return element
}

function setze(id: string | null) {
  laeuft = id
  hoerer.forEach((h) => h())
}

/** Beim ersten Tippen irgendwo in der App das Audio-Element freigeben (einmal beim Start aufrufen). */
export function tonFreigeben() {
  const frei = () => {
    if (laeuft) return
    const a = audio()
    a.src = STILLE
    a.play().then(
      () => window.removeEventListener('click', frei, true),
      () => {}, // Von einem echten Ton abgelöst oder nicht erlaubt: beim nächsten Tippen nochmal
    )
  }
  window.addEventListener('click', frei, true)
}

function tonUrl(id: string): string {
  return `${import.meta.env.BASE_URL}audio/${id}.m4a`
}

/** Holt die ganze Datei und merkt sie sich. Klappt das nicht, bleibt die normale Adresse. */
function hole(id: string): Promise<string> {
  let p = geholt.get(id)
  if (!p) {
    p = fetch(tonUrl(id))
      .then(async (r) => {
        if (!r.ok) throw new Error(`Ton ${id}: ${r.status}`)
        return URL.createObjectURL(new Blob([await r.arrayBuffer()], { type: 'audio/mp4' }))
      })
      .catch(() => {
        geholt.delete(id)
        return tonUrl(id)
      })
    geholt.set(id, p)
  }
  return p
}

export function stoppe() {
  abbrechen?.()
}

/**
 * Spielt eine Adresse ab. `schluessel` ist das, was als „läuft gerade“ angezeigt wird.
 * Ergebnis: true, wenn der Ton zu Ende gespielt wurde, false, wenn ihn etwas abgebrochen hat.
 */
export function spieleUrl(url: string | Promise<string>, schluessel: string, tempo = 1): Promise<boolean> {
  stoppe()
  const a = audio()
  return new Promise((fertig) => {
    let vorbei = false
    const ende = (ganz: boolean) => {
      if (vorbei) return
      vorbei = true
      abbrechen = null
      a.onended = a.onerror = null
      a.pause()
      setze(null)
      fertig(ganz)
    }
    abbrechen = () => ende(false)
    setze(schluessel)
    void Promise.resolve(url).then((u) => {
      if (vorbei) return
      a.src = u
      a.defaultPlaybackRate = a.playbackRate = tempo
      a.onended = a.onerror = () => ende(true)
      a.play().catch(() => ende(true))
    })
  })
}

export function spiele(id: string, tempo = 1): Promise<boolean> {
  return spieleUrl(hole(id), id, tempo)
}

/** Welcher Ton gerade läuft (oder null). */
export function useLaeuft(): string | null {
  return useSyncExternalStore(
    (h) => {
      hoerer.add(h)
      return () => hoerer.delete(h)
    },
    () => laeuft,
  )
}

export function pause(ms: number) {
  return new Promise((r) => setTimeout(r, ms))
}
