import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Mail, User } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { contacto, directiva, ROUTES, type DirectivaMiembro } from "@/lib/content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Directiva 2025-2026 - SOCECOL",
  description:
    "Comité Directivo de la Sociedad de Ecología de Chile para el período 2025-2026. Presidente, vicepresidente, secretaría y directores.",
  openGraph: {
    title: "Directiva 2025-2026 - SOCECOL",
    description:
      "Conoce al Comité Directivo de SOCECOL: ecólogos de universidades e institutos de Chile y el extranjero.",
    url: ROUTES.directiva,
  },
};

function MiembroCard({
  miembro,
  destacado = false,
}: {
  miembro: DirectivaMiembro;
  destacado?: boolean;
}) {
  return (
    <Card
      id={miembro.id}
      className={
        destacado
          ? "scroll-mt-24 overflow-hidden border-socecol-sage/25 shadow-card"
          : "scroll-mt-24 overflow-hidden transition-all hover:-translate-y-0.5 hover:shadow-card"
      }
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-socecol-sand">
        <Image
          src={miembro.imagen}
          alt={`Fotografía de ${miembro.nombre}`}
          fill
          className="object-cover object-top"
          sizes={
            destacado
              ? "(max-width: 768px) 100vw, 33vw"
              : "(max-width: 768px) 100vw, 25vw"
          }
        />
      </div>
      <CardHeader className="space-y-3 pb-3">
        <Badge
          variant={
            miembro.tier === "principal"
              ? "default"
              : miembro.tier === "consejo"
                ? "secondary"
                : "outline"
          }
        >
          {miembro.cargo}
        </Badge>
        <CardTitle className="text-xl text-socecol-forest">
          {miembro.nombre}
        </CardTitle>
        <CardDescription className="text-sm font-medium text-socecol-earth">
          {miembro.institucion}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm leading-relaxed text-socecol-moss">{miembro.bio}</p>
        {miembro.email ? (
          <Button asChild variant="outline" size="sm">
            <a href={`mailto:${miembro.email}`}>
              <Mail className="h-3.5 w-3.5" />
              Contactar
            </a>
          </Button>
        ) : null}
      </CardContent>
    </Card>
  );
}

export default function DirectivaPage() {
  return (
    <>
      <SiteHeader />

      <main>
        <section className="border-b border-socecol-sage/15 bg-hero-gradient text-white">
          <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
            <Button
              asChild
              variant="outline"
              size="sm"
              className="mb-8 border-white/30 bg-transparent text-white hover:bg-white/10"
            >
              <Link href={ROUTES.home}>
                <ArrowLeft className="h-4 w-4" />
                Volver al inicio
              </Link>
            </Button>

            <p className="text-sm font-semibold uppercase tracking-widest text-socecol-gold">
              Gobierno corporativo
            </p>
            <h1 className="mt-3 max-w-3xl font-serif text-4xl font-semibold leading-tight sm:text-5xl">
              Directiva {directiva.periodo}
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/85">
              {directiva.intro}
            </p>
            <p className="mt-6 flex items-center gap-2 text-sm text-white/70">
              <Mail className="h-4 w-4 text-socecol-gold" />
              Secretaría SOCECOL:{" "}
              <a
                href={`mailto:${contacto.email}`}
                className="underline-offset-4 hover:underline"
              >
                {contacto.email}
              </a>
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
          <div className="mb-10 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-socecol-forest text-white">
              <User className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-serif text-2xl font-semibold text-socecol-forest">
                Cargos principales
              </h2>
              <p className="text-sm text-socecol-moss">
                Presidente y vicepresidente del período vigente
              </p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {directiva.principales.map((miembro) => (
              <MiembroCard key={miembro.id} miembro={miembro} destacado />
            ))}
          </div>
        </section>

        <section className="border-y border-socecol-sage/15 bg-socecol-sand/40 py-16 lg:py-20">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mb-10">
              <h2 className="font-serif text-2xl font-semibold text-socecol-forest">
                Consejo directivo
              </h2>
              <p className="mt-2 text-sm text-socecol-moss">
                Presidente anterior y secretaría del directorio
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {directiva.consejo.map((miembro) => (
                <MiembroCard key={miembro.id} miembro={miembro} />
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
          <div className="mb-10">
            <h2 className="font-serif text-2xl font-semibold text-socecol-forest">
              Directores y directoras
            </h2>
            <p className="mt-2 text-sm text-socecol-moss">
              {directiva.directores.length} integrantes del directorio ampliado
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {directiva.directores.map((miembro) => (
              <MiembroCard key={miembro.id} miembro={miembro} />
            ))}
          </div>

          <p className="mt-12 rounded-xl border border-socecol-sage/20 bg-socecol-cream/80 p-5 text-sm leading-relaxed text-socecol-moss">
            El directorio se renueva cada dos años por votación de socios,
            conforme a los estatutos de SOCECOL. Contenido migrado desde la
            auditoría de contenido institucional. No se registró cargo de
            Tesorero en el período 2025-2026 en la captura disponible.
          </p>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
