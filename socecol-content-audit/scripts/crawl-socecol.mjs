// crawl-socecol.mjs — Crawler bootstrap para auditoría de contenido SOCECOL (C4A)
// Política: no invasivo. Solo GET sobre contenido público. Respeta robots.txt (Disallow vacío).
// Sin login, sin formularios, sin wp-admin/wp-login. Rate limit conservador, concurrencia 1.
// Uso: node crawl-socecol.mjs --depth=1
// Node 22+ (usa fetch nativo). Sin dependencias externas.

import { mkdir, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';

const ORIGIN = 'https://www.socecol.cl';
const ROOT = 'https://www.socecol.cl/';
const ALLOWED_HOST = 'www.socecol.cl';
const UA = 'C4A-SOCECOL-Audit/1.0 (+contacto: herrera.jara.cristobal@gmail.com)';
const OUT = path.resolve(process.cwd(), '..'); // scripts/ -> socecol-content-audit/
const RAW_DIR = path.join(OUT, 'data', 'raw-html');
const RATE_MS = 1500; // delay conservador entre requests
const TIMEOUT_MS = 20000;

// Rutas prohibidas por política (defensa en profundidad, no por robots)
const DENY = [/\/wp-admin/i, /\/wp-login/i, /\/xmlrpc\.php/i, /\/cart/i, /\/checkout/i, /\?add-to-cart/i];

// Recursos NO editoriales: no se recorren como "páginas" (sí se registran como descubiertos).
// El objetivo del crawl es contenido HTML editorial; PDFs/imágenes/DOC los gestiona download-assets.mjs.
const ASSET_EXT = /\.(css|js|mjs|png|jpe?g|gif|webp|svg|ico|bmp|tiff?|woff2?|ttf|eot|otf|pdf|docx?|xlsx?|pptx?|zip|rar|7z|gz|tar|mp4|webm|mkv|mov|avi|mp3|wav|ogg|json|xml|txt|csv|rss)(\?|#|$)/i;
const ASSET_PATH = /\/wp-json\//i;
function isAsset(u) {
  try {
    if (ASSET_EXT.test(u) || ASSET_PATH.test(u)) return true;
    const url = new URL(u);
    if (/\/wp-includes\//i.test(url.pathname)) return true;
    if (/\/wp-content\/(plugins|themes)\//i.test(url.pathname)) return true;
    if (/\/(feed|comments\/feed|embed)\/?$/i.test(url.pathname)) return true;
    if (url.searchParams.has('attachment_id') || url.searchParams.has('replytocom')) return true;
    return false;
  } catch { return true; }
}

const args = Object.fromEntries(process.argv.slice(2).map(a => a.replace(/^--/, '').split('=')));
const DEPTH = parseInt(args.depth ?? '1', 10);

const sleep = ms => new Promise(r => setTimeout(r, ms));
const sha256 = s => createHash('sha256').update(s).digest('hex');

function normalize(u) {
  try {
    const url = new URL(u, ROOT);
    url.hash = '';
    // quitar parámetros de tracking comunes
    ['utm_source','utm_medium','utm_campaign','utm_term','utm_content','fbclid','gclid'].forEach(p => url.searchParams.delete(p));
    let s = url.toString();
    return s;
  } catch { return null; }
}

function isInternal(u) {
  try { return new URL(u).host === ALLOWED_HOST; } catch { return false; }
}
function isDenied(u) { return DENY.some(re => re.test(u)); }

function slugForFile(u) {
  const url = new URL(u);
  let p = url.pathname.replace(/\/$/, '');
  let name = (p === '' ? 'index' : p.replace(/^\//, '').replace(/[\/]/g, '__'));
  if (url.search) name += '__' + sha256(url.search).slice(0, 8);
  return name.replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 150) + '.html';
}

function extractLinks(html, base) {
  const links = new Set();
  const re = /href\s*=\s*["']([^"']+)["']/gi;
  let m;
  while ((m = re.exec(html)) !== null) {
    const n = normalize(m[1]);
    if (n && /^https?:/i.test(n)) links.add(n);
  }
  return [...links];
}

function extractTitle(html) {
  const t = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  return t ? t[1].trim().replace(/\s+/g, ' ') : '';
}

async function fetchWithTimeout(u) {
  const ctrl = new AbortController();
  const id = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(u, { headers: { 'User-Agent': UA, 'Accept': 'text/html,application/xhtml+xml' }, redirect: 'follow', signal: ctrl.signal });
    return res;
  } finally { clearTimeout(id); }
}

async function trySitemap() {
  const found = new Set();
  try {
    const res = await fetchWithTimeout(`${ORIGIN}/sitemap.xml`);
    if (!res.ok) return found;
    const xml = await res.text();
    // sitemap index o urlset
    const locs = [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/gi)].map(m => m[1]);
    for (const loc of locs) {
      if (/\.xml(\.gz)?$/i.test(loc)) {
        await sleep(RATE_MS);
        try {
          const r2 = await fetchWithTimeout(loc);
          if (r2.ok) {
            const x2 = await r2.text();
            [...x2.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/gi)].forEach(m => { const n = normalize(m[1]); if (n && isInternal(n)) found.add(n); });
          }
        } catch {}
      } else {
        const n = normalize(loc);
        if (n && isInternal(n)) found.add(n);
      }
    }
  } catch {}
  return found;
}

async function main() {
  const startedAt = new Date().toISOString();
  await mkdir(RAW_DIR, { recursive: true });

  console.log(`[crawl] start ${startedAt} depth=${DEPTH} root=${ROOT}`);
  console.log(`[crawl] descubriendo URLs vía sitemap.xml ...`);
  const sitemapUrls = await trySitemap();
  console.log(`[crawl] sitemap: ${sitemapUrls.size} URLs internas`);

  const discovered = new Map(); // url -> {depth, source}
  discovered.set(ROOT, { depth: 0, source: 'seed' });
  for (const u of sitemapUrls) if (!discovered.has(u)) discovered.set(u, { depth: 1, source: 'sitemap' });

  const captured = []; // registros
  const queue = [{ url: ROOT, depth: 0 }];
  const visited = new Set();

  // Sembrar la cola con los URLs editoriales del sitemap (no solo registrarlos como descubiertos),
  // para garantizar cobertura de noticias/declaraciones aunque no estén enlazadas desde la Home.
  if (DEPTH >= 1) {
    for (const u of sitemapUrls) {
      if (!isAsset(u) && !isDenied(u) && isInternal(u)) queue.push({ url: u, depth: 1 });
    }
  }

  // BFS hasta DEPTH
  while (queue.length) {
    const { url, depth } = queue.shift();
    if (visited.has(url) || depth > DEPTH || isDenied(url) || !isInternal(url) || isAsset(url)) continue;
    visited.add(url);

    await sleep(RATE_MS);
    const t0 = Date.now();
    let rec = { url, status: 0, content_type: '', title: '', bytes: 0, sha256: '', raw_file: '', depth, links_internal: 0, links_external: 0, error: '', captured_at: new Date().toISOString() };
    try {
      const res = await fetchWithTimeout(url);
      rec.status = res.status;
      rec.content_type = res.headers.get('content-type') || '';
      const body = await res.text();
      rec.bytes = Buffer.byteLength(body);
      rec.sha256 = sha256(body);
      rec.title = extractTitle(body);
      if (/text\/html/i.test(rec.content_type)) {
        const file = slugForFile(url);
        await writeFile(path.join(RAW_DIR, file), body);
        rec.raw_file = `data/raw-html/${file}`;
        const links = extractLinks(body, url);
        const internal = links.filter(isInternal);
        const external = links.filter(l => !isInternal(l));
        rec.links_internal = internal.length;
        rec.links_external = external.length;
        for (const l of internal) {
          if (!discovered.has(l)) discovered.set(l, { depth: depth + 1, source: url });
          if (!visited.has(l) && depth + 1 <= DEPTH && !isDenied(l) && !isAsset(l)) queue.push({ url: l, depth: depth + 1 });
        }
      }
      console.log(`[ok ] ${rec.status} ${url} (${rec.bytes}B, ${Date.now()-t0}ms)`);
    } catch (e) {
      rec.error = String(e.message || e);
      console.log(`[err] ${url} -> ${rec.error}`);
    }
    captured.push(rec);
  }

  // sitemap-discovered.csv
  const smHeader = 'url,depth,source\n';
  const smRows = [...discovered.entries()].map(([u, m]) => `"${u}",${m.depth},"${m.source}"`).join('\n');
  await writeFile(path.join(OUT, 'sitemap-discovered.csv'), smHeader + smRows + '\n');

  // sitemap-discovered.json
  await writeFile(path.join(OUT, 'sitemap-discovered.json'), JSON.stringify([...discovered.entries()].map(([u, m]) => ({ url: u, ...m })), null, 2));

  // content-inventory.csv (capturas)
  const ciHeader = 'url,status,content_type,bytes,sha256,depth,links_internal,links_external,raw_file,captured_at,error\n';
  const ciRows = captured.map(r => `"${r.url}",${r.status},"${r.content_type}",${r.bytes},${r.sha256},${r.depth},${r.links_internal},${r.links_external},"${r.raw_file}","${r.captured_at}","${r.error}"`).join('\n');
  await writeFile(path.join(OUT, 'content-inventory.csv'), ciHeader + ciRows + '\n');

  // content-inventory.json (todas las capturas)
  await writeFile(path.join(OUT, 'content-inventory.json'), JSON.stringify(captured, null, 2));

  const finishedAt = new Date().toISOString();
  const okCount = captured.filter(r => r.status >= 200 && r.status < 400).length;

  // extraction-log.md
  const log = `# extraction-log.md — SOCECOL content audit (bootstrap)

## Ejecución
- **Inicio (UTC):** ${startedAt}
- **Fin (UTC):** ${finishedAt}
- **URL inicial:** ${ROOT}
- **Profundidad:** ${DEPTH}
- **User-Agent:** \`${UA}\`
- **Rate limit:** ${RATE_MS} ms entre requests, concurrencia 1
- **robots.txt:** \`Disallow:\` vacío → todo permitido. Sitemap declarado: ${ORIGIN}/sitemap.xml
- **Política:** solo GET público; sin login, sin formularios, sin wp-admin/wp-login/xmlrpc.

## Métricas
- **URLs descubiertas (total):** ${discovered.size}
- **URLs internas vía sitemap.xml:** ${sitemapUrls.size}
- **Páginas capturadas (fetch realizado):** ${captured.length}
- **Respuestas 2xx/3xx OK:** ${okCount}
- **Errores:** ${captured.filter(r => r.error).length}
- **Ruta de salida:** \`socecol-content-audit/\`

## Archivos generados
- \`extraction-log.md\` (este archivo)
- \`sitemap-discovered.csv\` / \`sitemap-discovered.json\`
- \`content-inventory.csv\`
- \`data/raw-html/*.html\` (HTML bruto, ${captured.filter(r => r.raw_file).length} archivos)

## Capturas
| status | depth | bytes | url |
|---|---|---|---|
${captured.map(r => `| ${r.status || r.error} | ${r.depth} | ${r.bytes} | ${r.url} |`).join('\n')}

## Continuar a profundidad 5
\`\`\`bash
cd socecol-content-audit/scripts && node crawl-socecol.mjs --depth=5
\`\`\`
> Para depth completo se recomienda añadir extracción de texto limpio (Readability/Cheerio),
> descarga de assets (PDF/imágenes) con hash SHA-256 y screenshots (Playwright), según el prompt técnico.
`;
  await writeFile(path.join(OUT, 'extraction-log.md'), log);

  console.log(`\n[crawl] DONE. discovered=${discovered.size} captured=${captured.length} ok=${okCount}`);
  console.log(`[crawl] salida: ${OUT}`);
}

main().catch(e => { console.error('FATAL', e); process.exit(1); });
