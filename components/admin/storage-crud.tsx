"use client"

import { useState, useRef, useEffect } from "react"
import { supabase } from "@/lib/supabase"

const BUCKET = "PortfolioTantely"

export interface StorageFile {
  id: string
  name: string
  path: string
  url: string
}

export function useStorage() {
  const [files, setFiles] = useState<StorageFile[]>([])
  const [uploadProgress, setUploadProgress] = useState<{ [key: string]: number }>({})
  const uploadInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    fetchFiles()
  }, [])

  const fetchFiles = async () => {
    const { data, error } = await supabase.storage
      .from(BUCKET)
      .list()

    if (error) {
      console.error("Error listing files:", error)
      return
    }

    const fileUrls: StorageFile[] = (data ?? [])
      .filter((file) => file.name !== ".emptyFolderPlaceholder") // optionnel : ignore les placeholders
      .map((file) => {
        // `path` est le nom du fichier dans le bucket (racine ici)
        const path = file.name
        const { data: { publicUrl } } = supabase.storage
          .from(BUCKET)
          .getPublicUrl(path)

        return {
          id: file.id ?? path,   // fallback si id est null
          name: file.name,
          path,
          url: publicUrl,
        }
      })

    setFiles(fileUrls)
  }

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const filePath = `${Date.now()}_${file.name}`
    const { error: uploadError } = await supabase.storage
      .from(BUCKET)
      .upload(filePath, file, {
        cacheControl: "3600",
        upsert: false,
      })

    if (uploadError) {
      console.error("Upload error:", uploadError)
      return
    }

    const { data: { publicUrl } } = supabase.storage
      .from(BUCKET)
      .getPublicUrl(filePath)

    setFiles((prev) => [
      { id: filePath, name: file.name, path: filePath, url: publicUrl },
      ...prev,
    ])

    setUploadProgress({})
    fetchFiles()
  }

  const deleteFile = async (fileId: string) => {
    const fileToDelete = files.find((f) => f.id === fileId)
    if (!fileToDelete) return

    const { error } = await supabase.storage
      .from(BUCKET)
      .remove([fileToDelete.path])

    if (error) {
      console.error("Delete error:", error)
      return
    }

    setFiles((prev) => prev.filter((f) => f.id !== fileId))
  }

  return {
    files,
    uploadProgress,
    uploadInputRef,
    handleUpload,
    deleteFile,
    refetch: fetchFiles,
  }
}

export function useStorageUrl(filePath: string) {
  return supabase.storage.from(BUCKET).getPublicUrl(filePath)
}