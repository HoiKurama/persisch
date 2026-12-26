import { useLiveQuery } from 'dexie-react-hooks'
import { useEffect } from 'react'
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router'
import { db, standardEinstellungen, type Einstellungen } from './db/db'
import { useHeute } from './db/hooks'
import { AntwortenSeite, AntwortenUebenSeite } from './features/AntwortenSeite'
import { EigeneSeite } from './features/EigeneSeite'
import { GeschichteSeite, GeschichtenSeite } from './features/GeschichtenSeite'
import { HeuteSeite } from './features/HeuteSeite'
import { LektionenSeite } from './features/LektionenSeite'
import { LektionSeite } from './features/LektionSeite'
import { MehrSeite } from './features/MehrSeite'
import { NachschlagenSeite } from './features/NachschlagenSeite'
import { SchriftEinheitSeite, SchriftUebenSeite } from './features/schrift/SchriftEinheitSeite'
import { SchriftSeite } from './features/schrift/SchriftSeite'
import { SchrittSeite } from './features/schritte/SchrittSeite'
import { VerbenSeite, VerbenUebenSeite } from './features/VerbenSeite'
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
  const tag = useHeute()
  const faellig = useLiveQuery(() => db.karten.where('faellig').belowOrEqual(tag).count(), [tag], 0)
  if (!e.eingerichtet) return <Willkommen />
  const imSchritt = /^\/(lektion\/[^/]+|schrift|hoeren|verben|antworten)\/./.test(ort.pathname)
  return (
    <>
      <Routes>
        <Route path="/heute" element={<HeuteSeite />} />
        <Route path="/lektionen" element={<LektionenSeite />} />
        <Route path="/lektion/:id" element={<LektionSeite />} />
        <Route path="/lektion/:id/:schritt" element={<SchrittSeite />} />
        <Route path="/schrift" element={<SchriftSeite />} />
        <Route path="/schrift/ueben" element={<SchriftUebenSeite />} />
        <Route path="/schrift/:id" element={<SchriftEinheitSeite />} />
        <Route path="/hoeren" element={<GeschichtenSeite />} />
        <Route path="/hoeren/:id" element={<GeschichteSeite />} />
        <Route path="/verben" element={<VerbenSeite />} />
        <Route path="/verben/ueben" element={<VerbenUebenSeite />} />
        <Route path="/nachschlagen" element={<NachschlagenSeite />} />
        <Route path="/antworten" element={<AntwortenSeite />} />
        <Route path="/antworten/ueben" element={<AntwortenUebenSeite />} />
        <Route path="/eigene" element={<EigeneSeite />} />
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

  // Bittet den Browser, den Lernstand nicht von sich aus zu löschen, wenn der Speicher knapp wird
  const eingerichtet = e?.eingerichtet
  useEffect(() => {
    if (eingerichtet) void navigator.storage?.persist?.().catch(() => false)
  }, [eingerichtet])

  if (!e) return null
  return (
    <HashRouter>
      <Rahmen e={e} />
    </HashRouter>
  )
}
