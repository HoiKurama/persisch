import { useLiveQuery } from 'dexie-react-hooks'
import { useRef, useState } from 'react'
import { UMSCHRIFT } from '../config/umschrift'
import { meldungenAlsText, speichereEinstellungen } from '../db/aktionen'
import { BackupFehler, exportiere, pruefeBackup, spieleEin } from '../db/backup'
import { db } from '../db/db'
import { useEinstellungen } from '../db/hooks'
import { Abschnitt, Flaeche, Knopf, Schalter, Seite, Wahl } from '../ui/bausteine'
import { ZIEL_OPTIONEN } from '../config/ziele'

export function MehrSeite() {
  const e = useEinstellungen()
  const meldungen = useLiveQuery(async () => (await db.meldungen.toArray()).sort((a, b) => (a.am < b.am ? -1 : 1)), [], [])
  const datei = useRef<HTMLInputElement>(null)
  const [hinweis, setHinweis] = useState('')
  if (!e) return null

  async function backupSpeichern() {
    const b = await exportiere(db)
    const url = URL.createObjectURL(new Blob([JSON.stringify(b, null, 1)], { type: 'application/json' }))
    const link = document.createElement('a')
    link.href = url
    link.download = `goftogu-backup-${b.exportiertAm.slice(0, 10)}.json`
    link.click()
    URL.revokeObjectURL(url)
  }

  async function backupEinlesen(f: File) {
    try {
      const b = pruefeBackup(JSON.parse(await f.text()))
      if (!confirm('Dein aktueller Lernstand wird durch das Backup ersetzt. Weiter?')) return
      await spieleEin(db, b)
      setHinweis('Backup eingelesen.')
    } catch (err) {
      setHinweis(err instanceof BackupFehler ? err.message : 'Die Datei ließ sich nicht lesen.')
    }
  }

  async function meldungenKopieren() {
    const text = 'Gemeldete Fehler in Goftogu:\n' + meldungenAlsText(meldungen)
    try {
      await navigator.clipboard.writeText(text)
      setHinweis('Meldungen kopiert. Du kannst sie jetzt z. B. Claude schicken.')
    } catch {
      setHinweis('Kopieren hat nicht geklappt.')
    }
  }

  return (
    <Seite titel="Mehr">
      {hinweis && (
        <p role="status" className="mb-4 rounded-2xl bg-firuze-zart p-3 font-bold">
          {hinweis}
        </p>
      )}

      <Abschnitt titel="Tagesziel">
        <Wahl name="Tagesziel" wert={e.tagesziel} optionen={ZIEL_OPTIONEN} aendern={(w) => speichereEinstellungen({ tagesziel: w })} />
      </Abschnitt>

      <Abschnitt titel="Anzeige und Ton">
        <Flaeche className="grid gap-2 py-3">
          <Schalter an={e.schrift} aendern={(an) => speichereEinstellungen({ schrift: an })} text="Persische Schrift zeigen" unter="Unter der Umschrift" />
          <Schalter
            an={e.tempo === 0.75}
            aendern={(an) => speichereEinstellungen({ tempo: an ? 0.75 : 1 })}
            text="Langsamer abspielen"
            unter="Alle Tondateien mit 75 % Tempo"
          />
          <div className="pt-2">
            <p className="mb-2 font-bold">Darstellung</p>
            <Wahl
              name="Darstellung"
              wert={e.theme}
              optionen={[
                { wert: 'system', text: 'Wie iPhone' },
                { wert: 'hell', text: 'Hell' },
                { wert: 'dunkel', text: 'Dunkel' },
              ]}
              aendern={(w) => speichereEinstellungen({ theme: w })}
            />
          </div>
        </Flaeche>
      </Abschnitt>

      <Abschnitt titel="So liest du die Umschrift">
        <details className="rounded-3xl bg-flaeche p-4">
          <summary className="min-h-8 cursor-pointer font-bold">Aussprache-Tabelle öffnen</summary>
          <table className="mt-3 w-full text-left text-[15px]">
            <tbody>
              {UMSCHRIFT.map((u) => (
                <tr key={u.zeichen} className="border-t border-linie align-top">
                  <th className="um w-12 py-2 pr-2 text-lg">{u.zeichen}</th>
                  <td className="py-2 pr-2">{u.wie}</td>
                  <td className="py-2 text-tinte-2">{u.beispiel}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </details>
      </Abschnitt>

      <Abschnitt titel="Gemeldete Fehler">
        {meldungen.length === 0 ? (
          <p className="text-tinte-2">Noch nichts gemeldet. Wenn dir etwas falsch vorkommt, tipp bei einem Ausdruck auf „Melden“.</p>
        ) : (
          <Flaeche>
            <ul className="mb-4 grid gap-2 text-[15px]">
              {meldungen.map((m) => (
                <li key={m.id} className="flex items-start justify-between gap-2">
                  <span className="whitespace-pre-wrap">{meldungenAlsText([m]).replace(/^- /, '')}</span>
                  <button type="button" className="min-h-9 shrink-0 rounded-lg px-2 text-tinte-2 hover:bg-flaeche-2" onClick={() => db.meldungen.delete(m.id)}>
                    Entfernen
                  </button>
                </li>
              ))}
            </ul>
            <Knopf art="haupt" className="w-full" onClick={meldungenKopieren}>
              Alle kopieren
            </Knopf>
          </Flaeche>
        )}
      </Abschnitt>

      <Abschnitt titel="Auf dem iPhone installieren">
        <ol className="grid list-decimal gap-1 pl-5">
          <li>Diese Seite in Safari öffnen.</li>
          <li>Unten auf das Teilen-Symbol tippen (Quadrat mit Pfeil nach oben).</li>
          <li>„Zum Home-Bildschirm“ wählen und „Hinzufügen“ tippen.</li>
        </ol>
        <p className="mt-2 text-[15px] text-tinte-2">
          Danach läuft Goftogu wie eine App, auch ohne Internet. Achtung: Die App auf dem Home-Bildschirm hat einen eigenen Speicher. Lernstand aus Safari nimmst du per Backup mit.
        </p>
      </Abschnitt>

      <Abschnitt titel="Backup">
        <p className="mb-3 text-tinte-2">Dein Lernstand und deine eigenen Wörter liegen nur auf diesem Gerät. Ein Backup ist eine Datei, mit der du alles sichern oder auf ein anderes Gerät bringen kannst.</p>
        <div className="grid grid-cols-2 gap-3">
          <Knopf onClick={backupSpeichern}>Backup speichern</Knopf>
          <Knopf onClick={() => datei.current?.click()}>Backup einlesen</Knopf>
        </div>
        <input
          ref={datei}
          type="file"
          accept="application/json,.json"
          className="hidden"
          onChange={(ev) => {
            const f = ev.target.files?.[0]
            if (f) backupEinlesen(f)
            ev.target.value = ''
          }}
        />
      </Abschnitt>

      <Abschnitt titel="Über Goftogu">
        <p className="text-[15px] text-tinte-2">
          Die Lerninhalte hat eine KI (Claude) geschrieben. Fehler sind möglich, deshalb gibt es den Knopf „Melden“. Die Stimmen sind Computerstimmen (Microsoft Farid und
          Dilara). Version {__APP_VERSION__}.
        </p>
      </Abschnitt>
    </Seite>
  )
}
