'use client'

import Image from "next/image"
import Link from "next/link"
import { useFavoriteMedia } from "@/hooks/useFavoriteMedia"
import EditorialGallery from "@/components/EditorialGallery"
import { useCategories } from "@/hooks/useCategories"
import CategoryNav from '@/components/CategoryNav'

export default function Home() {
  const { media, loading, error } = useFavoriteMedia()
  const { categories, loading: categoriesLoading, error: categoriesError } = useCategories()
  return (
    <div>
      {/* ───────────── HERO ───────────── */}
      <section className="relative mx-auto h-[85vh] w-full max-w-6xl items-center justify-between overflow-hidden">
        <Image
          src="/images/portraits.jpg"
          alt="Photographie en paysage"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-black/10" />

        <div className="relative mx-auto flex h-full w-full max-w-6xl flex-col justify-end px-6 pb-16 text-white md:pb-24">
          <p className="text-[11px] uppercase tracking-[0.28em] text-white/70">
            Photographer
          </p>
          <h1 className="mt-6 max-w-3xl font-serif text-5xl leading-[1.1] tracking-tight md:text-7xl">
            Quiet frames,
            <br />
            <span className="italic">held with care.</span>
          </h1>
          <p className="mt-8 max-w-md text-sm leading-7 text-white/80">
            A photography practice centered on light, people, and place.
          </p>
          <Link
            href="/work"
            className="mt-10 inline-flex w-fit text-[11px] uppercase tracking-[0.22em] text-white underline decoration-white/60 decoration-1 underline-offset-8 transition-colors hover:decoration-white"
          >
            View work
          </Link>
        </div>
      </section>

      {/* ───────────── GALERIE ÉDITORIALE ───────────── */}
      <section className="mx-auto w-full max-w-6xl px-6 py-24 md:py-36">
        <div className="mb-16 flex flex-col gap-8 md:mb-24 md:flex-row md:items-baseline md:justify-between">
          <h2 className="text-[11px] uppercase tracking-[0.28em] text-foreground/50">
            Mes œuvres favorites
          </h2>
          <CategoryNav />
        </div>

        {/* États */}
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
    </div>
  )
}