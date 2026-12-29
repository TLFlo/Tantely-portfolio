import { Suspense } from "react"
import { notFound } from "next/navigation"
import { supabase } from "@/lib/supabase"
import AlbumGallery, { Photo } from "@/components/AlbumGallery"
import MusicPlayer from "@/components/MusicPlayer"
import HeroBanner from "@/components/HeroBanner"
import Breadcrumb from "@/components/Breadcrumb"
import RestoreScroll from "@/components/RestoreScroll"

async function EventContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  const { data: event, error } = await supabase
    .from("events")
    .select(`
      id, title, description, music_url,
      cover:media!events_cover_photo_id_fkey(media_url, title),
      media:media!media_event_id_fkey(id, title, media_url, width, height, year)
    `)
    .eq("id", id)
    .single()

  if (error || !event) notFound()

  const photos: Photo[] = (event.media ?? []).map((m: any) => ({
    id: m.id,
    title: m.title,
    src: m.media_url,
    width: m.width,
    height: m.height,
    year: m.year,
  }))

  const cover = event.cover
    ? { src: event.cover.media_url, title: event.cover.title }
    : null

  return (
    <>
      {cover && (
        <HeroBanner
          src={cover.src}
          alt={cover.title}
          title={event.title}
          subtitle={event.description ?? undefined}
        />
      )}
      <main className="mx-auto w-full max-w-7xl px-6 py-5">
       

        <Breadcrumb
          items={[
            { label: "Accueil", href: "/" },
            { label: "Portfolio", href: "/portfolio/images" },
            { label: "Événements", href: "/portfolio/images?category=evenementiel#events" },
            { label: event.title },
          ]}
        />

        {event.music_url && <MusicPlayer src={event.music_url} />}

        {photos.length > 0 ? (
          <AlbumGallery photos={photos} />
        ) : (
          <p className="py-16 text-center italic text-neutral-400">
            Aucune photo dans cet événement.
          </p>
        )}
      </main>
    </>
  )
}

export default function EventPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<div className="px-6 py-12">Chargement...</div>}>
      <EventContent params={params} />
    </Suspense>
  )
}