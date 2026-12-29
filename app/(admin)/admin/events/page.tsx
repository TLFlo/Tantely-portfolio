"use client"

import { useState, useEffect } from "react"
import { supabase } from "@/lib/supabase"
import { Database } from "@/lib/database.types"

type Event = Database["public"]["Tables"]["events"]["Row"]
type MediaOption = { id: string; title: string; media_url: string }

const emptyForm = {
  title: "",
  slug: "",
  description: null as string | null,
  music_url: null as string | null,
  themes: [] as string[],
  cover_photo_id: null as string | null,
  musicFile: null as File | null,
}

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>([])
  const [form, setForm] = useState(emptyForm)
  const [editing, setEditing] = useState<Event | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [deleteConfirm, setDeleteConfirm] = useState<Event | null>(null)
  const [uploading, setUploading] = useState(false)
  const [themesInput, setThemesInput] = useState("")
  const [eventPhotos, setEventPhotos] = useState<MediaOption[]>([])

  const fetchEvents = async () => {
    const { data, error } = await supabase
      .from("events")
      .select("*")
      .order("created_at", { ascending: false })

    if (error) {
      setError(error.message)
      return
    }
    setEvents(data ?? [])
  }

  useEffect(() => {
    fetchEvents()
  }, [])

  // Charge les photos associées à l'collection en cours d'édition
  const fetchEventPhotos = async (eventId: string) => {
    const { data, error } = await supabase
      .from("media")
      .select("id, title, media_url")
      .eq("event_id", eventId)
      .eq("media_type", "photo")
      .order("created_at", { ascending: false })

    if (error) {
      setError(error.message)
      return
    }
    setEventPhotos(data ?? [])
  }

  const resetForm = () => {
    setForm(emptyForm)
    setThemesInput("")
    setEditing(null)
    setEventPhotos([])
  }

  const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError(null)
    setSuccess(null)
    setUploading(true)

    try {
      let musicUrl: string | null = editing?.music_url ?? null

      if (form.musicFile) {
        const filePath = `music-${Date.now()}_${form.musicFile.name}`
        const { error: uploadError } = await supabase.storage
          .from("PortfolioTantely")
          .upload(filePath, form.musicFile, { cacheControl: "3600", upsert: false })

        if (uploadError) {
          setError(uploadError.message)
          return
        }

        const { data: { publicUrl } } = supabase.storage
          .from("PortfolioTantely")
          .getPublicUrl(filePath)
        musicUrl = publicUrl
      }

      if (form.music_url) {
        musicUrl = form.music_url
      }

      const themes = themesInput
        .split(",")
        .map((t) => t.trim())
        .filter((t) => t.length > 0)

      const payload = {
        title: form.title.trim(),
        slug: form.slug.trim(),
        description: form.description || null,
        music_url: musicUrl,
        themes,
        // En création, on n'envoie pas cover_photo_id (null par défaut)
        ...(editing ? { cover_photo_id: form.cover_photo_id || null } : {}),
      }

      if (editing) {
        const { error } = await supabase
          .from("events")
          .update(payload)
          .eq("id", editing.id)
        if (error) {
          setError(error.message)
          return
        }
        setSuccess("Collection mise à jour")
      } else {
        const { error } = await supabase.from("events").insert(payload)
        if (error) {
          setError(error.message)
          return
        }
        setSuccess("Collection créée")
      }

      resetForm()
      fetchEvents()
    } finally {
      setUploading(false)
    }
  }

  const handleEdit = async (event: Event) => {
    setEditing(event)
    setThemesInput((event.themes ?? []).join(", "))
    setForm({
      title: event.title,
      slug: event.slug,
      description: event.description,
      music_url: event.music_url,
      themes: event.themes ?? [],
      cover_photo_id: event.cover_photo_id,
      musicFile: null,
    })
    await fetchEventPhotos(event.id)
  }

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from("events").delete().eq("id", id)
    if (error) {
      setError(error.message)
      return
    }
    setSuccess("Collection supprimée")
    setDeleteConfirm(null)
    fetchEvents()
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Collections</h1>

      {success && <div className="bg-green-100 text-green-800 p-3 rounded mb-4">{success}</div>}
      {error && <div className="bg-red-100 text-red-800 p-3 rounded mb-4">{error}</div>}

      {/* FORMULAIRE (création + édition inline) */}
      <div className="mb-8 border rounded p-4">
        <h2 className="text-lg font-medium mb-3">
          {editing ? "Modifier la collection" : "Ajouter une collection"}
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
              <label className="block text-sm font-medium mb-2">Slug</label>
              <input
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
                required
                className="w-full border rounded px-3 py-2"
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Description</label>
            <textarea
              value={form.description || ""}
              onChange={(e) => setForm({ ...form, description: e.target.value || null })}
              className="w-full border rounded px-3 py-2 h-24"
            />
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            {/* Photo de couverture : uniquement en édition */}
            {editing && (
              <div>
                <label className="block text-sm font-medium mb-2">
                  Photo de couverture
                </label>
                <select
                  value={form.cover_photo_id || ""}
                  onChange={(e) =>
                    setForm({ ...form, cover_photo_id: e.target.value || null })
                  }
                  className="w-full border rounded px-3 py-2"
                >
                  <option value="">-- Aucune --</option>
                  {eventPhotos.map((photo) => (
                    <option key={photo.id} value={photo.id}>
                      {photo.title}
                    </option>
                  ))}
                </select>
                {eventPhotos.length === 0 && (
                  <p className="mt-2 text-xs text-gray-500">
                    Aucune photo associée à cette collection. Ajoutez des photos depuis la page Photos.
                  </p>
                )}
              </div>
            )}

            <div className={editing ? "" : "col-span-2"}>
              <label className="block text-sm font-medium mb-2">
                Thèmes (séparés par des virgules)
              </label>
              <input
                value={themesInput}
                onChange={(e) => setThemesInput(e.target.value)}
                placeholder="Amour, Confiance, Foi"
                className="w-full border rounded px-3 py-2"
              />
            </div>
          </div>

          {/* Musique */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Musique (upload depuis l'appareil)
              </label>
              <input
                type="file"
                accept="audio/*"
                onChange={(e) =>
                  setForm({ ...form, musicFile: e.target.files?.[0] ?? null })
                }
                className="w-full border rounded px-3 py-2 cursor-pointer bg-gray-50"
              />
              {form.musicFile && (
                <p className="mt-2 text-sm text-gray-500">
                  Sélectionné : {form.musicFile.name}
                </p>
              )}
              {editing?.music_url && !form.musicFile && (
                <p className="mt-2 text-sm text-gray-500">
                  Musique actuelle : <a href={editing.music_url} target="_blank" rel="noopener" className="underline">écouter</a>
                </p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">
                Ou URL de musique manuelle (optionnel)
              </label>
              <input
                value={form.music_url || ""}
                onChange={(e) => setForm({ ...form, music_url: e.target.value || null })}
                className="w-full border rounded px-3 py-2"
                placeholder="https://..."
              />
            </div>
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={uploading}
              className="bg-neutral-900 text-white px-4 py-2 rounded hover:bg-neutral-800 disabled:opacity-50"
            >
              {uploading ? "Enregistrement..." : editing ? "Mettre à jour" : "Ajouter"}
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
        <h2 className="text-lg font-medium mb-3">Gérer les Collections</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {events.map((event) => (
            <div key={event.id} className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
              <h3 className="font-medium mb-2">{event.title}</h3>
              <p className="text-sm text-gray-500">{event.slug}</p>
              {event.themes && event.themes.length > 0 && (
                <p className="text-xs text-gray-400 mt-1">
                  {event.themes.join(" · ")}
                </p>
              )}
              <div className="mt-3 flex gap-3">
                <button className="text-blue-600 hover:underline" onClick={() => handleEdit(event)}>
                  Modifier
                </button>
                <button className="text-red-600 hover:underline" onClick={() => setDeleteConfirm(event)}>
                  Supprimer
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* MODAL SUPPRESSION */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-md w-full shadow-xl">
            <h3 className="text-xl font-bold mb-4">Supprimer la collection</h3>
            <p className="text-gray-600 mb-6">
              Voulez-vous vraiment supprimer «&nbsp;<strong>{deleteConfirm.title}</strong>&nbsp;» ?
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