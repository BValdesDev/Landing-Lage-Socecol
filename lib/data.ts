import fs from "fs";
import path from "path";
import {
  classifyPdfDocument,
  extractPdfUrlsFromSitemap,
  getFilenameFromUrl,
  humanizePdfFilename,
  loadSitemapDiscovered,
  type PdfDocument,
} from "./validations";

const PDF_DIR = path.join(
  process.cwd(),
  "socecol-content-audit",
  "pdf socecol",
);

const ARCHIVE_PATH = path.join(
  process.cwd(),
  "socecol-content-audit",
  "data",
  "socecol-articles-archive.json",
);

export interface ArchiveLink {
  url: string;
  label: string;
}

export interface ArchiveArticle {
  id: string;
  slug: string;
  source_url: string;
  title: string;
  date_raw: string;
  date_published: string;
  date_modified: string;
  category: string;
  categories: string[];
  tags: string[];
  main_image_url: string;
  summary: string;
  content: {
    html: string;
    text: string;
    word_count: number;
    inscription_links: ArchiveLink[];
    pdf_attachments: ArchiveLink[];
  };
}

/** Campos mínimos que necesita la grilla en el cliente (evita enviar el HTML pesado). */
export interface ArticleCard {
  id: string;
  slug: string;
  title: string;
  dateRaw: string;
  imageUrl: string;
  category: string;
}

let archiveCache: ArchiveArticle[] | null = null;

/** Lee y cachea el archivo consolidado de artículos (server-side). */
export function getArchiveArticles(): ArchiveArticle[] {
  if (archiveCache) return archiveCache;
  const raw = fs.readFileSync(ARCHIVE_PATH, "utf8");
  const parsed = JSON.parse(raw) as { articles?: ArchiveArticle[] };
  archiveCache = parsed.articles ?? [];
  return archiveCache;
}

/** Versión ligera para la grilla (sólo lo que se pinta en la tarjeta). */
export function getArticleCards(): ArticleCard[] {
  return getArchiveArticles().map((a) => ({
    id: a.id,
    slug: a.slug,
    title: a.title,
    dateRaw: a.date_raw,
    imageUrl: a.main_image_url,
    category: a.category,
  }));
}

/** Un artículo por su slug, para la página de detalle. */
export function getArticleBySlug(slug: string): ArchiveArticle | undefined {
  return getArchiveArticles().find((a) => a.slug === slug);
}

export function getPdfDocuments(): PdfDocument[] {
  const sitemap = loadSitemapDiscovered();
  const pdfEntries = extractPdfUrlsFromSitemap(sitemap);

  const urlByFilename = new Map<string, string>();
  for (const entry of pdfEntries) {
    const filename = getFilenameFromUrl(entry.url);
    urlByFilename.set(filename.toLowerCase(), entry.url);
  }

  const localFiles = fs
    .readdirSync(PDF_DIR)
    .filter((file) => file.toLowerCase().endsWith(".pdf"));

  const documents: PdfDocument[] = localFiles.map((filename) => ({
    id: filename,
    title: humanizePdfFilename(filename),
    filename,
    url: urlByFilename.get(filename.toLowerCase()) ?? "",
    category: classifyPdfDocument(filename),
    downloadUrl: `/api/pdfs/${encodeURIComponent(filename)}`,
  }));

  return documents.sort((a, b) => a.title.localeCompare(b.title, "es"));
}

export function getSitemapStats() {
  const sitemap = loadSitemapDiscovered();
  const pdfUrls = extractPdfUrlsFromSitemap(sitemap);

  return {
    totalUrls: sitemap.length,
    pdfUrls: pdfUrls.length,
    localPdfs: getPdfDocuments().length,
  };
}
