import Image from "next/image";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background">
      {/* Logo */}
      <div className="relative h-20 w-20 sm:h-24 sm:w-24">
        <Image
          src="/logo.png"
          alt="Tantely"
          fill
          priority
          sizes="96px"
          className="object-contain"
        />
      </div>

      {/* Trait horizontal animé */}
      <div className="mt-8 h-[2px] w-40 overflow-hidden bg-foreground/10 sm:w-56">
        <div className="h-full w-1/2 animate-loading-bar bg-foreground" />
      </div>
    </div>
  );
}