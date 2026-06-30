import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PdfExplorer } from "@/components/pdf-explorer";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { documentosPage, ROUTES } from "@/lib/content";
import { getPdfDocuments, getSitemapStats } from "@/lib/data";

export const metadata: Metadata = {
  title: "Documentos PDF - SOCECOL",
  description: documentosPage.intro,
  openGraph: {
    title: "Documentos PDF - SOCECOL",
    description: documentosPage.intro,
    url: ROUTES.documentos,
  },
};

export default function DocumentosPage() {
  const documents = getPdfDocuments();
  const stats = getSitemapStats();

  return (
    <>
      <SiteHeader />

      <main>
        <section className="border-b border-socecol-sage/15 bg-socecol-sand/50">
          <div className="mx-auto max-w-6xl px-6 py-12 lg:py-16">
            <Button asChild variant="outline" size="sm" className="mb-8">
              <Link href={ROUTES.home}>
                <ArrowLeft className="h-4 w-4" />
                Volver al inicio
              </Link>
            </Button>

            <p className="text-sm font-semibold uppercase tracking-widest text-socecol-earth">
              {documentosPage.eyebrow}
            </p>
            <h1 className="mt-3 max-w-3xl font-serif text-4xl font-semibold text-socecol-forest sm:text-5xl">
              {documentosPage.title}
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-socecol-moss">
              Consulta actas de reuniones, materiales de congresos y documentos
              estatutarios extraídos del sitio institucional. Los datos
              provienen del inventario auditado ({stats.pdfUrls} URLs PDF en el
              sitemap).
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
          <PdfExplorer documents={documents} />
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
