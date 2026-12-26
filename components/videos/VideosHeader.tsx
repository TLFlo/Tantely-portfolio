export default function VideosHeader() {
  return (
    <header className="mb-16 md:mb-24">
      <div className="mb-5 flex items-center justify-between">
        <p className="text-[10px] uppercase tracking-[0.25em] text-foreground/45">
          Portfolio / 02
        </p>
        <p className="text-[10px] uppercase tracking-[0.2em] text-foreground/45">
          Film & Motion
        </p>
      </div>

      <div className="border-t border-foreground/15 pt-8">
        <h1 className="font-serif text-[clamp(4rem,11vw,10rem)] leading-[0.82] tracking-[-0.065em]">
          Moving
          <br />
          <span className="italic">Stories.</span>
        </h1>

        <div className="mt-10 flex flex-col justify-between gap-6 border-b border-foreground/15 pb-8 md:flex-row md:items-end">
          <p className="max-w-md text-sm leading-7 text-foreground/60">
            Des histoires racontées en mouvement.
            Des instants capturés, des émotions préservées
            et des souvenirs qui prennent vie à travers l&apos;image.
          </p>
          <p className="text-[10px] uppercase tracking-[0.2em] text-foreground/45">
            Films · Événements · Créations
          </p>
        </div>
      </div>
    </header>
  )
}