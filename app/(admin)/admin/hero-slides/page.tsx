"use client"

import { useState, useEffect } from "react"
import { supabase } from "@/lib/supabase"
import { Database } from "@/lib/database.types"

type HeroSlide = Database["public"]["Tables"]["hero_slides"]["Row"]
type MediaRow = Database["public"]["Tables"]["media"]["Row"]

export default function HeroSlidesPage() {
  const [slides, setSlides] = useState<(HeroSlide & { media: Pick<MediaRow, "id" | "title" | "media_url" | "media_type"> | null })[]>([])
  const [mediaOptions, setMediaOptions] = useState<Pick<MediaRow, "id" | "title" | "media_type">[]>([])
  const [form, setForm] = useState<{ media_id: string; position: number }>({
    media_id: "",
    position: 0,
  })
  const [editing, setEditing] = useState<HeroSlide | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [deleteConfirm, setDeleteConfirm] = useState<HeroSlide | null>(null)

  const fetchSlides = async () => {
    const { data, error } = await supabase
      .from("hero_slides")
      .select(`*, media:media_id (id, title, media_url, media_type)`)
      .order("position", { ascending: true })

    if (error) {
      setError(error.message)
      return
    }

    setSlides((data ?? []) as any)
  }

  const fetchMediaOptions = async () => {
    const { data, error } = await supabase
      .from("media")
      .select("id, title, media_type")
      .order("created_at", { ascending: false })

    if (error) {
      setError(error.message)
      return
    }

    setMediaOptions(data ?? [])
  }

  useEffect(() => {
    fetchSlides()
    fetchMediaOptions()
  }, [])

  const resetForm = () => {
    setForm({ media_id: "", position: 0 })
    setEditing(null)
  }

  const handleSave = async () => {
    setError(null)
    setSuccess(null)

    if (!form.media_id) {
      setError("Please select a media.")
      return
    }

    if (editing) {
      const { error } = await supabase
        .from("hero_slides")
        .update({ media_id: form.media_id, position: form.position })
        .eq("id", editing.id)

      if (error) {
        setError(error.message)
        return
      }
      setSuccess("Slide updated")
    } else {
      const { error } = await supabase
        .from("hero_slides")
        .insert({ media_id: form.media_id, position: form.position })

      if (error) {
        setError(error.message)
        return
      }
      setSuccess("Slide added")
    }

    resetForm()
    fetchSlides()
  }

  const handleEdit = (slide: HeroSlide) => {
    setEditing(slide)
    setForm({
      media_id: slide.media_id ?? "",
      position: slide.position,
    })
  }

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from("hero_slides").delete().eq("id", id)

    if (error) {
      setError(error.message)
      return
    }

    setSuccess("Slide deleted")
    setDeleteConfirm(null)
    fetchSlides()
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Hero Slides</h1>

      {success && (
        <div className="bg-green-100 text-green-800 p-3 rounded mb-4">
          {success}
        </div>
      )}
      {error && (
        <div className="bg-red-100 text-red-800 p-3 rounded mb-4">
          {error}
        </div>
      )}

      {/* FORMULAIRE (création + édition inline) */}
      <div className="mb-8 border rounded p-4">
        <h2 className="text-lg font-medium mb-3">
          {editing ? "Edit Hero Slide" : "Add Hero Slide"}
        </h2>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            handleSave()
          }}
        >
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium mb-2">Media</label>
              <select
                value={form.media_id}
                onChange={(e) =>
                  setForm({ ...form, media_id: e.target.value })
                }
                className="w-full border rounded px-3 py-2"
              >
                <option value="">-- Select media --</option>
                {mediaOptions.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.title} ({m.media_type})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Position</label>
              <input
                value={form.position}
                onChange={(e) =>
                  setForm({ ...form, position: Number(e.target.value) })
                }
                type="number"
                className="w-full border rounded px-3 py-2"
              />
            </div>
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            >
              {editing ? "Update Slide" : "Add Slide"}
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
        <h2 className="text-lg font-medium mb-3">Manage Hero Slides</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {slides.map((slide) => (
            <div
              key={slide.id}
              className="bg-white rounded-lg p-4 shadow-sm border border-gray-200"
            >
              <h3 className="font-medium mb-2">
                {slide.media?.title || "Media"}
              </h3>
              <p className="text-sm text-gray-500">
                Position: {slide.position}
              </p>

              <div className="mt-3 flex gap-3">
                <button
                  className="text-blue-600 hover:underline"
                  onClick={() => handleEdit(slide)}
                >
                  Edit
                </button>
                <button
                  className="text-red-600 hover:underline"
                  onClick={() => setDeleteConfirm(slide)}
                >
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
            <h3 className="text-xl font-bold mb-4">Delete Hero Slide</h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete this hero slide?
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