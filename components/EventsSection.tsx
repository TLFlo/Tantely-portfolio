'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'

interface EventRow {
  id: string
  title: string
  slug: string
  description: string | null
  music_url: string | null
  cover: { src: string; title: string } | null   // ← objet, plus tableau
  photos: { count: number }[]
  themes: string[]
}

export default function EventsSection() {
  const [events, setEvents] = useState<EventRow[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)
  console.log('EVENTS DATA rendered')
  useEffect(() => {
    let cancelled = false

    const run = async () => {
      setLoading(true)
      setError(null)

      const { data, error } = await supabase
        .from('events')
        .select(`
    id, title, slug, description, music_url,themes,
    cover:media!events_cover_photo_id_fkey(media_url, title),
    photos:media!media_event_id_fkey(count)
  `)
        .order('created_at', { ascending: false })
      console.log('EVENTS DATA:', data)
      console.log('EVENTS ERROR:', error)
      if (cancelled) return

      if (error) {
        setError(new Error(error.message))
      } else {
        // normalise cover en { src, title }[]
        const normalized = (data ?? []).map((e: any) => ({
          id: e.id,
          title: e.title,
          slug: e.slug,
          description: e.description,
          music_url: e.music_url,
          cover: e.cover
            ? { src: e.cover.media_url, title: e.cover.title }
            : null,
          photos: e.photos ?? [],
          themes: e.themes ?? [],
        }))
        setEvents(normalized as EventRow[])
      }
      setLoading(false)
    }

    run()
    return () => { cancelled = true }
  }, [])

  if (loading) {
    return (
      <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="aspect-[4/3] animate-pulse bg-neutral-100" />
        ))}
      </div>
    )
  }

  if (error) {
    return <p className="mt-16 text-sm text-red-500">Erreur : {error.message}</p>
  }

  if (!events.length) return null


  return (
    <section id="events" className="mt-16 border-t border-neutral-200 pt-12">
      <h2 className="mb-6 text-xs uppercase tracking-widest text-neutral-400">
        Collection
      </h2>
      <div className="grid grid-cols-1 gap-20">
        {events.map((event) => {
          const cover = event.cover
          return (


            <Link
              key={event.id}
              href={`/portfolio/evenements/${event.id}`}
              onClick={() => {
                sessionStorage.setItem("portfolioScrollY", String(window.scrollY))
              }}
              className="group flex flex-col gap-4 sm:h-72 sm:flex-row sm:items-stretch ">
              <div className="relative h-56 w-full overflow-hidden bg-neutral-100 sm:h-full sm:w-4/9 sm:shrink-0">
                {cover ? (
                  <Image
                    src={cover.src}
                    alt={cover.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-xs uppercase tracking-widest text-neutral-400">
                    Sans couverture
                  </div>
                )}
              </div>
              <div className="flex flex-1 flex-col overflow-hidden">
                <div className="pt-5 sm:px-0 pb-3 ">
                  <h2 className="text-4xl   font-medium font-serif">{event.title}</h2>
                </div>
                {event.description && (
                  <p className="mt-2 text-sm text-neutral-500 ">
                    {event.description}
                  </p>
                )}


                {event.themes && event.themes.length > 0 && (
                  <div className="mt-10 grid grid-cols-3 gap-2">
                    {event.themes.map((theme) => (
                      <span
                        key={theme}
                        className="rounded-full bg-[#1D1D1D] px-3 py-1 text-center text-xs text-white"
                      >
                        {theme}
                      </span>
                    ))}
                  </div>
                )}

              </div>



            </Link>

          )
        })}
      </div>
    </section>
  )
}