
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "À propos | Tantely Andrianajafy",
  description: "Découvrez l'univers de Tantely Andrianajafy, photographe et vidéaste.",
};

export default function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-[1440px] px-12 pb-2 pt-3 sm:px-8 md:px-12 md:pt-6 mb-8">

      {/* GRAND TITRE */}
      <header className="mb-4 md:mb-6">
        <div className="flex flex-col items-center text-center">


          <h2 className="font-serif text-[clamp(2.8rem,7vw,6.5rem)] leading-[0.88] tracking-[-0.055em]">
            Tantely
            <br className="sm:hidden" />
            <span className="sm:ml-3">Andrianajafy.</span>
          </h2>

          <p className="mt-5 max-w-md text-sm leading-7 tracking-wide text-foreground/55 md:text-base">
            Photographe & vidéaste indépendant

          </p>
        </div>

        <div className=" flex items-center justify-center gap-4 border-b border-foreground/15 pb-4">

        </div>
      </header>

      {/* COLLAGE */}
<div className="grid items-stretch gap-5 md:grid-cols-[0.85fr_1.2fr_0.85fr]">

        {/* CARTE PHOTOGRAPHE */}
        <article className="group flex min-h-[340px] flex-col justify-between bg-[#eae8e3] p-5 text-[#282722] sm:p-8 md:my-12 md:min-h-0 lg:p-10">
         <div className="space-y-5">
  <div>
    <h2 className="font-serif text-2xl leading-[0.95] tracking-tight sm:text-xl lg:text-3xl">
      Photographie
      <span className="italic">.</span>
    </h2>
  </div>

  <p className="max-w-xs text-sm leading-7 text-[#282722]/65">
    La photographie est pour moi une manière de raconter
    le monde. Je cherche la lumière, les détails et les
    émotions qui rendent chaque instant unique.
  </p>

  <Link
    href="/portfolio/images"
    className="group/link flex items-center justify-between border-t border-[#282722]/20 pt-4"
  >
    <span className="text-[10px] uppercase tracking-[0.18em]">
      Portrait · Événement · Art
    </span>
    <span className="text-lg transition-transform group-hover/link:translate-x-1">
      ↗
    </span>
  </Link>
</div>
        </article>

        {/* CARTE IMAGE CENTRALE */}
        <article className="relative min-h-[480px] overflow-hidden bg-neutral-200 sm:min-h-[600px] md:min-h-[680px]">
          <Image
            src="/images/dj.jpg"
            alt="Portrait de Tantely Andrianajafy"
            fill
            priority
            sizes="(max-width: 767px) 100vw, 40vw"
            className="object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
          />

 
        </article>

        {/* CARTE VIDÉASTE */}
      <article className="group flex min-h-[340px] flex-col justify-between bg-[#eae8e3] p-5 text-[#282722] sm:p-8 md:my-12 md:min-h-0 lg:p-10"> 
            <div className="space-y-5">
    <div>
      <h2 className="font-serif text-2xl leading-[0.95] tracking-tight sm:text-xl lg:text-3xl">
        Vidéo
        <span className="italic">.</span>
      </h2>
    </div>

    <p className="max-w-xs text-sm leading-7 text-[#282722]/65">
      À travers la vidéo, je donne du mouvement aux histoires.
      Chaque plan, chaque transition et chaque ambiance
      contribuent à créer une expérience visuelle.
    </p>

    <Link
      href="/portfolio/videos"
      className="group/link flex items-center justify-between border-t border-[#282722]/20 pt-4"
    >
      <span className="text-[10px] uppercase tracking-[0.18em]">
        Film · Storytelling · Création
      </span>
      <span className="text-lg transition-transform group-hover/link:translate-x-1">
        ↗
      </span>
    </Link>
  </div>
        </article>

      </div>

   
    </main>
  );
}
