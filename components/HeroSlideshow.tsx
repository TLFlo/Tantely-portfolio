'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'

interface HeroSlideshowProps {
  images: string[]
  interval?: number // ms entre chaque transition
  title?: string
  subtitle?: string
  eyebrow?: string
  ctaHref?: string
  ctaLabel?: string
}

export default function HeroSlideshow({
  images,
  interval = 6000,
  eyebrow = 'Photographer',
  title,
  subtitle,
  
}: HeroSlideshowProps) {
  const [active, setActive] = useState(0)

  // Filtre les éventuelles valeurs vides
  const slides = images.filter(Boolean)

  useEffect(() => {
    if (slides.length <= 1) return
    const id = setInterval(() => {
      setActive((i) => (i + 1) % slides.length)
    }, interval)
    return () => clearInterval(id)
  }, [slides.length, interval])

  if (slides.length === 0) return null

  return (
 <section className="relative mx-auto h-[55vh] min-h-[300px] w-full overflow-hidden  sm:h-[50vh] md:h-[75vh] lg:h-[80vh]">
  {/* Pile d'images : toutes rendues, seule l'active est opaque */}
  {slides.map((src, index) => (
    <Image
      key={src}
      src={src}
      alt="Photographie en paysage"
      fill
      priority={index === 0}
      sizes="100vw"
      className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[2000ms] ease-in-out ${
        index === active ? 'opacity-100' : 'opacity-0'
      }`}
    />
  ))}

  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/10 sm:from-black/60 sm:via-black/15" />

  <div className="relative mx-auto flex h-full w-full max-w-6xl flex-col justify-end px-5 pb-10 text-white sm:px-6 sm:pb-14 md:pb-20 lg:pb-24">
    <p className="text-[10px] uppercase tracking-[0.22em] text-white/70 sm:text-[11px] sm:tracking-[0.28em]">
      {eyebrow}
    </p>

    <h1 className="mt-4 max-w-xs font-serif text-3xl leading-[1.15] tracking-tight sm:mt-5 sm:max-w-md sm:text-4xl md:max-w-2xl md:text-5xl md:text-6xl lg:max-w-3xl lg:text-7xl">
      {title ?? (
        <>
          Quiet frames,
          <br />
          <span className="italic">held with care.</span>
        </>
      )}
    </h1>

    <p className="mt-5 max-w-xs text-xs leading-6 text-white/80 sm:mt-6 sm:max-w-sm sm:text-sm sm:leading-7 md:mt-8 md:max-w-md">
      {subtitle ?? 'A photography practice centered on light, people, and place.'}
    </p>
  </div>
</section>
  )
}