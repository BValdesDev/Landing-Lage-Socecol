import Link from "next/link";
import { SocecolLogo } from "@/components/socecol-logo";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/lib/content";

const NAV_LINKS = [
  { href: ROUTES.nosotros, label: "Quiénes somos" },
  { href: ROUTES.historia, label: "Historia" },
  { href: ROUTES.directiva, label: "Directiva" },
  { href: ROUTES.investigacion, label: "Líneas de investigación" },
  { href: ROUTES.documentos, label: "Documentos" },
  { href: ROUTES.contacto, label: "Contacto" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-socecol-sage/15 bg-socecol-cream/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <Link href="/" className="flex items-center gap-3">
          <SocecolLogo
            className="max-h-10 w-auto"
            width={120}
            height={52}
            priority
          />
        </Link>

        <nav className="hidden items-center gap-5 text-sm font-medium text-socecol-moss lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-socecol-forest"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Button asChild size="sm" className="hidden sm:inline-flex">
          <Link href={ROUTES.documentos}>Explorar archivos</Link>
        </Button>
      </div>
    </header>
  );
}
