'use client'

import { useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import EditorialGallery, { Photo } from '@/components/EditorialGallery'
import CategoryNav from '@/components/CategoryNav'
import EventsSection from '@/components/EventsSection'


type RawMedia = {
  id: string
  title: string
  year: string | null
  media_url: string
  media_type: string | null
  width: number | null
  height: number | null
  category: { id: string; name: string; slug: string } | null
}

export default function PortfolioImagesContent() {
  const searchParams = useSearchParams()
  const categorySlug = searchParams.get('category') // null si absent

  const [photos, setPhotos] = useState<Photo[]>([])
  const [loading, setLoading] = useState(true)


  const [error, setError] = useState<Error | null>(null)
  useEffect(() => {
    let cancelled = false

    const run = async () => {
      setLoading(true)
      setError(null)

      let rows: RawMedia[] = []
      let queryError: string | null = null

      if (categorySlug) {
        const { data, error } = await supabase
          .from('media')
          .select(`
            id, title, year, media_url, media_type, width, height,
            category:categories!inner ( id, name, slug )
          `)
          .eq('categories.slug', categorySlug)
          .order('created_at', { ascending: false })
          .limit(100)

        if (error) queryError = error.message
        else rows = (data ?? []) as unknown as RawMedia[]
      } else {
        const { data, error } = await supabase
          .from('media')
          .select(`
            id, title, year, media_url, media_type, width, height,
            category:categories ( id, name, slug )
          `)
          .order('created_at', { ascending: false })
          .limit(100)

        if (error) queryError = error.message
        else rows = (data ?? []) as unknown as RawMedia[]
      }

      if (cancelled) return

      if (queryError) {
        setError(new Error(queryError))
      } else {
        setPhotos(
          rows.map((m) => ({
            id: m.id,
            title: m.title,
            year: m.year,
            src: m.media_url,
            width: m.width,
            height: m.height,
            category: m.category ?? undefined,
          }))
        )
      }
      setLoading(false)
    }

    run()
    return () => { cancelled = true }
  }, [categorySlug])

  return (

      <div className="mx-auto w-full max-w-7xl px-6 py-24">

   <CategoryNav activeSlug={categorySlug} />
        {loading && (
          <div className="columns-1 gap-2 sm:columns-2 md:gap-3 lg:columns-3 xl:columns-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="mb-2 aspect-[3/4] w-full animate-pulse bg-neutral-100 md:mb-3"
              />
            ))}
          </div>
        )}

        {error && (
          <p className="text-sm text-red-500">Erreur : {error.message}</p>
        )}

        {!loading && !error && photos.length === 0 && (
          <p className="italic text-neutral-400">Aucune photo dans cette catégorie.</p>
        )}

        {!loading && !error && photos.length > 0 && (

          <EditorialGallery photos={photos} />

        )}
        {/* Hors du max-w-7xl : prend toute la largeur */}
      {categorySlug === 'evenementiel' && (
       
          <EventsSection />
       
      )}
      </div>


      



  )
}