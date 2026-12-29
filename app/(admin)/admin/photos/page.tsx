"use client"

import { useState, useEffect } from "react"
import { supabase } from "@/lib/supabase"
import { Database } from "@/lib/database.types"

type Media = Database["public"]["Tables"]["media"]["Row"]

const emptyForm = {
  title: "",
  year: null as string | null,
  category_id: null as string | null,
  is_favorite: false,
  display_order: 0,
  width: null as number | null,
  height: null as number | null,
  event_id: null as string | null,
  file: null as File | null,
}

export default function PhotosPage() {
  const [media, setMedia] = useState<Media[]>([])
  const [categories, setCategories] = useState<{ id: string; name: string }[]>([])
  const [events, setEvents] = useState<{ id: string; title: string }[]>([])
  const [form, setForm] = useState(emptyForm)
  const [editing, setEditing] = useState<Media | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [deleteConfirm, setDeleteConfirm] = useState<Media | null>(null)
  const [uploading, setUploading] = useState(false)

  // Chargement initial : médias + catégories + events en parallèle
  useEffect(() => {
    const loadAll = async () => {
      const [mediaRes, catsRes, evsRes] = await Promise.all([
        supabase
          .from("media")
          .select("*")
          .eq("media_type", "photo")
          .order("created_at", { ascending: false }),
        supabase.from("categories").select("id, name").order("name"),
        supabase.from("events").select("id, title").order("title"),
      ])

      if (mediaRes.error) {
        setError(mediaRes.error.message)
        return
      }

      setMedia(mediaRes.data ?? [])
      setCategories(catsRes.data ?? [])
      setEvents(evsRes.data ?? [])
    }

    loadAll()
  }, [])

  const resetForm = () => {
    setForm(emptyForm)
    setEditing(null)
  }

  const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError(null)
    setSuccess(null)
    setUploading(true)

    try {
      let mediaUrl: string | undefined = editing?.media_url

      if (form.file) {
        const filePath = `media-${Date.now()}_${form.file.name}`
        const { error: uploadError } = await supabase.storage
          .from("PortfolioTantely")
          .upload(filePath, form.file, { cacheControl: "3600", upsert: false })

        if (uploadError) {
          setError(uploadError.message)
          return
        }

        const { data: { publicUrl } } = supabase.storage
          .from("PortfolioTantely")
          .getPublicUrl(filePath)
        mediaUrl = publicUrl
      }

      if (!mediaUrl) {
        setError("Veuillez uploader un fichier.")
        return
      }

      const payload = {
        title: form.title,
        year: form.year || null,
        category_id: form.category_id || null,
        media_type: "photo" as const,
        is_favorite: form.is_favorite,
        display_order: form.display_order,
        width: form.width,
        height: form.height,
        event_id: form.event_id || null,
        media_url: mediaUrl,
      }

      if (editing) {
        const { data, error } = await supabase
          .from("media")
          .update(payload)
          .eq("id", editing.id)
          .select()
          .single()

        if (error) {
          setError(error.message)
          return
        }

        // Mise à jour locale : pas de refetch
        setMedia((prev) =>
          prev.map((m) => (m.id === editing.id ? data : m))
        )
        setSuccess("Photo modifiée")
      } else {
        const { data, error } = await supabase
          .from("media")
          .insert(payload)
          .select()
          .single()

        if (error) {
          setError(error.message)
          return
        }

        // Ajout local en tête (ordre created_at desc)
        setMedia((prev) => [data, ...prev])
        setSuccess("Photo créée")
      }

      resetForm()
    } finally {
      setUploading(false)
    }
  }

  const handleEdit = (m: Media) => {
    setEditing(m)
    setForm({
      title: m.title,
      year: m.year,
      category_id: m.category_id,
      is_favorite: m.is_favorite ?? false,
      display_order: m.display_order ?? 0,
      width: m.width,
      height: m.height,
      event_id: m.event_id,
      file: null,
    })
  }

  const handleDelete = async (id: string) => {
    setError(null)

    const { error } = await supabase.from("media").delete().eq("id", id)

    if (error) {
      setError(error.message)
      return
    }

    // Suppression locale : pas de refetch
    setMedia((prev) => prev.filter((m) => m.id !== id))
    setSuccess("Photo supprimée")
    setDeleteConfirm(null)
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Photos</h1>

      {success && <div className="bg-green-100 text-green-800 p-3 rounded mb-4">{success}</div>}
      {error && <div className="bg-red-100 text-red-800 p-3 rounded mb-4">{error}</div>}

      {/* FORMULAIRE */}
      <div className="mb-8 border rounded p-4">
        <h2 className="text-lg font-medium mb-3">
          {editing ? "Modifier la photo" : "Ajouter une photo"}
        </h2>

        <form onSubmit={handleSave}>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium mb-2">Titre</label>
              <input
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
                className="w-full border rounded px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Année</label>
              <input
                value={form.year || ""}
                onChange={(e) => setForm({ ...form, year: e.target.value || null })}
                className="w-full border rounded px-3 py-2"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium mb-2">Catégorie</label>
              <select
                value={form.category_id || ""}
                onChange={(e) => setForm({ ...form, category_id: e.target.value || null })}
                className="w-full border rounded px-3 py-2"
              >
                <option value="">-- Sélectionner une catégorie --</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Collection associée (optionnel)</label>
              <select
                value={form.event_id || ""}
                onChange={(e) => setForm({ ...form, event_id: e.target.value || null })}
                className="w-full border rounded px-3 py-2"
              >
                <option value="">-- Aucune collection --</option>
                {events.map((ev) => (
                  <option key={ev.id} value={ev.id}>{ev.title}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium mb-2">Ordre d'affichage</label>
              <input
                value={form.display_order}
                onChange={(e) => setForm({ ...form, display_order: Number(e.target.value) || 0 })}
                type="number"
                className="w-full border rounded px-3 py-2"
              />
            </div>
            <label className="flex items-center gap-2 pt-6">
              <input
                type="checkbox"
                checked={form.is_favorite}
                onChange={(e) => setForm({ ...form, is_favorite: e.target.checked })}
              />
              <span className="text-sm">Est un favori</span>
            </label>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium mb-2">Largeur (optionnelle)</label>
              <input
                value={form.width ?? ""}
                onChange={(e) => setForm({ ...form, width: e.target.value ? Number(e.target.value) : null })}
                type="number"
                className="w-full border rounded px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Hauteur (optionnelle)</label>
              <input
                value={form.height ?? ""}
                onChange={(e) => setForm({ ...form, height: e.target.value ? Number(e.target.value) : null })}
                type="number"
                className="w-full border rounded px-3 py-2"
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Charger une photo</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setForm({ ...form, file: e.target.files?.[0] ?? null })}
              className="w-full border rounded px-3 py-2 cursor-pointer bg-gray-50"
            />
            {form.file && (
              <p className="mt-2 text-sm text-gray-500">Selected: {form.file.name}</p>
            )}
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={uploading}
              className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 disabled:opacity-50"
            >
              {uploading ? "Uploading..." : editing ? "Modifier la photo" : "Ajouter une photo"}
            </button>
            {editing && (
              <button
                type="button"
                onClick={resetForm}
                className="bg-gray-100 px-4 py-2 rounded hover:bg-gray-200"
              >
                Annuler
              </button>
            )}
          </div>
        </form>
      </div>

      {/* LISTE */}
      <div className="mt-8">
        <h2 className="text-lg font-medium mb-3">Gérer les photos</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {media.map((m) => (
            <div key={m.id} className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
              <h3 className="font-medium mb-2">{m.title}</h3>
              <p className="text-sm text-gray-500">
                {m.media_url ? (
                  <a href={m.media_url} target="_blank" rel="noopener" className="underline">Vue</a>
                ) : "No URL"}
              </p>
              <p className="text-xs text-gray-400 mb-2">
                {m.year || ""} • {m.is_favorite ? "★ Favorite" : ""}
              </p>
              <div className="mt-3 flex gap-3">
                <button className="text-blue-600 hover:underline" onClick={() => handleEdit(m)}>
                  Modifier
                </button>
                <button className="text-red-600 hover:underline" onClick={() => setDeleteConfirm(m)}>
                  Supprimer
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* MODAL DELETE */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-md w-full shadow-xl">
            <h3 className="text-xl font-bold mb-4">Supprimer la photo</h3>
            <p className="text-gray-600 mb-6">
              Êtes-vous sûr de vouloir supprimer "<strong>{deleteConfirm.title}</strong>"?
            </p>
            <div className="flex space-x-3 mt-6">
              <button
                type="button"
                className="flex-1 bg-gray-100 rounded px-4 py-2 text-sm hover:bg-gray-200"
                onClick={() => setDeleteConfirm(null)}
              >
                Annuler
              </button>
              <button
                type="button"
                className="flex-1 bg-red-600 text-white rounded px-4 py-2 text-sm hover:bg-red-700"
                onClick={() => handleDelete(deleteConfirm.id)}
              >
                Supprimer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}