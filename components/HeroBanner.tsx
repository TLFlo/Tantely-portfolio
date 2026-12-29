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
  overlayOpacity = 0.5,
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
            <h1 className="max-w-4xl text-4xl font-serif italic text-white sm:text-5xl md:text-8xl">
              {title}
            </h1>
          )}
          {subtitle && (
            <p className="mt-4 font-serif text-bold text-white sm:text-xl md:text-xl">
              {subtitle}
            </p>
          )}
        </div>
      )}
    </div>
  )
}