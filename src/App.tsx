import { useLiveQuery } from 'dexie-react-hooks'
import { useEffect } from 'react'
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router'
import { heute } from './db/aktionen'
import { db, standardEinstellungen, type Einstellungen } from './db/db'
import { HeuteSeite } from './features/HeuteSeite'
import { LektionenSeite } from './features/LektionenSeite'
import { LektionSeite } from './features/LektionSeite'
import { MehrSeite } from './features/MehrSeite'
import { SchrittSeite } from './features/schritte/SchrittSeite'
import { WiederholenSeite } from './features/WiederholenSeite'
import { Willkommen } from './features/Willkommen'
import { BottomNav } from './ui/BottomNav'

/** Setzt Hell/Dunkel auf <html>. */
function useDarstellung(theme: Einstellungen['theme'] | undefined) {
  useEffect(() => {
    const html = document.documentElement
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const anwenden = () => {
      const dunkel = theme === 'dunkel' || (theme !== 'hell' && mq.matches)
      html.dataset.theme = dunkel ? 'dunkel' : 'hell'
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dunkel ? '#0e1324' : '#f5f7fa')
    }
    anwenden()
    mq.addEventListener('change', anwenden)
    return () => mq.removeEventListener('change', anwenden)
  }, [theme])
}

function Rahmen({ e }: { e: Einstellungen }) {
  const ort = useLocation()
  const faellig = useLiveQuery(() => db.karten.where('faellig').belowOrEqual(heute()).count(), [], 0)
  if (!e.eingerichtet) return <Willkommen />
  const imSchritt = /^\/lektion\/[^/]+\/./.test(ort.pathname)
  return (
    <>
      <Routes>
        <Route path="/heute" element={<HeuteSeite />} />
        <Route path="/lektionen" element={<LektionenSeite />} />
        <Route path="/lektion/:id" element={<LektionSeite />} />
        <Route path="/lektion/:id/:schritt" element={<SchrittSeite />} />
        <Route path="/wiederholen" element={<WiederholenSeite />} />
        <Route path="/mehr" element={<MehrSeite />} />
        <Route path="*" element={<Navigate to="/heute" replace />} />
      </Routes>
      {!imSchritt && <BottomNav faellig={faellig} />}
    </>
  )
}

export default function App() {
  // null = geladen, aber noch keine Einstellungen (erster Start)
  const e = useLiveQuery(async () => (await db.einstellungen.get('app')) ?? null)
  useDarstellung(e?.theme)

  useEffect(() => {
    if (e === null) db.einstellungen.put(standardEinstellungen())
  }, [e])

  if (!e) return null
  return (
    <HashRouter>
      <Rahmen e={e} />
    </HashRouter>
  )
}
