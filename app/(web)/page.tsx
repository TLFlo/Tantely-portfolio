import { Suspense } from 'react'
import HomeClient from '@/components/HomeClient'
import HeroContent from '@/components/HeroContent'
import ContactSection from '@/components/ContactSection'
import HeroVideo from '@/components/HeroVideo'
import { supabase } from '@/lib/supabase'
import AnimatedLabel from '@/components/AnimatedLabel'

async function HeroVideoContent() {
  const { data: slides, error } = await supabase
    .from('hero_slides')
    .select('media:media_id(media_url, poster_url, media_type)')
    .order('position', { ascending: true })
    .limit(4)

  console.log('HERO SLIDES:', slides, 'ERROR:', error)

  const videoSlide = (slides ?? [])
    .map((s: any) => s.media)
    .find((m: any) => m?.media_type === 'video')

  console.log('videoSlide:', videoSlide)

  if (!videoSlide?.media_url) return null

  return <HeroVideo src={videoSlide.media_url} poster={videoSlide.poster_url} />
}

export default function HomePage() {
  return (
    <>
      <Suspense fallback={<div className="h-[85vh] w-full animate-pulse bg-neutral-100" />}>
        <HeroContent />
      </Suspense>


      <HomeClient />

     <hr className="my-10 border-t border-neutral-200 dark:border-neutral-800" />
      <Suspense fallback={<div className="h-[80vh] w-full animate-pulse bg-neutral-100" />}>
        <HeroVideoContent />
      </Suspense>

     <hr className="my-10 border-t border-neutral-200 dark:border-neutral-800" />
      <ContactSection />
    </>
  )
}