import fs from "fs";
import path from "path";
import { z } from "zod";

export const sitemapEntrySchema = z.object({
  url: z.string().url(),
  depth: z.number().int().min(0),
  source: z.string().min(1),
});

export const sitemapDiscoveredSchema = z.array(sitemapEntrySchema);

export type SitemapEntry = z.infer<typeof sitemapEntrySchema>;
export type SitemapDiscovered = z.infer<typeof sitemapDiscoveredSchema>;

export const pdfDocumentTypeSchema = z.enum([
  "actas",
  "congresos",
  "estatutos",
  "otros",
]);

export type PdfDocumentType = z.infer<typeof pdfDocumentTypeSchema>;

export const pdfDocumentSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  filename: z.string().min(1),
  url: z.string(),
  category: pdfDocumentTypeSchema,
  downloadUrl: z.string().min(1),
});

export type PdfDocument = z.infer<typeof pdfDocumentSchema>;

const SITEMAP_PATH = path.join(
  process.cwd(),
  "socecol-content-audit",
  "sitemap-discovered.json",
);

export function loadSitemapDiscovered(): SitemapDiscovered {
  const raw = fs.readFileSync(SITEMAP_PATH, "utf-8");
  const parsed: unknown = JSON.parse(raw);
  return sitemapDiscoveredSchema.parse(parsed);
}

export function extractPdfUrlsFromSitemap(
  entries: SitemapDiscovered,
): SitemapEntry[] {
  return entries.filter((entry) =>
    entry.url.toLowerCase().split("?")[0].endsWith(".pdf"),
  );
}

export function getFilenameFromUrl(url: string): string {
  const pathname = new URL(url).pathname;
  return decodeURIComponent(path.basename(pathname));
}

export function humanizePdfFilename(filename: string): string {
  return filename
    .replace(/\.pdf$/i, "")
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function classifyPdfDocument(filename: string): PdfDocumentType {
  const normalized = filename.toLowerCase();

  if (/acta/.test(normalized)) {
    return "actas";
  }

  if (/estatuto|reglamento/.test(normalized)) {
    return "estatutos";
  }

  if (
    /congreso|reunion|circular|libro|programa|resumen|poster|simposio|plenaria|sesion|afiche|comunicado|rae|librillo|declaracion|sbap/.test(
      normalized,
    )
  ) {
    return "congresos";
  }

  return "otros";
}

export function parsePdfDocuments(documents: unknown): PdfDocument[] {
  return z.array(pdfDocumentSchema).parse(documents);
}
