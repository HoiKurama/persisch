// Eigene Stimme aufnehmen (Mikrofon). Safari nimmt als audio/mp4 auf, Chrome als audio/webm.

import { useCallback, useEffect, useRef, useState } from 'react'

export type AufnahmeStatus = 'bereit' | 'nimmt-auf' | 'fehler'

const MAX_SEKUNDEN = 12

function passenderTyp(): string | undefined {
  if (typeof MediaRecorder === 'undefined') return undefined
  return ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm'].find((t) => MediaRecorder.isTypeSupported(t))
}

export function aufnahmeMoeglich(): boolean {
  return typeof navigator !== 'undefined' && !!navigator.mediaDevices?.getUserMedia && typeof MediaRecorder !== 'undefined'
}

export function useAufnahme(fertig: (blob: Blob, typ: string) => void) {
  const [status, setStatus] = useState<AufnahmeStatus>('bereit')
  const [fehler, setFehler] = useState('')
  const recorder = useRef<MediaRecorder | null>(null)
  const timer = useRef<number | undefined>(undefined)
  const weg = useRef(false)
  const startet = useRef(false)
  const fertigRef = useRef(fertig)
  useEffect(() => {
    fertigRef.current = fertig
  })

  const stoppe = useCallback(() => {
    window.clearTimeout(timer.current)
    if (recorder.current?.state === 'recording') recorder.current.stop()
  }, [])

  const starte = useCallback(async () => {
    if (startet.current || recorder.current?.state === 'recording') return
    startet.current = true
    setFehler('')
    // Die Aufnahme gehört zu dem Ausdruck, bei dem sie gestartet wurde, auch wenn man inzwischen weitertippt
    const beiFertig = fertigRef.current
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      if (weg.current) {
        stream.getTracks().forEach((t) => t.stop())
        return
      }
      const typ = passenderTyp()
      const r = new MediaRecorder(stream, typ ? { mimeType: typ } : undefined)
      const teile: Blob[] = []
      r.ondataavailable = (e) => e.data.size && teile.push(e.data)
      r.onstop = () => {
        stream.getTracks().forEach((t) => t.stop())
        setStatus('bereit')
        const t = r.mimeType || typ || 'audio/mp4'
        if (teile.length) beiFertig(new Blob(teile, { type: t }), t)
      }
      recorder.current = r
      r.start()
      setStatus('nimmt-auf')
      timer.current = window.setTimeout(stoppe, MAX_SEKUNDEN * 1000)
    } catch (e) {
      setStatus('fehler')
      setFehler(
        e instanceof DOMException && e.name === 'NotAllowedError'
          ? 'Das Mikrofon ist nicht erlaubt. Auf dem iPhone: Einstellungen → Safari → Mikrofon → Erlauben.'
          : 'Das Mikrofon lässt sich gerade nicht nutzen.',
      )
    } finally {
      startet.current = false
    }
  }, [stoppe])

  useEffect(() => {
    weg.current = false
    return () => {
      weg.current = true
      stoppe()
    }
  }, [stoppe])

  return { status, fehler, starte, stoppe }
}
