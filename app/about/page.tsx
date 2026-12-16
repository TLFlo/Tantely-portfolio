import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description: "About Tantely.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto grid w-full max-w-6xl gap-16 px-6 pb-24 pt-16 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
      <header>
        <p className="text-[11px] uppercase tracking-[0.28em] text-foreground/50">
          Profile
        </p>
        <h1 className="mt-4 font-serif text-5xl tracking-tight md:text-6xl">
          About
        </h1>
      </header>

      <div className="max-w-xl space-y-6 pt-2 text-sm leading-7 text-foreground/80 md:pt-14">
        <p>
          Tantely is a photographer working across portrait, landscape, and
          editorial commissions. The practice is unhurried: careful light,
          considered composition, and images that can sit quietly on their own.
        </p>
        <p>
          Available for studio sessions, location work, and longer editorial
          collaborations.
        </p>
        <Link
          href="/contact"
          className="inline-flex text-[11px] uppercase tracking-[0.22em] text-foreground underline decoration-contrast decoration-2 underline-offset-8"
        >
          Get in touch
        </Link>
      </div>
    </div>
  );
}
