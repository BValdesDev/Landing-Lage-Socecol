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
