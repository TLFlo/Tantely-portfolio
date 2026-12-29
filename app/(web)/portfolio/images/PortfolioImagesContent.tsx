'use client'

import Image from "next/image"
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

const CATEGORY_INTROS: Record<string, string> = {
  evenementiel: "Des instants capturés sur le vif, entre émotion et spontanéité.",
  portrait: "Des visages, des regards, des histoires qui se racontent en silence.",
  paysage: "La lumière, l'espace, et le silence des lieux qui nous entourent.",
  // ajoute les autres catégories ici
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
          .eq('media_type', 'photo')
          .order('display_order', { ascending: true })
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
          .eq('media_type', 'photo')
          .order('display_order', { ascending: true })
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


  // Scroll vers le hash (#events) une fois les données chargées
useEffect(() => {
  if (loading) return

  const saved = sessionStorage.getItem("portfolioScrollY")
  if (!saved) return

  // Attend que le DOM soit stable (EventsSection rendu)
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      window.scrollTo({ top: Number(saved), behavior: "instant" })
      sessionStorage.removeItem("portfolioScrollY")
    })
  })
}, [loading, categorySlug])



  return (
    <>
      <div className="relative h-48 w-full overflow-hidden sm:h-56 md:h-64">
        <Image
          src="/images/salle.jpg"
          alt="Bannière"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        {/* Overlay sombre pour la lisibilité */}
        <div className="absolute inset-0 bg-black/40" />

        {/* Texte centré, plus grand */}
        <div className="absolute inset-0 flex items-center justify-center px-6">
          <p className="max-w-4xl text-center text-3xl italic text-white font-serif sm:text-4xl md:text-5xl">
            {categorySlug
              ? CATEGORY_INTROS[categorySlug] ?? "Découvrez une sélection de photographies."
              : "Explorez l'ensemble du portfolio."}
          </p>
        </div>
      </div>
      <div className="mx-auto w-full max-w-7xl mt-5 ">

        <CategoryNav activeSlug={categorySlug} />
        {loading && (
          <div className="columns-1 gap-2 sm:columns-2 md:gap-3 lg:columns-3 xl:columns-4 ">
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
        {(categorySlug === null || categorySlug === 'evenementiel') && (
          <EventsSection />
        )}

      </div>

    </>
  )
}