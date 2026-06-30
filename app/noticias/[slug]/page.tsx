import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, FileText } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/lib/content";
import { getArchiveArticles, getArticleBySlug } from "@/lib/data";

interface PageProps {
  params: Promise<{ slug: string }>;
}

/**
 * Evita la imagen duplicada: cuando el cuerpo raspado (content.html) arranca con
 * la misma imagen destacada que ya se pinta como hero (main_image_url), se quita
 * esa primera <img> y el wrapper vacío que queda, para que el texto comience fluido.
 *
 * En los datos la imagen de cabecera viene incrustada de varias formas
 * (`<h2><img></h2>`, `<p><img></p>`, `<a><img></a>`...). Solo se elimina si la
 * imagen es lo primero del contenido (nada de texto visible la precede).
 */
function stripLeadingHeroImage(html: string): string {
  // Solo se elimina si la imagen es lo PRIMERO del contenido y es el único hijo
  // de su contenedor: ese patrón (`<h2><img></h2>`, `<a><img></a>`, o un <img>
  // suelto) corresponde a la imagen de cabecera repetida. Una imagen embebida
  // junto a otro texto/enlaces no se toca, porque es contenido real del artículo.
  const leadingHeroPatterns: RegExp[] = [
    // <h2><img></h2>, <p><img></p>, <figure><img></figure>, <a><img></a>, ...
    /^\s*<(h2|h3|p|figure|a|div|span)\b[^>]*>\s*<img\b[^>]*>\s*<\/\1>\s*/i,
    // <img> suelto al inicio del cuerpo.
    /^\s*<img\b[^>]*>\s*/i,
  ];

  for (const pattern of leadingHeroPatterns) {
    if (pattern.test(html)) {
      return html.replace(pattern, "").trimStart();
    }
  }

  return html;
}

const MEDIA_WRAPPER =
  "w-full max-w-4xl mx-auto my-6 aspect-video rounded-lg overflow-hidden";

/**
 * Normaliza iframes y reproductores raspados (wp-video / <video>) para que
 * queden centrados, con proporción 16:9 y sin dimensiones fijas del sitio origen.
 */
