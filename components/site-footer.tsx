
import Image from "next/image";
import Link from "next/link";
import { FaInstagram, FaFacebookF } from "react-icons/fa";


const navigation = [
  { label: "Accueil", href: "/" },
  { label: "Photographie", href: "/portfolio/images" },
  { label: "Vidéos", href: "/portfolio/videos" },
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
    href: "https://web.facebook.com/tantely.maminiaina.andrianjafy",
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-foreground/10 ">
      <div className="mx-auto w-full max-w-7xl px-6 py-5 md:px-10 md:py-6">

        {/* Partie supérieure */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-6 md:grid-cols-4 md:gap-8">

          {/* Colonne 1 : Logo et signature */}
          <div className="flex flex-col items-start gap-2">
            <Link href="/" aria-label="Tantely - Accueil">
              <Image
                src="/logo.png"
                alt="Logo Tantely"
                width={160}
                height={80}
                className="h-10 w-auto object-contain"
              />
            </Link>

            <p className="max-w-[220px] font-serif text-lg leading-snug text-foreground/80">
              Des instants sincères,
              <br />
              des histoires en images.
            </p>

            <p className="text-[9px] uppercase tracking-[0.16em] text-foreground/50">
              Photographie · Art · Émotion
            </p>
          </div>

          {/* Colonne 2 : Navigation */}
          <div>
            <ul className="space-y-2">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-xs text-foreground/80 transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Colonne 3 : Réseaux sociaux et contact */}
          <div>
            <ul className="space-y-2">
              {socialLinks.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-foreground/80 transition-colors hover:text-foreground"
                  >
                    {social.label}
                  </a>
                </li>
              ))}

              <li className="pt-1 text-xs text-foreground/80">
                034 97 435 32
              </li>
            </ul>
          </div>

          {/* Colonne 4 : Appel à l'action */}
          <div className="flex flex-col items-start justify-start md:items-end">
            <Link
              href="/contact"
              className="group font-serif text-4xl leading-tight transition-opacity hover:opacity-60 sm:text-3xl lg:text-right xl:text-5xl"
            >
              Contactez-moi
            </Link>
          </div>
        </div>

        {/* Ligne inférieure */}
       <div className="mt-5 flex flex-col gap-2 border-t border-foreground/10 pt-3 sm:flex-row sm:items-center sm:justify-between">
  <p className="text-[9px] uppercase tracking-[0.16em] text-foreground/50">
    © 2026 Tantely — Tous droits réservés
  </p>

  <a
    href="mailto:louisefloridat@gmail.com"
    className="text-[9px] uppercase tracking-[0.16em] text-foreground/50 transition-colors duration-300 hover:text-[#DB9200]"
  >
    Site développé par <span className="font-semibold">Brik</span>
  </a>
</div>

      </div>
    </footer>
  );
}
