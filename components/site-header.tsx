import Link from "next/link";
import Image from "next/image";
import { SiteNav } from "@/components/site-nav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 bg-background backdrop-blur-sm">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6">
      <Link
          href="/"
          aria-label="Tantely - Accueil"
          className="flex items-center"
        >
          <Image
            src="/logo.png"
            alt="Logo Tantely"
            width={150}
            height={60}
            priority
            className="h-12 w-auto object-contain"
          />
        </Link>
        <SiteNav />
      </div>
    </header>
  );
}
