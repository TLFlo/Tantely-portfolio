"use client"

import { useState, useEffect } from "react"
import { supabase } from "@/lib/supabase"
import { Database } from "@/lib/database.types"

type Message = Database["public"]["Tables"]["messages"]["Row"]
interface Mes {
  id: string
  name: string
  email: string
  phone: string | null
  message: string
  created_at: string | null
}
export default function MessagesPage() {
  const [messages, setMessages] = useState<Message[]>([])
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [deleteConfirm, setDeleteConfirm] = useState<Message | null>(null)
  const [selectedMessage, setSelectedMessage] = useState<Mes | null>(null)

  const fetchMessages = async () => {
    const { data, error } = await supabase
      .from("messages")
      .select("*")
      .order("created_at", { ascending: false })

    if (error) {
      setError(error.message)
      return
    }

    setMessages(data ?? [])
  }

  useEffect(() => {
    fetchMessages()
  }, [])

  const handleDelete = async (id: string) => {
    setError(null)
    setSuccess(null)

    const { error } = await supabase.from("messages").delete().eq("id", id)

    if (error) {
      setError(error.message)
      return
    }

    setSuccess("Message deleted")
    setDeleteConfirm(null)
    fetchMessages()
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Messages</h1>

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

      {messages.length === 0 && !error && (
        <p className="text-gray-500 italic">Aucun message pour l&apos;instant.</p>
      )}

      {messages.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-200 rounded-lg shadow-sm">
            <thead>
              <tr className="border-b bg-gray-100">
                <th className="p-3 text-left text-sm font-medium text-gray-600">Nom</th>
                <th className="p-3 text-left text-sm font-medium text-gray-600">Email</th>
                <th className="p-3 text-left text-sm font-medium text-gray-600">Téléphone</th>
                <th className="p-3 text-left text-sm font-medium text-gray-600">Message</th>
                <th className="p-3 text-left text-sm font-medium text-gray-600">Date de reception</th>
                <th className="p-3 text-left text-sm font-medium text-gray-600"></th>
              </tr>
            </thead>
            <tbody>
              {messages.map((msg) => (
                <tr key={msg.id} className="border-b hover:bg-gray-50">
                  <td className="p-3">{msg.name}</td>
                  <td className="p-3">{msg.email}</td>
                  <td className="p-3">{msg.phone || "-"}</td>
                  <td className="p-3 w-[280px] max-w-[280px]">
                    <button
                      onClick={() => setSelectedMessage(msg)}
                      className="w-full text-left text-gray-700 hover:text-blue-600"
                    >
                      <p className="line-clamp-2 break-words text-sm" title={msg.message}>
                        {msg.message}
                      </p>

                      <span className="text-xs text-blue-600 mt-1 inline-block">
                        Lire le message →
                      </span>
                    </button>
                  </td>
                  <td className="p-3 text-sm text-gray-500">
                    {msg.created_at
                      ? new Date(msg.created_at).toLocaleDateString()
                      : "—"}
                  </td>
                  <td className="p-3">
                    <button
                      className="text-red-600 hover:underline"
                      onClick={() => setDeleteConfirm(msg)}
                    >
                      Supprimer
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* MODAL DELETE */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-md w-full shadow-xl">
            <h3 className="text-xl font-bold mb-4">Supprimer Message</h3>
            <p className="text-gray-600 mb-6">
              Etes-vous sûr de vouloir supprimer le message de{" "}
              <strong>{deleteConfirm.name}</strong>?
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

      {selectedMessage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg p-6">

            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">
                Message de {selectedMessage.name}
              </h2>

              <button
                onClick={() => setSelectedMessage(null)}
                className="text-gray-500 hover:text-black text-xl"
              >
                ✕
              </button>
            </div>

            <p className="text-sm text-gray-500 mb-3">
              {selectedMessage.email}
            </p>

            <div className="bg-gray-50 rounded-lg p-4 max-h-80 overflow-y-auto">
              <p className="whitespace-pre-wrap break-words text-gray-700">
                {selectedMessage.message}
              </p>
            </div>

            <button
              onClick={() => setSelectedMessage(null)}
              className="mt-5 w-full bg-gray-900 text-white py-2 rounded-lg"
            >
              Fermer
            </button>

          </div>
        </div>
      )}
    </div>
  )
}