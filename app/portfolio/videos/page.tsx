// app/portfolio/videos/page.tsx
import Image from "next/image"
import { Suspense } from 'react'
import { getVideos } from '@/lib/queries/videos'
import VideoCard from '@/components/videos/VideoCard'
import ContactSection from '@/components/ContactSection'

async function VideosContent() {
  const videos = await getVideos()
  const featured = videos.find((v) => v.is_featured) ?? videos[0]
  const projects = videos.filter((v) => v.id !== featured?.id)

  if (!videos.length) {
    return (
      <p className="py-24 text-center italic text-foreground/40">
        Aucune vidéo pour l&apos;instant.
      </p>
    )
  }

  return (
    <>
      
      <section>
        

        <div className="grid gap-x-7 gap-y-14 md:grid-cols-2 border-b border-foreground/15 pb-14 mb-14">
          {projects.map((video, i) => (
            <VideoCard key={video.id} video={video} index={i} />
          ))}
        </div>
      </section>
    </>
  )
}

export default function VideosPage() {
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
              "Explorez l'ensemble du portfolio."
            </p>
          </div>
        </div>
    <main className="mx-auto min-h-screen max-w-[1440px] px-5 pb-24 pt-12 sm:px-8 lg:px-12">
 
      <Suspense fallback={<div className="py-24 text-center text-foreground/40">Chargement…</div>}>
        <VideosContent />
      </Suspense>
      <ContactSection />
    </main>
    </>
  )
}