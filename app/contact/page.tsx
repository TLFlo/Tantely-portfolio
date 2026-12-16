import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Inquiries and commissions.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto grid w-full max-w-6xl gap-16 px-6 pb-24 pt-16 md:grid-cols-2">
      <header>
        <p className="text-[11px] uppercase tracking-[0.28em] text-foreground/50">
          Inquiries
        </p>
        <h1 className="mt-4 font-serif text-5xl tracking-tight md:text-6xl">
          Contact
        </h1>
        <p className="mt-6 max-w-sm text-sm leading-7 text-foreground/70">
          For commissions, prints, and collaborations. This form is a scaffold
          and is not sending mail yet.
        </p>
      </header>

      <form className="flex max-w-md flex-col gap-6 pt-2 md:pt-14">
        <label className="flex flex-col gap-2">
          <span className="text-[11px] uppercase tracking-[0.18em] text-foreground/50">
            Name
          </span>
          <input
            type="text"
            name="name"
            autoComplete="name"
            className="border-b border-foreground/20 bg-transparent py-2 text-sm outline-none transition-colors focus:border-foreground"
          />
        </label>
        <label className="flex flex-col gap-2">
          <span className="text-[11px] uppercase tracking-[0.18em] text-foreground/50">
            Email
          </span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            className="border-b border-foreground/20 bg-transparent py-2 text-sm outline-none transition-colors focus:border-foreground"
          />
        </label>
        <label className="flex flex-col gap-2">
          <span className="text-[11px] uppercase tracking-[0.18em] text-foreground/50">
            Message
          </span>
          <textarea
            name="message"
            rows={5}
            className="resize-none border-b border-foreground/20 bg-transparent py-2 text-sm outline-none transition-colors focus:border-foreground"
          />
        </label>
        <button
          type="button"
          className="mt-4 w-fit bg-contrast px-6 py-3 text-[11px] uppercase tracking-[0.22em] text-foreground"
        >
          Send
        </button>
      </form>
    </div>
  );
}
