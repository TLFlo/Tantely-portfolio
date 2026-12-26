import { supabase } from '@/lib/supabase'
import type { VideoItem } from '@/types/videos'

export async function getVideos(): Promise<VideoItem[]> {
  const { data, error } = await supabase
    .from('media')
    .select(`
      id, title, year, media_url, poster_url, duration, is_featured,
      category:categories(name)
    `)
    .eq('media_type', 'video')
    .order('created_at', { ascending: false })

  if (error) throw new Error(error.message)

  return (data ?? []).map((v: any) => ({
    id: v.id,
    title: v.title,
    category: v.category?.name ?? null,
    year: v.year,
    duration: v.duration,
    poster: v.poster_url,
    src: v.media_url,
    is_featured: v.is_featured ?? false,
  }))
}