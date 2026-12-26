export interface VideoItem {
  id: string
  title: string
  category: string | null
  year: string | null
  duration: string | null
  poster: string | null
  src: string
  is_featured: boolean
}