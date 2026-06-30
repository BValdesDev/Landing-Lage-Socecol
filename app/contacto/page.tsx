import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SocialLinks } from "@/components/social-links";
import { Button } from "@/components/ui/button";
import { contacto, ROUTES } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contacto - SOCECOL",
  description:
    "Correo y canales de comunicación de la Sociedad de Ecología de Chile.",
  openGraph: {
    title: "Contacto - SOCECOL",
    description:
      "Correo y canales de comunicación de la Sociedad de Ecología de Chile.",
    url: ROUTES.contacto,
  },
};

export default function ContactoPage() {
  return (
    <>
      <SiteHeader />

      <main>
        <section className="border-b border-socecol-sage/15 bg-socecol-sand/50">
          <div className="mx-auto max-w-3xl px-6 py-12 lg:py-16">
            <Button asChild variant="outline" size="sm" className="mb-8">
              <Link href={ROUTES.home}>
                <ArrowLeft className="h-4 w-4" />
                Volver al inicio
              </Link>
            </Button>

            <p className="text-sm font-semibold uppercase tracking-widest text-socecol-earth">
              Comunicación institucional
            </p>
            <h1 className="mt-3 font-serif text-4xl font-semibold text-socecol-forest sm:text-5xl">
              Contacto
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-socecol-moss">
              Escríbenos para consultas sobre membresía, actividades científicas
              y comunicaciones de la sociedad.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-6 py-16 lg:py-20">
          <div className="rounded-2xl border border-socecol-sage/20 bg-white p-8 shadow-soft">
            <h2 className="font-serif text-xl font-semibold text-socecol-forest">
              Secretaría SOCECOL
            </h2>
            <a
              href={`mailto:${contacto.email}`}
              className="mt-4 inline-flex items-center gap-3 text-lg font-medium text-socecol-forest transition-colors hover:text-socecol-earth"
            >
              <Mail className="h-5 w-5 shrink-0 text-socecol-earth" />
              {contacto.email}
            </a>
            <div className="mt-8 border-t border-socecol-sage/15 pt-6">
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-socecol-earth">
                Redes sociales
              </p>
              <SocialLinks />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
