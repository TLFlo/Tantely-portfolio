"use client"

import { useState, useEffect } from "react"
import { supabase } from "@/lib/supabase"
import { Database } from "@/lib/database.types"

type Category = Database["public"]["Tables"]["categories"]["Row"]

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([])
  const [form, setForm] = useState({ name: "", slug: "" })
  const [editing, setEditing] = useState<Category | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [deleteConfirm, setDeleteConfirm] = useState<Category | null>(null)
  const [loading, setLoading] = useState(false)

  const fetchCategories = async () => {
    const { data, error } = await supabase
      .from("categories")
      .select("*")
      .order("created_at", { ascending: false })

    if (error) {
      setError(error.message)
      return
    }
    setCategories(data ?? [])
  }

  useEffect(() => {
    fetchCategories()
  }, [])

  const resetForm = () => {
    setForm({ name: "", slug: "" })
    setEditing(null)
  }

  const handleSave = async () => {
    setError(null)
    setSuccess(null)

    if (!form.name.trim() || !form.slug.trim()) {
      setError("Nom et slug sont requis.")
      return
    }

    setLoading(true)

    if (editing) {
      const { data, error } = await supabase
        .from("categories")
        .update({ name: form.name.trim(), slug: form.slug.trim() })
        .eq("id", editing.id)
        .select()
        .single()

      if (error) {
        setError(error.message)
        setLoading(false)
        return
      }

      // Mise à jour locale : pas besoin de refetch
      setCategories((prev) =>
        prev.map((c) => (c.id === editing.id ? data : c))
      )
      setSuccess("Catégorie mise à jour avec succès.")
    } else {
      const { data, error } = await supabase
        .from("categories")
        .insert({ name: form.name.trim(), slug: form.slug.trim() })
        .select()
        .single()

      if (error) {
        setError(error.message)
        setLoading(false)
        return
      }

      // Ajout local en tête de liste (ordre created_at desc)
      setCategories((prev) => [data, ...prev])
      setSuccess("Catégorie créée avec succès.")
    }

    resetForm()
    setLoading(false)
  }

  const handleEdit = (category: Category) => {
    setEditing(category)
    setForm({ name: category.name, slug: category.slug })
    setError(null)
    setSuccess(null)
  }

  const handleDelete = async (id: string) => {
    setError(null)

    const { error } = await supabase.from("categories").delete().eq("id", id)

    if (error) {
      setError(error.message)
      return
    }

    // Suppression locale : pas besoin de refetch
    setCategories((prev) => prev.filter((c) => c.id !== id))
    setSuccess("Catégorie supprimée avec succès.")
    setDeleteConfirm(null)

    if (editing?.id === id) {
      resetForm()
    }
  }

   return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Categories</h1>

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

      {/* Formulaire */}
      <div className="mb-8 rounded-lg border bg-white p-6">
        <h2 className="text-lg font-medium mb-4">
          {editing ? "Modifier la catégorie" : "Ajouter une catégorie"}
        </h2>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            handleSave()
          }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Nom
              </label>
              <input
                value={form.name}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    name: e.target.value,
                  }))
                }
                required
                className="w-full border rounded px-3 py-2"
                placeholder="Portraits"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Slug
              </label>
              <input
                value={form.slug}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    slug: e.target.value,
                  }))
                }
                required
                className="w-full border rounded px-3 py-2"
                placeholder="portraits"
              />
            </div>
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={loading}
              className="bg-green-500 text-white px-4 py-2 rounded hover:bg-yellow-600 disabled:opacity-50"
            >
              {loading
                ? "Saving..."
                : editing
                  ? "Modifier la catégorie"
                  : "Ajouter la catégorie"}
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

      {/* Liste des catégories */}
      <div className="mt-8">
        <h2 className="text-lg font-medium mb-4">
          Gérer les catégories
        </h2>

        {categories.length === 0 ? (
          <p className="text-gray-500">Aucune catégorie trouvée.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className="bg-white rounded-lg p-4 shadow-sm border border-gray-200"
              >
                <h3 className="font-medium mb-2">{cat.name}</h3>
                <p className="text-sm text-gray-500">{cat.slug}</p>

                <div className="mt-4 flex gap-4">
                  <button
                    className="text-blue-600 hover:underline"
                    onClick={() => handleEdit(cat)}
                  >
                    Modifier
                  </button>

                  <button
                    className="text-red-600 hover:underline"
                    onClick={() => setDeleteConfirm(cat)}
                  >
                    Supprimer
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Confirmation de suppression */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div
            className="bg-white rounded-lg p-8 max-w-md w-full shadow-xl"
            role="dialog"
            aria-modal="true"
          >
            <h3 className="text-xl font-bold mb-4">
              Supprimer la catégorie
            </h3>

            <p className="text-gray-600 mb-6">
              Êtes-vous sûr de vouloir supprimer la catégorie{" "}
              <strong>{deleteConfirm.name}</strong>?
            </p>

            <div className="flex gap-3">
              <button
                type="button"
                className="flex-1 bg-gray-100 rounded px-4 py-2 text-sm hover:bg-gray-200"
                onClick={() => setDeleteConfirm(null)}
              >
                Annuler
              </button>

              <button
                type="button"
                onClick={() => handleDelete(deleteConfirm.id)}
                className="flex-1 bg-red-600 text-white rounded px-4 py-2 text-sm hover:bg-red-700"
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