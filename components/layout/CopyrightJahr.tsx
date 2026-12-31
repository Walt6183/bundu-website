'use client'

import { useEffect, useState } from 'react'

export default function CopyrightJahr({ start }: { start: string }) {
  const [jahr, setJahr] = useState(start)

  useEffect(() => {
    const format = new Intl.DateTimeFormat('de-CH', { timeZone: 'Europe/Zurich', year: 'numeric' })
    let timer: number
    function aktualisieren() {
      window.clearTimeout(timer)
      const jetzt = Date.now()
      const aktuell = format.format(jetzt)
      setJahr(aktuell)
      // In Zürich ist Neujahr um 23 Uhr UTC am 31. Dezember. Timer auf 24 Tage begrenzen.
      const wechsel = Date.UTC(Number(aktuell), 11, 31, 23)
      timer = window.setTimeout(aktualisieren, Math.min(wechsel - jetzt, 24 * 86400000))
    }
    aktualisieren()
    window.addEventListener('pageshow', aktualisieren)
    document.addEventListener('visibilitychange', aktualisieren)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('pageshow', aktualisieren)
      document.removeEventListener('visibilitychange', aktualisieren)
    }
  }, [])

  return <span data-copyright-year>{jahr}</span>
}
