
"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/", label: "Accueil" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

const portfolioLinks = [
  { href: "/portfolio/images", label: "Photos", number: "01" },
  { href: "/portfolio/videos", label: "Vidéos", number: "02" },
] as const;

export function SiteNav() {
  const [portfolioOpen, setPortfolioOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav aria-label="Navigation principale" className="relative">

      {/* MENU DESKTOP : conservé */}
      <ul className="hidden md:flex items-center gap-8">

        <li>
          <Link
            href="/"
            className="text-[11px] uppercase tracking-[0.22em] text-foreground transition-opacity hover:opacity-60"
          >
            Accueil
          </Link>
        </li>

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
              if (event.key === "Escape") setPortfolioOpen(false);
            }}
            className="inline-flex items-center gap-2 text-[11px] leading-none uppercase tracking-[0.22em] text-foreground transition-opacity hover:opacity-60"
          >
            Portfolio
          </button>

          <div
            className={`absolute left-1/2 top-full z-50 w-64 -translate-x-1/2 pt-3 transition-all duration-300 ${
              portfolioOpen
                ? "visible translate-y-0 opacity-100"
                : "invisible -translate-y-2 opacity-0"
            }`}
          >
            <ul className="overflow-hidden  bg-[#eae8e3]/50 shadow-xl">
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

      {/* MENU MOBILE */}
      <div className="md:hidden">

        {/* Bouton burger à droite */}
       <div className="flex justify-end">
  <button
    type="button"
    aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
    aria-expanded={mobileOpen}
    onClick={() => setMobileOpen((open) => !open)}
    className="flex h-8 w-8 flex-col items-center justify-center gap-[5px]"
  >
    <span
      className={`h-[2.5px] w-5 rounded-full bg-foreground transition-all duration-300 ${
        mobileOpen ? "translate-y-[7.5px] rotate-45" : ""
      }`}
    />
    <span
      className={`h-[2.5px] w-5 rounded-full bg-foreground transition-all duration-300 ${
        mobileOpen ? "-translate-y-[7.5px] -rotate-45" : ""
      }`}
    />
  </button>
</div>

        {/* Panneau des menus */}
       <div
  className={`fixed right-0 top-[var(--header-height,80px)] z-50 w-[min(25vw,300px)] overflow-hidden bg-[#eae8e3]/40 shadow-xl transition-all duration-300 ${
    mobileOpen
      ? "visible translate-y-0 opacity-100"
      : "invisible -translate-y-3 opacity-0"
  }`}
>
        
<ul className="flex flex-col px-6 py-2">

  {/* Accueil */}
  <li>
    <Link
      href="/"
      onClick={() => setMobileOpen(false)}
    className="block font-bold py-2  text-[11px] uppercase tracking-[0.22em] text-[#282722] transition-all duration-300  hover:text-black hover:pr-5"

    >
      Accueil
    </Link>
  </li>

  {/* Portfolio */}
  <li className="border-t border-[#282722]/10">
    <button
      type="button"
      onClick={() => setPortfolioOpen((open) => !open)}
      aria-expanded={portfolioOpen}
      className="flex w-full items-center font-bold justify-between py-2  text-[11px] uppercase tracking-[0.22em] text-[#282722] transition-all duration-300  hover:text-black hover:pr-5"
    >
      Portfolio
    </button>

    <div
      className={`grid transition-all duration-300 ${
        portfolioOpen
          ? "grid-rows-[1fr] opacity-100"
          : "grid-rows-[0fr] opacity-0"
      }`}
    >
      <ul className="overflow-hidden">
        {portfolioLinks.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              onClick={() => {
                setMobileOpen(false);
                setPortfolioOpen(false);
              }}
              className="block font-bold py-2 pl-3 text-[10px] uppercase tracking-[0.18em] text-[#282722]/70 transition-all duration-300 "
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </li>

  {/* About */}
  <li className="border-t border-[#282722]/10">
    <Link
      href="/about"
      onClick={() => setMobileOpen(false)}
      className="block font-bold py-2  text-[11px] uppercase tracking-[0.22em] text-[#282722] transition-all duration-300  hover:text-black hover:pr-5"
    >
      About
    </Link>
  </li>

  {/* Contact */}
  <li className="border-t border-[#282722]/10">
    <Link
      href="/contact"
      onClick={() => setMobileOpen(false)}
      className="block font-bold py-2  text-[11px] uppercase tracking-[0.22em] text-[#282722] transition-all duration-300  hover:text-black hover:pr-5"
    >
      Contact
    </Link>
  </li>

</ul>

        </div>
      </div>
    </nav>
  );
}
