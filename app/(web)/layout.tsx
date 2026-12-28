import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export default function WebLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-full flex flex-col">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <div className="mx-auto w-full max-w-7xl px-6 py-5 md:px-10 md:py-6" />
      <SiteFooter />
    </div>
  );
}