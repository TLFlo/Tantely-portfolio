"use client"

import { useState, useEffect } from "react"
import { supabase } from "@/lib/supabase"
import { Database } from "@/lib/database.types"

type Media = Database["public"]["Tables"]["media"]["Row"]

const emptyForm = {
  title: "",
  year: null as string | null,
  category_id: null as string | null,
  media_type: "photo" as "photo" | "video",
  is_favorite: false,
  is_featured: false,
  display_order: 0,
  width: null as number | null,
  height: null as number | null,
  event_id: null as string | null,
  duration: null as string | null,
  poster_url: null as string | null,
  file: null as File | null,
}

export default function MediaPage() {
  const [media, setMedia] = useState<Media[]>([])
  const [categories, setCategories] = useState<{ id: string; name: string }[]>([])
  const [events, setEvents] = useState<{ id: string; title: string }[]>([])
  const [form, setForm] = useState(emptyForm)
  const [editing, setEditing] = useState<Media | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [deleteConfirm, setDeleteConfirm] = useState<Media | null>(null)
  const [uploading, setUploading] = useState(false)

  const fetchMedia = async () => {
    const { data, error } = await supabase
      .from("media")
      .select("*")
      .order("created_at", { ascending: false })

    if (error) {
      setError(error.message)
      return
    }
    setMedia(data ?? [])
  }

  const fetchOptions = async () => {
    const [{ data: cats }, { data: evs }] = await Promise.all([
      supabase.from("categories").select("id, name").order("name"),
      supabase.from("events").select("id, title").order("title"),
    ])
    setCategories(cats ?? [])
    setEvents(evs ?? [])
  }

  useEffect(() => {
    fetchMedia()
    fetchOptions()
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

      // Upload du fichier si présent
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
        media_type: form.media_type,
        is_favorite: form.is_favorite,
        is_featured: form.is_featured,
        display_order: form.display_order,
        width: form.width,
        height: form.height,
        event_id: form.event_id || null,
        duration: form.duration || null,
        poster_url: form.poster_url || null,
        media_url: mediaUrl,
      }

      if (editing) {
        const { error } = await supabase
          .from("media")
          .update(payload)
          .eq("id", editing.id)
        if (error) {
          setError(error.message)
          return
        }
        setSuccess("Media updated")
      } else {
        const { error } = await supabase.from("media").insert(payload)
        if (error) {
          setError(error.message)
          return
        }
        setSuccess("Media created")
      }

      resetForm()
      fetchMedia()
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
      media_type: (m.media_type as "photo" | "video") ?? "photo",
      is_favorite: m.is_favorite ?? false,
      is_featured: m.is_featured ?? false,
      display_order: m.display_order ?? 0,
      width: m.width,
      height: m.height,
      event_id: m.event_id,
      duration: m.duration,
      poster_url: m.poster_url,
      file: null,
    })
  }

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from("media").delete().eq("id", id)
    if (error) {
      setError(error.message)
      return
    }
    setSuccess("Media deleted")
    setDeleteConfirm(null)
    fetchMedia()
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Media</h1>

      {success && <div className="bg-green-100 text-green-800 p-3 rounded mb-4">{success}</div>}
      {error && <div className="bg-red-100 text-red-800 p-3 rounded mb-4">{error}</div>}

      {/* FORMULAIRE (création + édition inline) */}
      <div className="mb-8 border rounded p-4">
        <h2 className="text-lg font-medium mb-3">
          {editing ? "Edit Media" : "Add Media"}
        </h2>

        <form onSubmit={handleSave}>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium mb-2">Title</label>
              <input
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
                className="w-full border rounded px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Media Type</label>
              <select
                value={form.media_type}
                onChange={(e) => setForm({ ...form, media_type: e.target.value as "photo" | "video" })}
                className="w-full border rounded px-3 py-2"
              >
                <option value="photo">Photo</option>
                <option value="video">Video</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium mb-2">Year</label>
              <input
                value={form.year || ""}
                onChange={(e) => setForm({ ...form, year: e.target.value || null })}
                className="w-full border rounded px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Category</label>
              <select
                value={form.category_id || ""}
                onChange={(e) => setForm({ ...form, category_id: e.target.value || null })}
                className="w-full border rounded px-3 py-2"
              >
                <option value="">-- Select category --</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium mb-2">Event (optional)</label>
              <select
                value={form.event_id || ""}
                onChange={(e) => setForm({ ...form, event_id: e.target.value || null })}
                className="w-full border rounded px-3 py-2"
              >
                <option value="">-- No event --</option>
                {events.map((ev) => (
                  <option key={ev.id} value={ev.id}>{ev.title}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Display Order</label>
              <input
                value={form.display_order}
                onChange={(e) => setForm({ ...form, display_order: Number(e.target.value) || 0 })}
                type="number"
                className="w-full border rounded px-3 py-2"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.is_favorite}
                onChange={(e) => setForm({ ...form, is_favorite: e.target.checked })}
              />
              <span className="text-sm">Is Favorite</span>
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.is_featured}
                onChange={(e) => setForm({ ...form, is_featured: e.target.checked })}
              />
              <span className="text-sm">Is Featured</span>
            </label>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium mb-2">Width (optional)</label>
              <input
                value={form.width ?? ""}
                onChange={(e) => setForm({ ...form, width: e.target.value ? Number(e.target.value) : null })}
                type="number"
                className="w-full border rounded px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Height (optional)</label>
              <input
                value={form.height ?? ""}
                onChange={(e) => setForm({ ...form, height: e.target.value ? Number(e.target.value) : null })}
                type="number"
                className="w-full border rounded px-3 py-2"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium mb-2">Duration (videos)</label>
              <input
                value={form.duration || ""}
                onChange={(e) => setForm({ ...form, duration: e.target.value || null })}
                className="w-full border rounded px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Poster URL (videos)</label>
              <input
                value={form.poster_url || ""}
                onChange={(e) => setForm({ ...form, poster_url: e.target.value || null })}
                className="w-full border rounded px-3 py-2"
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Upload File</label>
            <input
              type="file"
              accept="image/*,video/*"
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
              className="bg-primary text-white px-4 py-2 rounded hover:bg-primary/90 disabled:opacity-50"
            >
              {uploading ? "Uploading..." : editing ? "Update Media" : "Add Media"}
            </button>
            {editing && (
              <button
                type="button"
                onClick={resetForm}
                className="bg-gray-100 px-4 py-2 rounded hover:bg-gray-200"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* LISTE */}
      <div className="mt-8">
        <h2 className="text-lg font-medium mb-3">Manage Media</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {media.map((m) => (
            <div key={m.id} className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-medium">{m.title}</h3>
                <span className="text-xs text-gray-400 capitalize">{m.media_type}</span>
              </div>

              <p className="text-sm text-gray-500">
                {m.media_url ? (
                  <a href={m.media_url} target="_blank" rel="noopener" className="underline">View</a>
                ) : "No URL"}
              </p>

              <p className="text-xs text-gray-400 mb-2">
                {m.year || ""} • {m.is_favorite ? "★ Favorite" : ""} • {m.is_featured ? "★ Featured" : ""}
              </p>

              <div className="mt-3 flex gap-3">
                <button className="text-blue-600 hover:underline" onClick={() => handleEdit(m)}>
                  Edit
                </button>
                <button className="text-red-600 hover:underline" onClick={() => setDeleteConfirm(m)}>
                  Delete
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
            <h3 className="text-xl font-bold mb-4">Delete Media</h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete "<strong>{deleteConfirm.title}</strong>"?
            </p>
            <div className="flex space-x-3 mt-6">
              <button
                type="button"
                className="flex-1 bg-gray-100 rounded px-4 py-2 text-sm hover:bg-gray-200"
                onClick={() => setDeleteConfirm(null)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="flex-1 bg-red-600 text-white rounded px-4 py-2 text-sm hover:bg-red-700"
                onClick={() => handleDelete(deleteConfirm.id)}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}