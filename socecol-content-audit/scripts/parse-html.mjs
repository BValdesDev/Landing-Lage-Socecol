// parse-html.mjs — Extrae contenido editorial de data/raw-html/*.html y genera
// un registro JSON por página según el esquema obligatorio (prompt técnico §6).
// Salidas: data/json/<slug>.json  +  data/clean-md/<slug>.md  +  content-inventory.json (enriquecido)
// Node 22+. Sin dependencias externas (parsing por regex tolerante).

import { mkdir, writeFile, readdir, readFile, access } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';

const OUT = path.resolve(process.cwd(), '..'); // scripts/ -> socecol-content-audit/
const RAW_DIR = path.join(OUT, 'data', 'raw-html');
const JSON_DIR = path.join(OUT, 'data', 'json');
const MD_DIR = path.join(OUT, 'data', 'clean-md');
const HOST = 'www.socecol.cl';

const sha256 = s => createHash('sha256').update(s).digest('hex');
const exists = async p => { try { await access(p); return true; } catch { return false; } };

// ---- helpers de extracción -------------------------------------------------
function pick(re, html) { const m = html.match(re); return m ? m[1].trim() : ''; }

function metaContent(html, key, attr = 'name') {
  const re = new RegExp(`<meta[^>]*${attr}\\s*=\\s*["']${key}["'][^>]*content\\s*=\\s*["']([^"']*)["']`, 'i');
  let m = html.match(re);
  if (m) return m[1].trim();
  // orden inverso de atributos
  const re2 = new RegExp(`<meta[^>]*content\\s*=\\s*["']([^"']*)["'][^>]*${attr}\\s*=\\s*["']${key}["']`, 'i');
  m = html.match(re2);
  return m ? m[1].trim() : '';
}

function decodeEntities(s) {
  return s
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16)))
    .replace(/&nbsp;/gi, ' ').replace(/&amp;/gi, '&').replace(/&quot;/gi, '"')
    .replace(/&#039;|&apos;/gi, "'").replace(/&lt;/gi, '<').replace(/&gt;/gi, '>')
    .replace(/&aacute;/gi, 'á').replace(/&eacute;/gi, 'é').replace(/&iacute;/gi, 'í')
    .replace(/&oacute;/gi, 'ó').replace(/&uacute;/gi, 'ú').replace(/&ntilde;/gi, 'ñ');
}

function cleanText(html) {
  // Aísla el contenido principal cuando es posible
  let body = html;
  const main = body.match(/<(?:article|main)[^>]*>([\s\S]*?)<\/(?:article|main)>/i);
  if (main) body = main[1];
  return decodeEntities(
    body
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ')
      .replace(/<!--[\s\S]*?-->/g, ' ')
      .replace(/<[^>]+>/g, ' ')
  ).replace(/\s+/g, ' ').trim();
}

