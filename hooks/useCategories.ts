'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { Database } from '@/lib/database.types'

type CategoryRow = Database['public']['Tables']['categories']['Row']

export function useCategories() {
  const [categories, setCategories] = useState<CategoryRow[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    let cancelled = false

    const run = async () => {
      const { data, error } = await supabase
        .from('categories')
        .select('id, name, slug, created_at')
        .order('name', { ascending: true })

      if (cancelled) return

      if (error) setError(new Error(error.message))
      else setCategories(data ?? [])

      setLoading(false)
    }

    run()
    return () => { cancelled = true }
  }, [])

  return { categories, loading, error }
}