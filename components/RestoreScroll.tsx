"use client"

import { useEffect } from "react"

export default function RestoreScroll() {
  useEffect(() => {
    const saved = sessionStorage.getItem("portfolioScrollY")
    if (saved) {
      requestAnimationFrame(() => {
        window.scrollTo({ top: Number(saved), behavior: "instant" })
      })
      sessionStorage.removeItem("portfolioScrollY")
    }
  }, [])
  return null
}