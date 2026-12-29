'use client'

import { useRef, useState, useEffect } from 'react'

export default function MusicPlayer({ src }: { src: string }) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [started, setStarted] = useState(false)

  // Tente l'autoplay au montage + cleanup à la sortie
  useEffect(() => {
    const audio = audioRef.current
    if (!audio || !src) return

    audio.play()
      .then(() => {
        setPlaying(true)
        setStarted(true)
      })
      .catch(() => setPlaying(false))

    // Cleanup : arrête la musique quand le composant est démonté
    return () => {
      audio.pause()
      audio.currentTime = 0
    }
  }, [src])

  // Fallback : démarre au premier clic/touche si l'autoplay a été bloqué
  useEffect(() => {
    if (started || !src) return

    const start = () => {
      if (!audioRef.current) return
      audioRef.current.play()
        .then(() => {
          setPlaying(true)
          setStarted(true)
        })
        .catch(() => {})
    }

    document.addEventListener('click', start, { once: true })
    document.addEventListener('touchstart', start, { once: true })
    document.addEventListener('keydown', start, { once: true })

    return () => {
      document.removeEventListener('click', start)
      document.removeEventListener('touchstart', start)
      document.removeEventListener('keydown', start)
    }
  }, [started, src])

  const toggle = () => {
    if (!audioRef.current) return
    if (playing) audioRef.current.pause()
    else audioRef.current.play()
    setPlaying(!playing)
  }

  return (
    <div className="fixed bottom-4 right-4 z-40">
      <audio
        ref={audioRef}
        src={src}
        loop
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        onClick={toggle}
       className="flex h-9 w-9 items-center justify-center rounded-full bg-foreground/100 text-background shadow-lg transition hover:scale-105"
        aria-label={playing ? 'Pause' : 'Lecture'}
      >
        {playing ? (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <rect x="6" y="4" width="4" height="16" />
            <rect x="14" y="4" width="4" height="16" />
          </svg>
        ) : (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5v14l11-7z" />
          </svg>
        )}
      </button>
    </div>
  )
}