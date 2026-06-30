import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Calendar, Users } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { directiva, historia, ROUTES } from "@/lib/content";

export const metadata: Metadata = {
  title: "Historia - SOCECOL",
  description: historia.subtitle,
  openGraph: {
    title: "Historia - SOCECOL",
    description: historia.subtitle,
    url: ROUTES.historia,
    images: [{ url: historia.bannerImage, alt: "Banner institucional SOCECOL" }],
  },
};

export default function HistoriaPage() {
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
              Quiénes somos
            </p>
            <h1 className="mt-3 max-w-3xl font-serif text-4xl font-semibold text-socecol-forest sm:text-5xl">
              {historia.title}
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-socecol-moss">
              {historia.subtitle}
            </p>
          </div>

          <div className="mx-auto max-w-6xl px-6 pb-12">
            <div className="overflow-hidden rounded-2xl border border-socecol-sage/20 shadow-card">
              <Image
                src={historia.bannerImage}
                alt="Banner institucional de la Sociedad de Ecología de Chile"
                width={1111}
                height={138}
                className="h-auto w-full object-cover"
                priority
              />
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-6 py-16 lg:py-20">
          <article className="space-y-8">
            {historia.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={`text-justify hyphens-auto text-lg leading-relaxed text-socecol-moss ${
                  index === 0
                    ? "first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:text-socecol-forest"
                    : ""
                }`}
              >
                {paragraph}
              </p>
            ))}
          </article>
        </section>

        <section className="border-y border-socecol-sage/15 bg-white py-16 lg:py-20">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mb-12 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-socecol-forest text-white">
                <Calendar className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-serif text-2xl font-semibold text-socecol-forest">
                  Hitos institucionales
                </h2>
                <p className="text-sm text-socecol-moss">
                  Línea de tiempo extraída del contenido auditado
                </p>
              </div>
            </div>

            <ol className="relative space-y-8 border-l-2 border-socecol-sage/30 pl-8">
              {historia.timeline.map((hit) => (
                <li key={hit.year} className="relative">
                  <span className="absolute -left-[2.45rem] flex h-8 w-8 items-center justify-center rounded-full bg-socecol-forest text-xs font-bold text-white">
                    {hit.year === "Hoy" ? "•" : hit.year.slice(2)}
                  </span>
                  <div className="rounded-xl border border-socecol-sage/20 bg-socecol-cream/50 p-6 shadow-soft">
                    <p className="text-sm font-semibold uppercase tracking-widest text-socecol-earth">
                      {hit.year}
                    </p>
                    <h3 className="mt-1 font-serif text-xl font-semibold text-socecol-forest">
                      {hit.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-socecol-moss">
                      {hit.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
          <div className="grid gap-8 lg:grid-cols-2">
            <article className="rounded-2xl border border-socecol-sage/20 bg-socecol-sand/40 p-8 shadow-soft">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-socecol-forest text-white">
                <Users className="h-5 w-5" />
              </div>
              <h2 className="font-serif text-xl font-semibold text-socecol-forest">
                Estructura del directorio
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-socecol-moss">
                {historia.estructuraDirectorio}
              </p>
            </article>

            <article className="flex flex-col justify-between rounded-2xl border border-socecol-sage/20 bg-white p-8 shadow-soft">
              <div>
                <h2 className="font-serif text-xl font-semibold text-socecol-forest">
                  Directiva vigente
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-socecol-moss">
                  Período {directiva.periodo}: {directiva.presidente.nombre},{" "}
                  {directiva.presidente.cargo}, y {directiva.vicepresidente.nombre},{" "}
                  {directiva.vicepresidente.cargo}.
                </p>
              </div>
              <Button asChild className="mt-6 w-fit">
                <Link href={ROUTES.directiva}>
                  Ver directiva completa
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </article>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
