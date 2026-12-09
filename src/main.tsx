import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { db } from './db/db'

// Nur beim Entwickeln: Datenbank in der Browser-Konsole erreichbar (für Tests).
if (import.meta.env.DEV) (window as unknown as { goftoguDb: typeof db }).goftoguDb = db

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
