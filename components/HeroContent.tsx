import { supabase } from '@/lib/supabase'
import HeroSlideshow from '@/components/HeroSlideshow'

export default async function HeroContent() {
  const { data: slides } = await supabase
    .from('hero_slides')
    .select('media:media_id(media_url, title)')
    .order('position', { ascending: true })
    .limit(3)
 console.log('HERO slides:', slides)
  const images = (slides ?? [])
    .map((s: any) => s.media?.media_url)
    .filter(Boolean)

  return <HeroSlideshow images={images} interval={6000} />
}