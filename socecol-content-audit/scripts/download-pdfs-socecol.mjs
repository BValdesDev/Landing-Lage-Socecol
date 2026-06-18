// download-pdfs-socecol.mjs — Descarga todos los PDF públicos referenciados en socecol.cl
// Fuentes: sitemap-discovered.json, HTML capturado, sitemap.xml en vivo.
// Salida: ../pdf socecol/ + pdf-inventory.json
// Node 22+. Sin dependencias externas.

import { mkdir, writeFile, readdir, readFile, access } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';

const OUT = path.resolve(process.cwd(), '..');
const PDF_DIR = path.join(OUT, 'pdf socecol');
const RAW_HTML = path.join(OUT, 'data', 'raw-html');
const SITEMAP_JSON = path.join(OUT, 'sitemap-discovered.json');
const UA = 'C4A-SOCECOL-Audit/1.0 (+contacto: herrera.jara.cristobal@gmail.com)';
const RATE_MS = 1200;
const TIMEOUT_MS = 45000;

const sleep = ms => new Promise(r => setTimeout(r, ms));
const sha256buf = b => createHash('sha256').update(b).digest('hex');
const exists = async p => { try { await access(p); return true; } catch { return false; } };

const PDF_RE = /https?:\/\/[^"'<>\s]+\.pdf(?:\?[^"'<>\s]*)?/gi;

function normalizePdfUrl(raw) {
  try {
    const u = new URL(raw.trim());
    if (!/socecol\.cl/i.test(u.host)) return null;
    u.protocol = 'https:';
    u.hash = '';
    return u.href;
  } catch {
    return null;
  }
}

function safeFilename(url) {
  const u = new URL(url);
  let base = decodeURIComponent(path.basename(u.pathname));
  base = base.replace(/[^a-zA-Z0-9._\u00C0-\u024F-]/g, '_');
  if (!/\.pdf$/i.test(base)) base += '.pdf';
  return base.slice(0, 180);
}

function isPdfPath(url) {
  try {
    return /\.pdf(?:\?|#|$)/i.test(new URL(url).pathname + new URL(url).search);
  } catch {
    return /\.pdf(?:\?|#|$)/i.test(url);
  }
}

async function collectFromSitemapJson() {
  const urls = new Set();
  if (!(await exists(SITEMAP_JSON))) return urls;
  const rows = JSON.parse(await readFile(SITEMAP_JSON, 'utf8'));
  for (const row of rows) {
    const raw = row.url || '';
    if (!isPdfPath(raw)) continue;
    const n = normalizePdfUrl(raw);
    if (n) urls.add(n);
  }
  return urls;
}

async function collectFromRawHtml() {
  const urls = new Set();
  if (!(await exists(RAW_HTML))) return urls;
  const files = await readdir(RAW_HTML);
  for (const f of files) {
    if (!f.endsWith('.html')) continue;
    const html = await readFile(path.join(RAW_HTML, f), 'utf8');
    for (const m of html.matchAll(PDF_RE)) {
      const n = normalizePdfUrl(m[0]);
      if (n) urls.add(n);
    }
  }
  return urls;
}

async function collectFromLiveSitemap() {
  const urls = new Set();
  const res = await fetch('https://www.socecol.cl/sitemap.xml', {
    headers: { 'User-Agent': UA },
    redirect: 'follow',
  });
  if (!res.ok) return urls;
  const xml = await res.text();
  for (const m of xml.matchAll(PDF_RE)) {
    const n = normalizePdfUrl(m[0]);
    if (n) urls.add(n);
  }
  return urls;
}

async function fetchPdf(url) {
  const ctrl = new AbortController();
  const id = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': UA },
      redirect: 'follow',
      signal: ctrl.signal,
    });
    const buf = Buffer.from(await res.arrayBuffer());
    const mime = res.headers.get('content-type') || '';
    return { status: res.status, mime, buf, finalUrl: res.url };
  } finally {
    clearTimeout(id);
  }
}

async function main() {
  await mkdir(PDF_DIR, { recursive: true });

  const [fromJson, fromHtml, fromLive] = await Promise.all([
    collectFromSitemapJson(),
    collectFromRawHtml(),
    collectFromLiveSitemap(),
  ]);

  const all = new Set([...fromJson, ...fromHtml, ...fromLive]);
  const sorted = [...all].sort();

  console.log(`[pdfs] descubiertos: json=${fromJson.size}, html=${fromHtml.size}, sitemap=${fromLive.size}, únicos=${sorted.length}`);

  const usedNames = new Map();
  const inventory = [];
  let ok = 0, skipped = 0, errors = 0;

  for (const url of sorted) {
    await sleep(RATE_MS);
    let name = safeFilename(url);
    if (usedNames.has(name)) {
      const stem = name.replace(/\.pdf$/i, '');
      name = `${stem}__${usedNames.get(name)}.pdf`;
    }
    usedNames.set(safeFilename(url), (usedNames.get(safeFilename(url)) || 0) + 1);

    const dest = path.join(PDF_DIR, name);
    if (await exists(dest)) {
      const buf = await readFile(dest);
      inventory.push({
        url, filename: name, status: 'skipped_exists', size_bytes: buf.length,
        sha256: sha256buf(buf), mime_type: 'application/pdf', captured_at: new Date().toISOString(),
      });
      skipped++;
      console.log(`[skip] ${name} (ya existe)`);
      continue;
    }

    try {
      const { status, mime, buf, finalUrl } = await fetchPdf(url);
      const isPdf = /pdf/i.test(mime) || buf.slice(0, 5).toString() === '%PDF-';
      if (status === 200 && buf.length && isPdf) {
        await writeFile(dest, buf);
        ok++;
        inventory.push({
          url, final_url: finalUrl, filename: name, status, size_bytes: buf.length,
          sha256: sha256buf(buf), mime_type: mime, captured_at: new Date().toISOString(),
        });
        console.log(`[ok  ] ${status} ${name} (${buf.length} B)`);
      } else {
        errors++;
        inventory.push({
          url, final_url: finalUrl, filename: name, status, size_bytes: buf.length,
          sha256: buf.length ? sha256buf(buf) : '', mime_type: mime,
          error: isPdf ? 'empty_or_bad_status' : 'not_pdf_content', captured_at: new Date().toISOString(),
        });
        console.log(`[fail] ${status} ${url} mime=${mime} bytes=${buf.length}`);
      }
    } catch (e) {
      errors++;
      inventory.push({ url, filename: name, status: 'error', error: e.message, captured_at: new Date().toISOString() });
      console.log(`[err ] ${url} -> ${e.message}`);
    }
  }

  await writeFile(path.join(PDF_DIR, 'pdf-inventory.json'), JSON.stringify({
    generated_at: new Date().toISOString(),
    sources: { sitemap_json: fromJson.size, raw_html: fromHtml.size, live_sitemap: fromLive.size },
    total_unique_urls: sorted.length,
    downloaded_ok: ok,
    skipped_existing: skipped,
    errors,
    files: inventory,
  }, null, 2));

  console.log(`\n[pdfs] OK=${ok}, omitidos=${skipped}, errores=${errors}, total URLs=${sorted.length}`);
  console.log(`[pdfs] carpeta: ${PDF_DIR}`);
}

main().catch(e => { console.error('FATAL', e); process.exit(1); });
