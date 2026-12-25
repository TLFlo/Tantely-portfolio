import Image from 'next/image'

interface HeroBannerProps {
  src: string
  alt: string
  title?: string
  subtitle?: string
  priority?: boolean
  overlayOpacity?: number
}

export default function HeroBanner({
  src,
  alt,
  title,
  subtitle,
  priority = true,
  overlayOpacity = 0.4,
}: HeroBannerProps) {
  return (
    <div className="relative h-[66vh] w-full overflow-hidden">
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="100vw"
        className="object-cover"
      />

      {/* Overlay sombre pour la lisibilité du texte */}
      <div
        className="absolute inset-0"
        style={{ backgroundColor: `rgba(0, 0, 0, ${overlayOpacity})` }}
      />

      {/* Texte centré */}
      {(title || subtitle) && (
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          {title && (
            <h1 className="max-w-4xl text-4xl font-medium italic text-white sm:text-5xl md:text-6xl">
              {title}
            </h1>
          )}
          {subtitle && (
            <p className="mt-4  text-base text-white/80 sm:text-lg">
              {subtitle}
            </p>
          )}
        </div>
      )}
    </div>
  )
}