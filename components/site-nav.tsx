
"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/", label: "Accueil" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

const portfolioLinks = [
  { href: "/portfolio/images", label: "Photographie", number: "01" },
  { href: "/portfolio/videos", label: "Vidéos", number: "02" },
] as const;

export function SiteNav() {
  const [portfolioOpen, setPortfolioOpen] = useState(false);

  return (
    <nav aria-label="Navigation principale">
      <ul className="flex items-center gap-8">
        {/* Accueil */}
        <li>
          <Link
            href="/"
            className="text-[11px] uppercase tracking-[0.22em] text-foreground transition-opacity hover:opacity-60"
          >
            Accueil
          </Link>
        </li>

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
  className="inline-flex items-center gap-2 text-[11px] leading-none uppercase tracking-[0.22em] text-foreground transition-opacity hover:opacity-60"
>
  Portfolio
</button>

          {/* Dropdown */}
          <div
            className={`absolute left-1/2 top-full z-50 w-64 -translate-x-1/2 pt-3 transition-all duration-300 ${
              portfolioOpen
                ? "visible translate-y-0 opacity-100"
                : "invisible -translate-y-2 opacity-0"
            }`}
          >
            <ul className="overflow-hidden border border-[#282722]/10 bg-[#eae8e3]  shadow-xl">
             

              {portfolioLinks.map((link) => (
                <li key={link.href}>
                <Link
  href={link.href}
  onClick={() => setPortfolioOpen(false)}
  className="group/item flex w-full items-center justify-between px-5 py-4 text-[#282722] transition-all duration-300 hover:bg-[#282722] hover:text-[#eae8e3]"
>
  <span className="text-[11px] font-normal uppercase tracking-[0.16em] transition-all duration-300 group-hover/item:scale-[1.06] group-hover/item:font-semibold group-hover/item:tracking-[0.19em]">
    {link.label}
  </span>


</Link>
                </li>
              ))}
            </ul>
          </div>
        </li>

        {/* About et Contact */}
        {links.slice(1).map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-[11px] uppercase tracking-[0.22em] text-foreground transition-opacity hover:opacity-60"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
