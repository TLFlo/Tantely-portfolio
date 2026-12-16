import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected photography series.",
};

const series = [
  {
    title: "Portraits",
    year: "2025",
    note: "Studio and natural light studies.",
  },
  {
    title: "Landscapes",
    year: "2024",
    note: "Quiet terrain, long light.",
  },
  {
    title: "Editorial",
    year: "2024",
    note: "Commissioned stills and campaign frames.",
  },
  {
    title: "Personal",
    year: "2023",
    note: "Ongoing notes from the everyday.",
  },
];

export default function WorkPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 pb-24 pt-16">
      <header className="max-w-xl">
        <p className="text-[11px] uppercase tracking-[0.28em] text-foreground/50">
          Archive
        </p>
        <h1 className="mt-4 font-serif text-5xl tracking-tight md:text-6xl">
          Work
        </h1>
        <p className="mt-5 text-sm leading-7 text-foreground/70">
          Selected series. Images will live here once the gallery is connected.
        </p>
      </header>

      <ul className="mt-16 grid gap-10 md:grid-cols-2">
        {series.map((item) => (
          <li key={item.title}>
            <Link href="/work" className="group block">
              <div className="aspect-[3/2] bg-contrast" />
              <div className="mt-5 flex items-baseline justify-between gap-4">
                <h2 className="font-serif text-3xl tracking-tight">
                  {item.title}
                </h2>
                <span className="text-[11px] uppercase tracking-[0.18em] text-foreground/50">
                  {item.year}
                </span>
              </div>
              <p className="mt-2 text-sm text-foreground/60">{item.note}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
