'use client'

import Image from "next/image";
import { FaInstagram, FaFacebookF } from "react-icons/fa";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function ContactSection() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    const form = e.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      phone: String(formData.get("phone") ?? "").trim() || null,
      message: String(formData.get("message") ?? "").trim(),
    };

    if (!payload.name || !payload.email || !payload.message) {
      setError("Merci de remplir les champs obligatoires.");
      setLoading(false);
      return;
    }

    const { error: insertError } = await supabase
      .from("messages")
      .insert(payload);

    setLoading(false);

    if (insertError) {
      setError("Une erreur est survenue. Merci de réessayer.");
      return;
    }

    setSuccess(true);
    form.reset();
  }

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
            <div className="flex flex-col gap-3">
              <p className="text-[10px] tracking-[0.2em] text-foreground/40">
                Je suis disponible via
              </p>

              <a
                href="tel:+261349743532"
                className="w-fit text-sm transition-opacity hover:opacity-50"
              >
                +261 34 97 435 32
              </a>

              <a
                href="mailto:andrianjafyt27@gmail.com"
                className="w-fit text-sm transition-opacity hover:opacity-50"
              >
                andrianjafyt27@gmail.com
              </a>
            </div>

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
                  href="https://web.facebook.com/tantely.maminiaina.andrianjafy"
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

          <div className="h-px w-full bg-foreground/15" />

          {/* FORMULAIRE */}
          <form onSubmit={handleSubmit} className="flex w-full flex-col gap-4">
            {/* NAME */}
            <label className="flex flex-col gap-1">
              <span className="text-[10px] uppercase tracking-[0.18em] text-foreground/50">
                Nom
              </span>
              <input
                type="text"
                name="name"
                autoComplete="name"
                required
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
                required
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
                required
                className="w-full resize-none border-b border-foreground/20 bg-transparent py-2 text-sm leading-6 outline-none transition-colors focus:border-foreground"
              />
            </label>

            {/* Messages d'état */}
            {error && <p className="text-xs text-red-500">{error}</p>}
            {success && (
              <p className="text-xs text-green-600">
                Merci, votre message a bien été envoyé.
              </p>
            )}

            {/* SUBMIT */}
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={loading}
                className="mt-2 w-fit bg-contrast px-8 py-3 text-[10px] uppercase tracking-[0.22em] text-foreground transition-opacity hover:opacity-70 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {loading ? "Envoi…" : "Envoyer ↗"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}