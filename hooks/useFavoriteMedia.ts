'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { Database } from '@/lib/database.types'

type MediaRow = Database['public']['Tables']['media']['Row']
type CategoryRow = Pick<
  Database['public']['Tables']['categories']['Row'],
  'id' | 'name' | 'slug'
>

export type FavoriteMedia = MediaRow & {
  category: CategoryRow | null
}

export function useFavoriteMedia() {
  const [media, setMedia] = useState<FavoriteMedia[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    let cancelled = false

    const run = async () => {
      const { data, error } = await supabase
        .from('media')
        .select(`
            id, title, year, media_url, media_type, width, height,
            display_order, created_at
          `)
        .eq('is_favorite', true)
        // .order('created_at', { ascending: false })
        .order('display_order', { ascending: true })
        .limit(50)

      if (cancelled) return

      if (error) setError(new Error(error.message))
      else setMedia((data ?? []) as unknown as FavoriteMedia[])

      setLoading(false)
    }

    run()
    return () => { cancelled = true }
  }, [])

  return { media, loading, error }
}