function classify(url, title) {
  const u = url.toLowerCase();
  if (/reunion|congreso|trinacional|binacional/.test(u)) return 'annual_meeting';
  if (/obituario/.test(u)) return 'obituary';
  if (/contacto/.test(u)) return 'contact';
  if (/hagase-socio|listado-socios|proceso-de-membresia|socios|membresia/.test(u)) return 'membership';
  if (/estatutos|historia|mision-y-vision|directiva|premio|enlaces|english-version|quienes/.test(u)) return 'institutional';
  if (/\/category\/|\/author\/|paged_section|\/tag\//.test(u)) return 'archive';
  if (/declaracion|comunicado|minuta|noticias|incendios|reglamento|rozzi|formulario|reunion-trinacional/.test(u)) return 'news';
  return 'other';
}

function absolutize(href, baseUrl) {
  try { return new URL(decodeEntities(href), baseUrl).toString(); } catch { return null; }
}

// ---- carga de mapeo raw_file -> url (desde content-inventory.json) ----------
async function loadUrlMap() {
  const map = new Map(); // basename(raw_file) -> {url, captured_at, status, content_type}
  const ciPath = path.join(OUT, 'content-inventory.json');
  if (await exists(ciPath)) {
    try {
      const arr = JSON.parse(await readFile(ciPath, 'utf8'));
      for (const r of arr) {
        if (r.raw_file) map.set(path.basename(r.raw_file), r);
      }
    } catch {}
  }
  return map;
}

async function main() {
  await mkdir(JSON_DIR, { recursive: true });
  await mkdir(MD_DIR, { recursive: true });

  const urlMap = await loadUrlMap();
  const files = (await readdir(RAW_DIR)).filter(f => f.endsWith('.html'));
  const records = [];

  for (const file of files) {
    const html = await readFile(path.join(RAW_DIR, file), 'utf8');
    const inv = urlMap.get(file) || {};

    // URL canónica preferida: canonical > og:url > inventario
    const canonical = pick(/<link[^>]*rel\s*=\s*["']canonical["'][^>]*href\s*=\s*["']([^"']+)["']/i, html)
      || metaContent(html, 'og:url', 'property');
    const url = inv.url || canonical || `https://${HOST}/${file.replace(/\.html$/, '')}/`;

    const title = decodeEntities(pick(/<title[^>]*>([\s\S]*?)<\/title>/i, html).replace(/\s+/g, ' '));
    const h1 = decodeEntities(pick(/<h1[^>]*>([\s\S]*?)<\/h1>/i, html).replace(/<[^>]+>/g, '').replace(/\s+/g, ' '));
    const meta_description = decodeEntities(metaContent(html, 'description') || metaContent(html, 'og:description', 'property'));
    const language = pick(/<html[^>]*lang\s*=\s*["']([^"']+)["']/i, html) || 'es';

    const clean = cleanText(html);

    // enlaces
    const hrefs = [...html.matchAll(/href\s*=\s*["']([^"']+)["']/gi)].map(m => absolutize(m[1], url)).filter(Boolean);
    const internal_links = [...new Set(hrefs.filter(h => { try { return new URL(h).host === HOST; } catch { return false; } }))];
    const external_links = [...new Set(hrefs.filter(h => { try { return new URL(h).host !== HOST && /^https?:/.test(h); } catch { return false; } }))];

    // media e documentos
    const imgs = [...html.matchAll(/<img[^>]*src\s*=\s*["']([^"']+)["'][^>]*>/gi)].map(m => ({
      src: absolutize(m[1], url),
      alt: (m[0].match(/alt\s*=\s*["']([^"']*)["']/i) || [, ''])[1],
    })).filter(x => x.src);
    const media_assets = [...new Map(imgs.map(i => [i.src, i])).values()];
    const documents = [...new Set(hrefs.filter(h => /\.(pdf|docx?|xlsx?|pptx?|zip)(\?|#|$)/i.test(h)))];

    const emails_detected = [...new Set((html.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g) || [])
      .filter(e => !/\.(png|jpg|jpeg|gif|webp|svg|css|js)$/i.test(e)))];
    const phones_detected = [...new Set((clean.match(/(?:\+?56\s?)?(?:\(?\d{1,3}\)?[\s-]?)?\d{3,4}[\s-]?\d{4}/g) || [])
      .filter(p => p.replace(/\D/g, '').length >= 8))].slice(0, 10);
    const tables_detected = (html.match(/<table[\s>]/gi) || []).length;

    // auditoría rápida
    const seo_issues = [];
    if (!title) seo_issues.push('title ausente');
    else if (title.length > 65) seo_issues.push('title largo (>65)');
    if (!meta_description) seo_issues.push('meta description ausente');
    if (!h1) seo_issues.push('H1 ausente');
    if (!canonical) seo_issues.push('canonical ausente');
    const accessibility_issues = [];
    const imgsNoAlt = media_assets.filter(m => !m.alt || !m.alt.trim()).length;
    if (imgsNoAlt) accessibility_issues.push(`${imgsNoAlt} imágenes sin ALT`);
    if (!language) accessibility_issues.push('lang ausente');

    const page_type = classify(url, title);
    const priorityMap = { institutional: 'high', membership: 'high', annual_meeting: 'high', contact: 'high', news: 'medium', obituary: 'medium', archive: 'low', other: 'low' };

    const rec = {
      url,
      canonical_url: canonical || url,
      status_code: inv.status || 200,
      content_type: inv.content_type || 'text/html',
      title,
      h1,
      meta_description,
      language,
      breadcrumbs: [],
      nav_section: page_type,
      page_type,
      published_date: metaContent(html, 'article:published_time', 'property') || '',
      modified_date: metaContent(html, 'article:modified_time', 'property') || '',
      author: metaContent(html, 'author') || pick(/rel=["']author["'][^>]*>([^<]+)</i, html) || '',
      categories: [...new Set([...html.matchAll(/\/category\/([a-z0-9-]+)\//gi)].map(m => m[1]))],
      tags: [...new Set([...html.matchAll(/\/tag\/([a-z0-9-]+)\//gi)].map(m => m[1]))],
      summary: meta_description || clean.slice(0, 280),
      clean_text: clean,
      word_count: clean ? clean.split(/\s+/).length : 0,
      internal_links,
      external_links,
      media_assets,
      documents,
      forms_detected: (html.match(/<form[\s>]/gi) || []).length,
      emails_detected,
      phones_detected,
      tables_detected,
      seo_issues,
      accessibility_issues,
      migration_priority: priorityMap[page_type] || 'low',
      recommended_new_location: '',
      notes: '',
      content_hash_sha256: sha256(html),
      captured_at: inv.captured_at || '',
    };

    const slug = file.replace(/\.html$/, '');
    await writeFile(path.join(JSON_DIR, slug + '.json'), JSON.stringify(rec, null, 2));
    // markdown limpio
    const md = `---\nurl: ${rec.url}\ntitle: ${rec.title}\npage_type: ${rec.page_type}\ncaptured_at: ${rec.captured_at}\n---\n\n# ${rec.h1 || rec.title}\n\n${rec.clean_text}\n`;
    await writeFile(path.join(MD_DIR, slug + '.md'), md);

    records.push({ slug, url: rec.url, page_type, title: rec.title, words: rec.word_count,
      documents: rec.documents.length, images: rec.media_assets.length,
      internal: internal_links.length, external: external_links.length,
      seo_issues: seo_issues.length, a11y_issues: accessibility_issues.length });
  }

  // índice agregado
  await writeFile(path.join(OUT, 'content-inventory-parsed.json'), JSON.stringify(records, null, 2));

  // resumen por tipo
  const byType = {};
  for (const r of records) byType[r.page_type] = (byType[r.page_type] || 0) + 1;

  console.log(`[parse] páginas procesadas: ${records.length}`);
  console.log(`[parse] por tipo:`, byType);
  console.log(`[parse] salida: data/json/ (${records.length}), data/clean-md/ (${records.length})`);
}

main().catch(e => { console.error('FATAL', e); process.exit(1); });
