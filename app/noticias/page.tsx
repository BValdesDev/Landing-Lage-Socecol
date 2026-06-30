import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ArticleArchive } from "@/components/article-archive";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/lib/content";
import { getArticleCards } from "@/lib/data";

export const metadata: Metadata = {
  title: "Noticias y archivo - SOCECOL",
  description:
    "Archivo de noticias, declaraciones y publicaciones de la Sociedad de Ecología de Chile.",
};

export default function NoticiasPage() {
  const articles = getArticleCards();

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
              Archivo digital
            </p>
            <h1 className="mt-3 max-w-3xl font-serif text-4xl font-semibold text-socecol-forest sm:text-5xl">
              Noticias y publicaciones
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-socecol-moss">
              {articles.length} artículos extraídos del archivo institucional:
              noticias, declaraciones, reuniones anuales y comunicados.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
          <ArticleArchive articles={articles} />
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
