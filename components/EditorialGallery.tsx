'use client'

import Image from 'next/image'
import { useState, useEffect, useCallback, useRef } from 'react'

export interface Photo {
  id: string
  title: string
  src: string
  year?: string | number | null
  orientation?: 'portrait' | 'landscape' | 'square'
  width?: number | null
  height?: number | null
  category?: { name: string; slug: string } | null
}

interface EditorialGalleryProps {
  photos: Photo[]
}

function getAspectRatio(photo: Photo, index: number): number {
  if (photo.width != null && photo.height != null && photo.height > 0) {
    return photo.width / photo.height
  }
  if (index % 6 === 0) return 4 / 3
  if (index % 4 === 0) return 1
  return 3 / 4
}

function RevealOnScroll({
  children,
  index,
}: {
  children: React.ReactNode
  index: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`
        transition-all duration-700 ease-out
        ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}
      `}
      style={{ transitionDelay: `${Math.min(index * 60, 400)}ms` }}
    >
      {children}
    </div>
  )
}


export default function EditorialGallery({ photos }: EditorialGalleryProps) {
  const [failed, setFailed] = useState<Record<string, true>>({})
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const close = useCallback(() => setActiveIndex(null), [])
  const next = useCallback(() => {
    setActiveIndex((i) => (i === null ? null : (i + 1) % photos.length))
  }, [photos.length])
  const prev = useCallback(() => {
    setActiveIndex((i) =>
      i === null ? null : (i - 1 + photos.length) % photos.length
    )
  }, [photos.length])

  // Navigation clavier + lock scroll body
  useEffect(() => {
    if (activeIndex === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }
    document.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [activeIndex, close, next, prev])

  if (!photos.length) {
    return (
      <p className="py-16 text-center italic text-neutral-400">
        Aucune photo disponible.
      </p>
    )
  }

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null



  return (
    <div className="w-full mt-2">
      <div
        className="
          columns-1
          sm:columns-2
          lg:columns-3
          xl:columns-4
          gap-2
          md:gap-3
        "
      >
        {photos.map((photo, index) => {
          const aspectRatio = getAspectRatio(photo, index)

          return (
            <RevealOnScroll key={photo.id} index={index}>
              <figure
                onClick={() => setActiveIndex(index)}
                className="
          group relative mb-2 md:mb-3
          break-inside-avoid
          overflow-hidden bg-neutral-100 cursor-pointer
        "
                style={{ aspectRatio: `${aspectRatio}` }}
              >
                {failed[photo.id] ? (
                  <div className="absolute inset-0 flex items-center justify-center text-xs uppercase tracking-widest text-neutral-400">
                    Image indisponible
                  </div>
                ) : (
                  <Image
                    src={photo.src}
                    alt={photo.title}
                    fill
                    priority={index < 4}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    onError={() =>
                      setFailed((s) => ({ ...s, [photo.id]: true }))
                    }
                  />
                )}
              </figure>
            </RevealOnScroll>
          )
        })}
      </div>

      {activePhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm"
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
        >
          {/* Bouton fermer */}
          <button
            onClick={(e) => {
              e.stopPropagation()
              close()
            }}
            className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full text-white/80 hover:bg-white/10 hover:text-white transition"
            aria-label="Fermer"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
            </svg>
          </button>

          {/* Compteur */}
          <div className="absolute top-4 left-4 text-xs uppercase tracking-widest text-white/60">
            {activeIndex! + 1} / {photos.length}
          </div>

          {/* Prev */}
          {photos.length > 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                prev()
              }}
              className="absolute left-2 sm:left-6 z-10 flex h-12 w-12 items-center justify-center rounded-full text-white/80 hover:bg-white/10 hover:text-white transition"
              aria-label="Précédent"
            >
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M15 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          )}

          {/* Next */}
          {photos.length > 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                next()
              }}
              className="absolute right-2 sm:right-6 z-10 flex h-12 w-12 items-center justify-center rounded-full text-white/80 hover:bg-white/10 hover:text-white transition"
              aria-label="Suivant"
            >
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          )}

          {/* Image */}
          <div
            className="relative max-h-[90vh] max-w-[90vw]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              key={activePhoto.id}
              src={activePhoto.src}
              alt={activePhoto.title}
              className="max-h-[90vh] max-w-[90vw] object-contain select-none"
              draggable={false}
            />
          </div>

          {/* Caption */}
          <div className="absolute bottom-4 left-0 right-0 text-center px-4">
            <p className="text-sm text-white/90">{activePhoto.title}</p>
            {activePhoto.year && (
              <p className="mt-1 text-xs uppercase tracking-widest text-white/50">
                {activePhoto.year}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}