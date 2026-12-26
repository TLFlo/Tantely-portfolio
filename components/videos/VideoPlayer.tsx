interface VideoPlayerProps {
  src: string
  poster?: string | null
  className?: string
  hoverScale?: boolean
}

export default function VideoPlayer({ src, poster, className = '', hoverScale = false }: VideoPlayerProps) {
  return (
    <video
      controls
      playsInline
      preload="none"
      poster={poster ?? undefined}
      className={`h-full w-full object-cover ${hoverScale ? 'transition-transform duration-700 group-hover:scale-[1.02]' : ''} ${className}`}
    >
      <source src={src} type="video/mp4" />
      Votre navigateur ne supporte pas la lecture vidéo.
    </video>
  )
}