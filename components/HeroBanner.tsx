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
 <div className="relative h-[50vh] w-full overflow-hidden sm:h-[60vh] md:h-[66vh] lg:h-[75vh]">
  <Image
    src={src}
    alt={alt}
    fill
    priority={priority}
    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 100vw"
    className="object-cover"
  />

  {/* Overlay sombre pour la lisibilité du texte */}
  <div
    className="absolute inset-0"
    style={{ backgroundColor: `rgba(0, 0, 0, ${overlayOpacity})` }}
  />

  {/* Texte centré */}
  {(title || subtitle) && (
    <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center sm:px-6 md:px-8">
      {title && (
        <h1 className="max-w-xs text-2xl leading-tight font-serif italic text-white sm:max-w-xl sm:text-4xl md:max-w-4xl md:text-6xl lg:text-8xl">
          {title}
        </h1>
      )}
      {subtitle && (
        <p className="mt-3 max-w-xs text-sm font-serif font-medium text-white/90 sm:mt-4 sm:max-w-lg sm:text-base md:max-w-2xl md:text-lg lg:text-xl">
          {subtitle}
        </p>
      )}
    </div>
  )}
</div>
  )
}