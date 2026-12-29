'use client'

import { useFavoriteMedia } from '@/hooks/useFavoriteMedia'
import { useCategories } from '@/hooks/useCategories'
import EditorialGallery from '@/components/EditorialGallery'
import CategoryNav from '@/components/CategoryNav'



export default function HomeClient() {
  const { media, loading, error } = useFavoriteMedia()
  console.log('HOME media:', media, 'loading:', loading, 'error:', error)
  const { categories } = useCategories()

  return (
  
      <section className="mx-auto w-full max-w-6xl px-6 py-5 md:py-12">
    <div className="mb-5 flex flex-col gap-3 sm:gap-4 md:mb-5 md:flex-row md:items-baseline md:justify-between md:gap-8">
  <h2 className="text-[10px] uppercase tracking-[0.22em] text-foreground/50 sm:text-[11px] sm:tracking-[0.28em]">
    Mes œuvres favorites
  </h2>
  <CategoryNav />
</div>

        {!loading && !error && media.length > 0 && (
          <EditorialGallery
            photos={media.map((item) => ({
              id: item.id,
              title: item.title,
              year: item.year,
              src: item.media_url,
              width: item.width,
              height: item.height,
              category: item.category,
            }))}
          />
        )}

        {error && (
          <p className="py-12 text-center text-sm text-red-500">
            Impossible de charger les œuvres : {error.message}
          </p>
        )}

        {!loading && !error && media.length === 0 && (
          <p className="py-12 text-center italic text-foreground/40">
            Aucune œuvre favorite pour l'instant.
          </p>
        )}
      </section>
    
  )
}