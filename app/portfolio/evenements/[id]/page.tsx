// app/evenements/[id]/page.tsx
import { Suspense } from 'react'
import { notFound } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import AlbumGallery, {Photo} from '@/components/AlbumGallery'
import MusicPlayer from '@/components/MusicPlayer'

async function EventContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  const { data: event, error } = await supabase
    .from('events')
    .select(`
      id, title, description, music_url,
      media:media!media_event_id_fkey(id, title, media_url, width, height, year)
    `)
    .eq('id', id)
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

  return (
    <main className="mx-auto w-full max-w-7xl px-6 py-12">
      <header className="mb-8">
        <h1 className="text-2xl font-medium">{event.title}</h1>
        {event.description && (
          <p className="mt-2 text-sm text-neutral-600">{event.description}</p>
        )}
      </header>

      {event.music_url && <MusicPlayer src={event.music_url} />}

      {photos.length > 0 ? (
        <AlbumGallery photos={photos} />
      ) : (
        <p className="py-16 text-center italic text-neutral-400">
          Aucune photo dans cet événement.
        </p>
      )}
    </main>
  )
}

export default function EventPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<div className="px-6 py-12">Chargement...</div>}>
      <EventContent params={params} />
    </Suspense>
  )
}