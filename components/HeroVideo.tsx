'use client'

import { useEffect, useRef, useState } from 'react'

interface HeroVideoProps {
  src: string
  poster?: string | null
}

export default function HeroVideo({ src, poster }: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
const [muted, setMuted] = useState(true)

const toggleMute = () => {
  const video = videoRef.current
  if (!video) return
  video.muted = !video.muted
  setMuted(video.muted)
}

  // Lance/arrête la vidéo selon sa visibilité à l'écran
  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().then(() => setPlaying(true)).catch(() => setPlaying(false))
        } else {
          video.pause()
          setPlaying(false)
        }
      },
      { threshold: 0.5 } // déclenche quand 50% de la vidéo est visible
    )

    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  const toggle = () => {
    const video = videoRef.current
    if (!video) return
    if (video.paused) {
      video.play().then(() => setPlaying(true)).catch(() => {})
    } else {
      video.pause()
      setPlaying(false)
    }
  }

  return (
    <div className="relative h-[60vh] w-full overflow-hidden bg-black sm:h-[70vh] md:h-[80vh] lg:h-[90vh]">
  <video
    ref={videoRef}
    src={src}
    poster={poster ?? undefined}
    muted={muted}
    loop
    playsInline
    preload="metadata"
    className="h-full w-full object-cover"
  />

  <button
    onClick={toggleMute}
    className="absolute bottom-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-white/20 active:scale-95 sm:bottom-6 sm:right-6 sm:h-12 sm:w-12 md:right-20"
    aria-label={muted ? 'Activer le son' : 'Couper le son'}
  >
    {muted ? (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="h-4 w-4 sm:h-[18px] sm:w-[18px]"
      >
        <path d="M11 5L6 9H2v6h4l5 4V5z" />
        <path d="M22 9l-6 6M16 9l6 6" />
      </svg>
    ) : (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="h-4 w-4 sm:h-[18px] sm:w-[18px]"
      >
        <path d="M11 5L6 9H2v6h4l5 4V5z" />
        <path d="M15.54 8.46a5 5 0 010 7.07M19.07 4.93a10 10 0 010 14.14" />
      </svg>
    )}
  </button>
</div>
  )
}