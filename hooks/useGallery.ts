'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { Database } from '@/lib/database.types'

type Media = Database['public']['Tables']['media']['Row']
type Category = Database['public']['Tables']['categories']['Row']

type GalleryItem = Media & {
  category: Pick<Category, 'id' | 'name' | 'slug'> | null
}

export function useGallery() {
  const [gallery, setGallery] = useState<GalleryItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    const fetchGallery = async () => {
      const { data, error } = await supabase
        .from('media')
        .select(`
          id, title, year, media_url, media_type, is_favorite, display_order, category_id, created_at,
          category:categories (id, name, slug)
        `)
        .order('display_order', { ascending: true })

      if (error) {
        setError(new Error(error.message))
      } else {
        setGallery(data as GalleryItem[])
      }
      setLoading(false)
    }
    fetchGallery()
  }, [])

  return { gallery, loading, error }
}