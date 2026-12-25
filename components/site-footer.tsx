import Image from "next/image";
import Link from "next/link";

const navigation = [
  { label: "Accueil", href: "/" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "À propos", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/",
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-foreground/10">
      <div className="mx-auto w-full max-w-7xl px-6 py-8 md:px-10 md:py-10">
        {/* Partie supérieure */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {/* Colonne 1 : Logo et signature */}
          <div className="flex flex-col items-start gap-5">
            <Link href="/" aria-label="Tantely - Accueil">
              <Image
                src="/logo.png"
                alt="Logo Tantely"
                width={160}
                height={80}
                className="h-14 w-auto object-contain"
              />
            </Link>

            <p className="max-w-[220px] font-serif text-xl leading-relaxed text-foreground/80">
              Des instants sincères,
              <br />
              des histoires en images.
            </p>

            <p className="text-[10px] uppercase tracking-[0.2em] text-foreground/50">
              Photographie · Art · Émotion
            </p>
          </div>

          {/* Colonne 2 : Navigation */}
          <div>
            <h2 className="mb-6 text-[10px] font-medium uppercase tracking-[0.2em] text-foreground/50">
              Navigation
            </h2>

            <ul className="space-y-4">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-foreground/80 transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Colonne 3 : Réseaux sociaux et contact */}
          <div>
            <h2 className="mb-6 text-[10px] font-medium uppercase tracking-[0.2em] text-foreground/50">
              Me retrouver
            </h2>

            <ul className="space-y-4">
              {socialLinks.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-foreground/80 transition-colors hover:text-foreground"
                  >
                    {social.label}
                  </a>
                </li>
              ))}

              <li>
                <Link
                  href="/contact"
                  className="text-sm text-foreground/80 transition-colors hover:text-foreground"
                >
                  Me contacter
                </Link>
              </li>
              <li> 034 97 435 32</li>
            </ul>

          </div>

          {/* Colonne 4 : Grand appel à l'action */}
          <div className="flex flex-col items-start lg:items-end">
            <p className="mb-5 text-[10px] uppercase tracking-[0.2em] text-foreground/50 lg:text-right">
              Un projet en tête ?
            </p>

            <Link
              href="/contact"
              className="group flex items-center gap-3 font-serif text-4xl leading-tight transition-opacity hover:opacity-60 sm:text-5xl lg:text-right xl:text-6xl"
            >
              <span>Contactez-moi</span>

            </Link>

          </div>
        </div>

        {/* Ligne inférieure */}
        <div className="mt-8 flex flex-col gap-3 border-t border-foreground/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
       <p className="text-[10px] uppercase tracking-[0.16em] text-foreground/50">
            © 2026 Tantely — Tous droits réservés
          </p>

        
        </div>
      </div>
    </footer>
  );
}