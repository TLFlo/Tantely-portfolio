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
  ctaHref = '/work',
  ctaLabel = 'View work',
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
    <section className="relative mx-auto h-[80vh] w-full items-center justify-between overflow-hidden">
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

      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-black/10" />

      <div className="relative mx-auto flex h-full w-full max-w-6xl flex-col justify-end px-6 pb-16 text-white md:pb-24">
        <p className="text-[11px] uppercase tracking-[0.28em] text-white/70">
          {eyebrow}
        </p>
        <h1 className="mt-6 max-w-3xl font-serif text-5xl leading-[1.1] tracking-tight md:text-7xl">
          {title ?? (
            <>
              Quiet frames,
              <br />
              <span className="italic">held with care.</span>
            </>
          )}
        </h1>
        <p className="mt-8 max-w-md text-sm leading-7 text-white/80">
          {subtitle ?? 'A photography practice centered on light, people, and place.'}
        </p>
        <Link
          href={ctaHref}
          className="mt-10 inline-flex w-fit text-[11px] uppercase tracking-[0.22em] text-white underline decoration-white/60 decoration-1 underline-offset-8 transition-colors hover:decoration-white"
        >
          {ctaLabel}
        </Link>
      </div>
    </section>
  )
}