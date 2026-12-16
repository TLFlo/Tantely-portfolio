"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/", label: "Accueil" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

const portfolioLinks = [
  { href: "/portfolio/images", label: "Photographie" },
  { href: "/portfolio/videos", label: "Vidéos" },
] as const;

export function SiteNav() {
  const [portfolioOpen, setPortfolioOpen] = useState(false);

  return (
    <nav aria-label="Navigation principale">
      <ul className="flex items-center gap-8">
        {/* Portfolio dropdown */}
        <li
          className="relative"
          onMouseEnter={() => setPortfolioOpen(true)}
          onMouseLeave={() => setPortfolioOpen(false)}
        >
          <button
            type="button"
            aria-expanded={portfolioOpen}
            aria-haspopup="true"
            onClick={() => setPortfolioOpen((open) => !open)}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                setPortfolioOpen(false);
              }
            }}
            className="  gap-2 text-[11px] uppercase tracking-[0.22em] text-foreground transition-colors hover:opacity-90"
          >
            Portfolio
           
          </button>

          {/* Dropdown menu */}
          <div
            className={`absolute left-0 top-full z-50 w-48 pt-4 transition-all duration-200 ${
              portfolioOpen
                ? "visible translate-y-0 opacity-100"
                : "invisible -translate-y-2 opacity-0"
            }`}
          >
            <ul className="border border-foreground/10 bg-background p-2 shadow-lg">
              {portfolioLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setPortfolioOpen(false)}
                    className="block px-4 py-3 text-[11px] uppercase tracking-[0.16em] text-foreground/70 transition-colors hover:bg-foreground/5 hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </li>

        {/* Other navigation links */}
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-[11px] uppercase tracking-[0.22em] text-foreground transition-colors hover:opacity-70"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}