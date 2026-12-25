import Image from "next/image";
import { FaInstagram, FaFacebookF } from "react-icons/fa";

export default function ContactSection() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 pb-4 pt-5">
      <div className="mx-auto grid w-full max-w-6xl items-stretch gap-10 md:grid-cols-2 md:gap-14">
        {/* GAUCHE : IMAGE */}
        <div className="relative aspect-[3/4] w-full overflow-hidden bg-neutral-100 md:aspect-auto">
          <Image
            src="/images/dj.jpg"
            alt="Le photographe"
            fill
            priority
            sizes="(max-width: 767px) 100vw, 50vw"
            className="object-cover object-center"
          />
        </div>

        {/* DROITE : CONTENU */}
        <div className="flex min-w-0 flex-col gap-5">
          {/* INTRODUCTION */}
          <div className="flex flex-col gap-2">
            <h1 className="font-serif leading-tight tracking-tight md:text-4xl lg:text-4xl">
              Get in touch<span className="text-foreground/40">.</span>
            </h1>

            <p className="w-full text-sm leading-7 text-foreground/60">
              Une idée, un projet ou simplement envie d&apos;échanger ?
              Je serais ravi de discuter avec vous et de donner vie
              à vos envies photographiques.
            </p>
          </div>

          {/* COORDONNÉES ET RÉSEAUX */}
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            {/* CONTACT */}
            <div className="flex flex-col gap-3">
              <p className="text-[10px] tracking-[0.2em] text-foreground/40">
                Je suis disponible via
              </p>

              <a
                href="tel:+261XXXXXXXXX"
                className="w-fit text-sm transition-opacity hover:opacity-50"
              >
                +261 XX XX XXX XX
              </a>

              <a
                href="mailto:contact@tantely.com"
                className="w-fit text-sm transition-opacity hover:opacity-50"
              >
                contact@tantely.com
              </a>
            </div>

            {/* SOCIAL MEDIA */}
            <div className="flex flex-col gap-3 sm:items-end">
              <p className="text-[10px] tracking-[0.2em] text-foreground/40">
                Suivez-moi sur
              </p>

              <div className="flex items-center gap-5">
                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="transition-opacity hover:opacity-50"
                >
                  <FaInstagram size={20} />
                </a>

                <a
                  href="https://www.facebook.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="transition-opacity hover:opacity-50"
                >
                  <FaFacebookF size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* SÉPARATEUR */}
          <div className="h-px w-full bg-foreground/15" />

          {/* FORMULAIRE */}
          <form className="flex w-full flex-col gap-4">
            {/* NAME */}
            <label className="flex flex-col gap-1">
              <span className="text-[10px] uppercase tracking-[0.18em] text-foreground/50">
                Nom
              </span>
              <input
                type="text"
                name="name"
                autoComplete="name"
                className="w-full border-b border-foreground/20 bg-transparent py-2 text-sm leading-6 outline-none transition-colors focus:border-foreground"
              />
            </label>

            {/* EMAIL */}
            <label className="flex flex-col gap-1">
              <span className="text-[10px] uppercase tracking-[0.18em] text-foreground/50">
                Email
              </span>
              <input
                type="email"
                name="email"
                autoComplete="email"
                className="w-full border-b border-foreground/20 bg-transparent py-2 text-sm leading-6 outline-none transition-colors focus:border-foreground"
              />
            </label>

            {/* PHONE */}
            <label className="flex flex-col gap-1">
              <span className="text-[10px] uppercase tracking-[0.18em] text-foreground/50">
                Téléphone
              </span>
              <input
                type="tel"
                name="phone"
                autoComplete="tel"
                className="w-full border-b border-foreground/20 bg-transparent py-2 text-sm leading-6 outline-none transition-colors focus:border-foreground"
              />
            </label>

            {/* MESSAGE */}
            <label className="flex flex-col gap-1">
              <span className="text-[10px] uppercase tracking-[0.18em] text-foreground/50">
                Message
              </span>
              <textarea
                name="message"
                rows={3}
                className="w-full resize-none border-b border-foreground/20 bg-transparent py-2 text-sm leading-6 outline-none transition-colors focus:border-foreground"
              />
            </label>

            {/* SUBMIT */}
            <div className="flex justify-end">
              <button
                type="submit"
                className="mt-2 w-fit bg-contrast px-8 py-3 text-[10px] uppercase tracking-[0.22em] text-foreground transition-opacity hover:opacity-70"
              >
                Envoyer ↗
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}