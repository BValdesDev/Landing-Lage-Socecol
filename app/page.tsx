import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  FlaskConical,
  Leaf,
  Microscope,
  Users,
  Waves,
} from "lucide-react";
import { PdfExplorer } from "@/components/pdf-explorer";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SocecolLogo } from "@/components/socecol-logo";
import { Button } from "@/components/ui/button";
import {
  directiva,
  historia,
  lineasInvestigacion,
  misionVision,
  ROUTES,
  SITE,
} from "@/lib/content";
import { getPdfDocuments, getSitemapStats } from "@/lib/data";

export const metadata: Metadata = {
  title: SITE.name,
  description: SITE.description,
  openGraph: {
    title: SITE.name,
    description: SITE.description,
    url: SITE.url,
    images: [{ url: SITE.logoPath, alt: "Logo SOCECOL" }],
  },
};

const LINEA_ICONS = [
  Microscope,
  Leaf,
  BookOpen,
  FlaskConical,
  Waves,
  Users,
] as const;

export default function HomePage() {
  const documents = getPdfDocuments();
  const stats = getSitemapStats();

  return (
    <>
      <SiteHeader />

      <main>
        <section className="relative isolate overflow-hidden text-white">
          <Image
            src="/hero-bg.jpg"
            alt=""
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
            aria-hidden
          />
          <div className="absolute inset-0 bg-socecol-forest/75" />
          <div className="absolute inset-0 bg-black/25" />
          <div className="absolute inset-0 bg-accent-gradient opacity-30" />
          <div className="absolute -right-24 top-12 h-72 w-72 rounded-full bg-socecol-gold/10 blur-3xl" />
          <div className="absolute -left-16 bottom-0 h-64 w-64 rounded-full bg-socecol-sage/10 blur-3xl" />

          <div className="relative z-10 mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-2 lg:items-center lg:py-28">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-sm backdrop-blur-sm">
                <Leaf className="h-4 w-4 text-socecol-gold" />
                Ciencia ecológica desde 1978
              </div>

              <div className="space-y-4">
                <h1 className="font-serif text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                  Sociedad de Ecología de Chile
                </h1>
                <p className="max-w-xl text-lg leading-relaxed text-white/85">
                  {misionVision.mision}
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  className="bg-white text-socecol-forest hover:bg-socecol-cream"
                >
                  <a href="#documentos">
                    Ver documentos
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-white/30 bg-transparent text-white hover:bg-white/10"
                >
                  <a href="#nosotros">Conocer la sociedad</a>
                </Button>
              </div>

              <dl className="grid grid-cols-3 gap-4 border-t border-white/15 pt-8">
                <div>
                  <dt className="text-xs uppercase tracking-wide text-white/60">
                    Socios
                  </dt>
                  <dd className="mt-1 text-2xl font-semibold">+200</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wide text-white/60">
                    Documentos PDF
                  </dt>
                  <dd className="mt-1 text-2xl font-semibold">
                    {stats.localPdfs}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wide text-white/60">
                    Desde
                  </dt>
                  <dd className="mt-1 text-2xl font-semibold">1978</dd>
                </div>
              </dl>
            </div>

            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              <div className="rounded-2xl border border-white/15 bg-white/10 p-6 shadow-card backdrop-blur-sm">
                <div className="mb-6 flex items-center justify-center rounded-xl bg-white/95 p-8">
                  <SocecolLogo
                    className="max-w-[260px]"
                    width={280}
                    height={120}
                    priority
                  />
                </div>
                <ul className="space-y-4 text-sm text-white/90">
                  <li className="flex items-start gap-3">
                    <Users className="mt-0.5 h-4 w-4 shrink-0 text-socecol-gold" />
                    Más de 200 socios ecólogos del ámbito académico, público y
                    privado, nacional e internacional.
                  </li>
                  <li className="flex items-start gap-3">
                    <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-socecol-gold" />
                    {misionVision.vision}
                  </li>
                  <li className="flex items-start gap-3">
                    <Leaf className="mt-0.5 h-4 w-4 shrink-0 text-socecol-gold" />
                    Directiva {directiva.periodo}: {directiva.presidente.nombre},{" "}
                    {directiva.presidente.cargo}.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="nosotros" className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
            <div className="space-y-6">
              <p className="text-sm font-semibold uppercase tracking-widest text-socecol-earth">
                Quiénes somos
              </p>
              <h2 className="font-serif text-3xl font-semibold text-socecol-forest sm:text-4xl">
                Historia, misión y comunidad científica
              </h2>

              <div className="overflow-hidden rounded-xl border border-socecol-sage/20 shadow-soft">
                <Image
                  src={historia.bannerImage}
                  alt="Banner institucional SOCECOL"
                  width={1111}
                  height={138}
                  className="h-auto w-full object-cover"
                />
              </div>

              <div className="space-y-4 text-base leading-relaxed text-socecol-moss">
                {historia.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <Button asChild variant="secondary">
                  <Link href={ROUTES.historia}>
                    Historia completa
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href={ROUTES.directiva}>Directiva {directiva.periodo}</Link>
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              <article className="rounded-xl border border-socecol-sage/20 bg-white p-6 shadow-soft">
                <h3 className="mb-3 font-semibold text-socecol-forest">
                  Misión
                </h3>
                <p className="text-sm leading-relaxed text-socecol-moss">
                  {misionVision.mision}
                </p>
              </article>

              <article className="rounded-xl border border-socecol-sage/20 bg-white p-6 shadow-soft">
                <h3 className="mb-3 font-semibold text-socecol-forest">
                  Visión
                </h3>
                <p className="text-sm leading-relaxed text-socecol-moss">
                  {misionVision.vision}
                </p>
              </article>

              <article className="rounded-xl border border-socecol-sage/20 bg-white p-6 shadow-soft">
                <h3 className="mb-3 font-semibold text-socecol-forest">
                  Metas futuras
                </h3>
                <p className="text-sm leading-relaxed text-socecol-moss">
                  {misionVision.metasFuturas}
                </p>
              </article>

              <article className="rounded-xl border border-socecol-sage/20 bg-socecol-sand/60 p-6 shadow-soft">
                <h3 className="mb-3 font-semibold text-socecol-forest">
                  Directiva vigente ({directiva.periodo})
                </h3>
                <p className="mb-4 text-sm text-socecol-moss">
                  {directiva.intro}
                </p>
                <ul className="space-y-2 text-sm text-socecol-forest">
                  <li>
                    <strong>{directiva.presidente.nombre}</strong> —{" "}
                    {directiva.presidente.cargo}
                  </li>
                  <li>
                    <strong>{directiva.vicepresidente.nombre}</strong> —{" "}
                    {directiva.vicepresidente.cargo}
                  </li>
                </ul>
              </article>

              <article className="rounded-xl border border-socecol-sage/20 bg-white p-6 shadow-soft">
                <h3 className="mb-3 font-semibold text-socecol-forest">
                  Financiamiento
                </h3>
                <ol className="list-decimal space-y-1 pl-5 text-sm leading-relaxed text-socecol-moss">
                  {misionVision.financiamiento.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ol>
              </article>
            </div>
          </div>
        </section>

        <section
          id="investigacion"
          className="border-y border-socecol-sage/15 bg-white py-20 lg:py-28"
        >
          <div className="mx-auto max-w-6xl px-6">
            <div className="mb-12 max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-widest text-socecol-earth">
                Ámbitos científicos
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-socecol-forest sm:text-4xl">
                Líneas de investigación
              </h2>
              <p className="mt-4 text-base leading-relaxed text-socecol-moss">
                Temáticas extraídas del contenido institucional auditado en{" "}
                <em>Misión y Visión</em>, <em>Historia</em> y los perfiles de la{" "}
                <em>Directiva {directiva.periodo}</em>. Reflejan el alcance de la
                ciencia ecológica que SOCECOL promueve en Chile y Latinoamérica.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {lineasInvestigacion.map((linea, index) => {
                const Icon = LINEA_ICONS[index] ?? Microscope;
                return (
                  <article
                    key={linea.title}
                    className="group rounded-xl border border-socecol-sage/20 bg-socecol-cream/50 p-6 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-card"
                  >
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-socecol-forest text-white transition-colors group-hover:bg-socecol-forest-light">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mb-2 font-semibold text-socecol-forest">
                      {linea.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-socecol-moss">
                      {linea.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section
          id="documentos"
          className="border-b border-socecol-sage/15 bg-socecol-sand/50 py-20 lg:py-28"
        >
          <div className="mx-auto max-w-6xl px-6">
            <div className="mb-12 max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-widest text-socecol-earth">
                Archivo digital
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-socecol-forest sm:text-4xl">
                Explorador de documentos PDF
              </h2>
              <p className="mt-4 text-base leading-relaxed text-socecol-moss">
                Consulta actas de reuniones, materiales de congresos y
                documentos estatutarios extraídos del sitio institucional. Los
                datos provienen del inventario auditado ({stats.pdfUrls} URLs
                PDF en el sitemap).
              </p>
            </div>

            <PdfExplorer documents={documents} />
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
