"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronRight, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ArticleCard } from "@/lib/data";

const PER_PAGE = 5;

/** Placeholder genérico (degu) del sitio WordPress original — ocultar en tarjetas. */
const RODENT_PLACEHOLDER_FRAGMENT = "img-destacada-socecol-26-12-2019-2";

function isRodentPlaceholderImage(imageUrl: string | undefined): boolean {
  return Boolean(
    imageUrl?.includes(RODENT_PLACEHOLDER_FRAGMENT),
  );
}

interface ArticleArchiveProps {
  articles: ArticleCard[];
}

interface ArchiveArticleCardProps {
  article: ArticleCard;
  variant: "featured" | "grid";
}

function ArchiveArticleCard({ article, variant }: ArchiveArticleCardProps) {
  const isFeatured = variant === "featured";
  const isPlaceholder = isRodentPlaceholderImage(article.imageUrl);
  const showImage = Boolean(article.imageUrl) && !isPlaceholder;

  return (
    <article className="group w-full overflow-hidden rounded-lg shadow-card">
      <div
        className={cn(
          "relative w-full overflow-hidden",
          isFeatured ? "aspect-video" : "aspect-[4/3]",
        )}
      >
        <div
          className={cn(
            "absolute inset-0",
            showImage
              ? "bg-socecol-forest bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
              : isPlaceholder
                ? "bg-black"
                : "bg-socecol-forest",
          )}
          style={
            showImage
              ? { backgroundImage: `url("${article.imageUrl}")` }
              : undefined
          }
          aria-hidden
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/20" />

        <div
          className={cn(
            "absolute inset-0 flex flex-col justify-between",
            isFeatured ? "p-5 sm:p-6" : "p-4 sm:p-5",
          )}
        >
          <div className="flex items-center gap-2 text-sm font-medium text-white">
            <MapPin className="h-4 w-4 shrink-0" />
            <span>{article.dateRaw || "Archivo"}</span>
          </div>

          <div className="space-y-3">
            <h3
              className={cn(
                "font-bold leading-tight text-white drop-shadow-sm",
                isFeatured
                  ? "line-clamp-3 text-xl sm:text-2xl lg:text-3xl"
                  : "line-clamp-3 text-lg sm:text-xl",
              )}
            >
              {article.title}
            </h3>

            <Link
              href={`/noticias/${article.slug}`}
              className="inline-block border-2 border-white bg-transparent px-5 py-2 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-white hover:text-socecol-forest"
            >
              Leer más
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

/**
 * Construye los elementos de paginación con elipsis:
 * [1] [2] [3] … [N]  (manteniendo la actual y sus vecinas visibles).
 */
function getPageItems(current: number, total: number): (number | "…")[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const items: (number | "…")[] = [1];
  const left = Math.max(2, current - 1);
  const right = Math.min(total - 1, current + 1);

  if (left > 2) items.push("…");
  for (let i = left; i <= right; i++) items.push(i);
  if (right < total - 1) items.push("…");
  items.push(total);

  return items;
}

export function ArticleArchive({ articles }: ArticleArchiveProps) {
  const [page, setPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(articles.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);

  const pageArticles = useMemo(() => {
    const start = (safePage - 1) * PER_PAGE;
    return articles.slice(start, start + PER_PAGE);
  }, [articles, safePage]);

  const featuredArticle = pageArticles[0];
  const gridArticles = pageArticles.slice(1);

  const pageItems = getPageItems(safePage, totalPages);

  return (
    <div className="mx-auto max-w-5xl">
      {/* Layout asimétrico: 1 destacado + grilla 2×2 (4 artículos) */}
      <div className="flex flex-col gap-4 sm:gap-6">
        {featuredArticle && (
          <ArchiveArticleCard article={featuredArticle} variant="featured" />
        )}

        {gridArticles.length > 0 && (
          <div className="grid grid-cols-1 items-start gap-4 sm:gap-6 md:grid-cols-2">
            {gridArticles.map((article) => (
              <ArchiveArticleCard
                key={article.id}
                article={article}
                variant="grid"
              />
            ))}
          </div>
        )}
      </div>

      {/* Paginación */}
      <div className="mt-12 flex flex-wrap items-center justify-center gap-2 bg-slate-100 py-6">
        {pageItems.map((item, index) =>
          item === "…" ? (
            <span
              key={`ellipsis-${index}`}
              className="flex h-10 w-10 items-center justify-center text-slate-400"
            >
              …
            </span>
          ) : (
            <button
              key={item}
              type="button"
              onClick={() => setPage(item)}
              aria-current={item === safePage ? "page" : undefined}
              className={cn(
                "flex h-10 w-10 items-center justify-center border text-sm font-semibold transition-colors",
                item === safePage
                  ? "border-2 border-black bg-white text-black"
                  : "border-slate-300 bg-white text-slate-600 hover:border-slate-500",
              )}
            >
              {item}
            </button>
          ),
        )}

        <button
          type="button"
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          disabled={safePage >= totalPages}
          aria-label="Página siguiente"
          className="flex h-10 w-10 items-center justify-center border border-slate-300 bg-white text-slate-600 transition-colors hover:border-slate-500 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
