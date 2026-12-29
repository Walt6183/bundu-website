"use client"

import { useRef, useState } from 'react'

function zeit(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`
}

export default function PodcastPlayer({ src, dauer, link }: { src: string; dauer: string; link: string }) {
  const ref = useRef<HTMLAudioElement>(null)
  const [aktiv, setAktiv] = useState(false)
  const [fehler, setFehler] = useState(false)
  const [position, setPosition] = useState(0)
  const [laenge, setLaenge] = useState(0)
  function umschalten() {
    const audio = ref.current!
    if (!audio.paused) return audio.pause()
    if (!audio.src || audio.error) audio.src = src
    setFehler(false)
    audio.play().catch(error => { if (error.name !== 'AbortError') setFehler(true) })
  }
  return <>
    <audio ref={ref} preload="none" onPlay={() => setAktiv(true)} onPause={() => setAktiv(false)}
      onError={() => { setFehler(true); setAktiv(false) }}
      onDurationChange={e => { if (Number.isFinite(e.currentTarget.duration)) setLaenge(e.currentTarget.duration) }}
      onTimeUpdate={e => setPosition(e.currentTarget.currentTime)} />
    <div className="my-4 flex items-center gap-3 text-sm font-semibold text-navy tabular-nums">
      <button type="button" onClick={umschalten} aria-label={aktiv ? 'Pause' : 'Folge abspielen'}
        className="grid size-12 shrink-0 cursor-pointer place-items-center rounded-full bg-[#006e83] text-white hover:bg-navy">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d={aktiv ? 'M5 4h5v16H5zM14 4h5v16h-5z' : 'M6 3v18l15-9z'} />
        </svg>
      </button>
      {zeit(position)}
      <input aria-label="Wiedergabeposition" aria-valuetext={zeit(position)} type="range" min="0" max={laenge}
        value={position} disabled={!laenge} onChange={e => { ref.current!.currentTime = e.target.valueAsNumber }}
        className="h-11 min-w-0 flex-1 cursor-pointer accent-[#006e83]" />
      {laenge ? zeit(laenge) : dauer}
    </div>
    {fehler && <p role="alert">Die Folge lässt sich hier gerade nicht starten. <a className="textlink" href={link}>Bei LetsCast hören</a></p>}
  </>
}
