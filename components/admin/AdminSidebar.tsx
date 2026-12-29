"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState, useEffect } from "react"

const links = [
 { href: "/admin/messages", label: "Messages", icon: "✉" },
  { href: "/admin/categories", label: "Categories", icon: "▤" },
  { href: "/admin/photos", label: "Photos", icon: "▣" },
  { href: "/admin/videos", label: "Videos", icon: "▥" },
  { href: "/admin/events", label: "Collections", icon: "◈" },
  { href: "/admin/hero-slides", label: "Hero Slides", icon: "◉" },
  
]

export default function AdminSidebar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  // Ferme le drawer quand on change de route (mobile)
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  // Bloque le scroll body quand le drawer est ouvert sur mobile
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  const isActive = (href: string) => {
    if (href === "/admin") return pathname === "/admin"
    return pathname.startsWith(href)
  }

  return (
    <>
      {/* Bouton hamburger (mobile) */}
      <button
        onClick={() => setOpen(true)}
        className="fixed top-4 left-4 z-50 flex h-10 w-10 items-center justify-center rounded-md bg-white shadow-md border border-neutral-200 lg:hidden"
        aria-label="Open menu"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
        </svg>
      </button>

      {/* Overlay (mobile) */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 z-50 h-full w-64 bg-white border-r border-neutral-200
          transform transition-transform duration-300 ease-in-out
          lg:translate-x-0
          ${open ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Header sidebar */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-neutral-200">
          <div className="font-serif text-lg tracking-tight">
            Tantely administration<span className="text-foreground/40">.</span>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="lg:hidden text-neutral-500 hover:text-neutral-900"
            aria-label="Close menu"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Nav */}
        <nav className="flex flex-col gap-1 p-3">
          {links.map((link) => {
            const active = isActive(link.href)
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`
                  group flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors
                  ${
                    active
                      ? "bg-neutral-900 text-white"
                      : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
                  }
                `}
              >
                <span
                  className={`
                    text-base transition-transform
                    ${active ? "text-white" : "text-neutral-400 group-hover:text-neutral-700"}
                    group-hover:scale-110
                  `}
                >
                  {link.icon}
                </span>
                <span>{link.label}</span>
              </Link>
            )
          })}
        </nav>

        {/* Footer sidebar */}
        <div className="absolute bottom-0 left-0 right-0 border-t border-neutral-200 p-3">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900"
          >
            <span className="text-base text-neutral-400">←</span>
            <span>Back to site</span>
          </Link>
        </div>
      </aside>
    </>
  )
}