function normalizeEmbeddedMedia(html: string): string {
  let result = html.replace(
    /<div\b[^>]*\bwp-video\b[^>]*>/gi,
    `<div class="${MEDIA_WRAPPER}">`,
  );

  result = result.replace(/<video\b([^>]*)>/gi, (_match, attrs: string) => {
    let cleaned = attrs
      .replace(/\s(width|height)=["'][^"']*["']/gi, "")
      .replace(/\sstyle=["'][^"']*["']/gi, "");

    if (/\bclass=["']/i.test(cleaned)) {
      cleaned = cleaned.replace(
        /\bclass=["']([^"']*)["']/i,
        ' class="$1 w-full h-full"',
      );
    } else {
      cleaned = ` class="w-full h-full"${cleaned}`;
    }

    return `<video${cleaned}>`;
  });

  result = result.replace(
    /<iframe\b([^>]*)>[\s\S]*?<\/iframe>/gi,
    (fullMatch) => {
      const tagMatch = fullMatch.match(/<iframe\b([^>]*)>/i);
      if (!tagMatch) return fullMatch;

      let attrs = tagMatch[1]
        .replace(/\s(width|height)=["'][^"']*["']/gi, "")
        .replace(/\sstyle=["'][^"']*["']/gi, "");

      if (/\bclass=["']/i.test(attrs)) {
        attrs = attrs.replace(
          /\bclass=["']([^"']*)["']/i,
          ' class="$1 w-full h-full"',
        );
      } else {
        attrs = ` class="w-full h-full"${attrs}`;
      }

      const iframeHtml = fullMatch.replace(
        /<iframe\b[^>]*>/i,
        `<iframe${attrs}>`,
      );
      return `<div class="${MEDIA_WRAPPER}">${iframeHtml}</div>`;
    },
  );

  return result;
}

/** Detecta si el cuerpo del artículo incluye un reproductor (YouTube, HTML5, wp-video). */
function hasEmbeddedVideo(html: string): boolean {
  return (
    /<iframe\b/i.test(html) ||
    /<video\b/i.test(html) ||
    /\bwp-video\b/i.test(html)
  );
}

export function generateStaticParams() {
  return getArchiveArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Artículo no encontrado - SOCECOL" };

  return {
    title: `${article.title} - SOCECOL`,
    description: article.summary,
    openGraph: {
      title: article.title,
      description: article.summary,
      images: article.main_image_url
        ? [{ url: article.main_image_url, alt: article.title }]
        : undefined,
    },
  };
}

export default async function ArticleDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const { content } = article;
  const hasVideo = hasEmbeddedVideo(content.html);
  const showHeroImage = Boolean(article.main_image_url) && !hasVideo;

  // Si se pinta el hero (main_image_url), evitamos repetir esa misma imagen
  // cuando viene incrustada al inicio del cuerpo raspado.
  const rawBodyHtml = showHeroImage
    ? stripLeadingHeroImage(content.html)
    : content.html;
  const bodyHtml = normalizeEmbeddedMedia(rawBodyHtml);

  return (
    <>
      <SiteHeader />

      <main>
        <section className="border-b border-socecol-sage/15 bg-socecol-sand/50">
          <div className="mx-auto max-w-3xl px-6 py-12 lg:py-16">
            <Button asChild variant="outline" size="sm" className="mb-8">
              <Link href={ROUTES.noticias}>
                <ArrowLeft className="h-4 w-4" />
                Volver a noticias
              </Link>
            </Button>

            <div className="flex flex-wrap items-center gap-3 text-sm font-semibold uppercase tracking-widest text-socecol-earth">
              {article.category && <span>{article.category}</span>}
              {article.date_raw && (
                <span className="text-socecol-moss">· {article.date_raw}</span>
              )}
            </div>
            <h1 className="mt-3 font-serif text-3xl font-semibold text-socecol-forest sm:text-4xl">
              {article.title}
            </h1>
          </div>
        </section>

        <article className="mx-auto max-w-3xl px-6 py-12 lg:py-16">
          {showHeroImage && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={article.main_image_url!}
              alt={article.title}
              className="mb-10 h-auto w-full rounded-2xl border border-socecol-sage/20 object-cover shadow-card"
            />
          )}

          {bodyHtml ? (
            <div
              className="prose-socecol space-y-4 text-base leading-relaxed text-socecol-moss [&_a]:text-socecol-forest [&_a]:underline [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-socecol-forest [&_img]:my-6 [&_img]:rounded-xl"
              dangerouslySetInnerHTML={{ __html: bodyHtml }}
            />
          ) : (
            <p className="text-base leading-relaxed text-socecol-moss">
              {article.summary || "Contenido disponible en la fuente original."}
            </p>
          )}

          {content.inscription_links.length > 0 && (
            <div className="mt-10 rounded-2xl border border-socecol-sage/20 bg-socecol-cream/50 p-6">
              <h2 className="mb-4 font-serif text-xl font-semibold text-socecol-forest">
                Inscripción y formularios
              </h2>
              <ul className="space-y-3">
                {content.inscription_links.map((link) => (
                  <li key={link.url}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-medium text-socecol-forest hover:underline"
                    >
                      <ExternalLink className="h-4 w-4 shrink-0" />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {content.pdf_attachments.length > 0 && (
            <div className="mt-6 rounded-2xl border border-socecol-sage/20 bg-white p-6 shadow-soft">
              <h2 className="mb-4 font-serif text-xl font-semibold text-socecol-forest">
                Documentos adjuntos ({content.pdf_attachments.length})
              </h2>
              <ul className="space-y-3">
                {content.pdf_attachments.map((pdf) => (
                  <li key={pdf.url}>
                    <a
                      href={pdf.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-start gap-2 text-sm text-socecol-moss hover:text-socecol-forest"
                    >
                      <FileText className="mt-0.5 h-4 w-4 shrink-0 text-socecol-earth" />
                      <span>{pdf.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {article.source_url && (
            <p className="mt-10 border-t border-socecol-sage/20 pt-6 text-sm text-socecol-moss">
              Fuente original:{" "}
              <a
                href={article.source_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-socecol-forest underline"
              >
                {article.source_url}
              </a>
            </p>
          )}
        </article>
      </main>

      <SiteFooter />
    </>
  );
}
