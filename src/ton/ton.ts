// Abspielen der Tondateien. Es läuft immer nur ein Ton gleichzeitig.

import { useSyncExternalStore } from 'react'

let audio: HTMLAudioElement | null = null
let laeuft: string | null = null
const hoerer = new Set<() => void>()

function setze(id: string | null) {
  laeuft = id
  hoerer.forEach((h) => h())
}

export function tonUrl(id: string): string {
  return `${import.meta.env.BASE_URL}audio/${id}.m4a`
}

export function stoppe() {
  if (audio) {
    audio.onended = audio.onerror = null
    audio.pause()
  }
  audio = null
  setze(null)
}

/**
 * Spielt eine Adresse ab. `schluessel` ist das, was als „läuft gerade“ angezeigt wird.
 * Das Versprechen erfüllt sich, wenn der Ton zu Ende ist (oder abgebrochen wurde).
 */
export function spieleUrl(url: string, schluessel: string, tempo = 1): Promise<void> {
  stoppe()
  const a = new Audio(url)
  a.playbackRate = tempo
  audio = a
  setze(schluessel)
  return new Promise((fertig) => {
    const ende = () => {
      if (audio === a) {
        audio = null
        setze(null)
      }
      fertig()
    }
    a.onended = ende
    a.onerror = ende
    a.play().catch(ende)
  })
}

export function spiele(id: string, tempo = 1): Promise<void> {
  return spieleUrl(tonUrl(id), id, tempo)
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
