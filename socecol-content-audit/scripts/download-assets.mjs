// download-assets.mjs — Descarga documentos (PDF/DOC/XLS) e imágenes clave referenciados
// en los registros de data/json/*.json, calcula SHA-256 y genera media-inventory.csv
// según el esquema de assets del prompt técnico (§6). Política no invasiva, rate limit conservador.
// Node 22+. Sin dependencias externas.
// Uso: node download-assets.mjs [--max-images=80]

import { mkdir, writeFile, readdir, readFile, access } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';

const OUT = path.resolve(process.cwd(), '..');
const JSON_DIR = path.join(OUT, 'data', 'json');
const DOC_DIR = path.join(OUT, 'assets', 'documents');
const IMG_DIR = path.join(OUT, 'assets', 'images');
const HOST = 'www.socecol.cl';
const UA = 'C4A-SOCECOL-Audit/1.0 (+contacto: herrera.jara.cristobal@gmail.com)';
const RATE_MS = 1200;
const TIMEOUT_MS = 30000;

const args = Object.fromEntries(process.argv.slice(2).map(a => a.replace(/^--/, '').split('=')));
const MAX_IMAGES = parseInt(args['max-images'] ?? '80', 10);

const sleep = ms => new Promise(r => setTimeout(r, ms));
const sha256buf = b => createHash('sha256').update(b).digest('hex');
const exists = async p => { try { await access(p); return true; } catch { return false; } };

function classifyAsset(url) {
  const u = url.toLowerCase();
  if (/\.(pdf|docx?|xlsx?|pptx?)(\?|#|$)/.test(u)) return 'document';
  if (/logo/.test(u)) return 'logo';
  if (/banner|hero|slider|header/.test(u)) return 'banner';
  if (/directiva|socio|perfil|profile|avatar|team/.test(u)) return 'profile_photo';
  if (/reunion|congreso|annual/.test(u)) return 'meeting_file';
  if (/noticia|news|declaracion|comunicado|uploads\/20\d\d/.test(u)) return 'news_image';
  return 'other';
}

// imágenes a ignorar (decorativas, de plugin/tema, iconos)
function isSkippableImage(url) {
  const u = url.toLowerCase();
  if (/\/wp-content\/(plugins|themes)\//.test(u)) return true;
  if (/\/wp-includes\//.test(u)) return true;
  if (/\.(svg|ico|gif)(\?|#|$)/.test(u)) return true;
  if (/spinner|loader|blank|spacer|pixel|placeholder|emoji|favicon/.test(u)) return true;
  if (/-\d{1,3}x\d{1,3}\.(png|jpe?g|webp)/.test(u)) return false; // miniaturas: permitidas pero baja prioridad
  return false;
}

function normalizedName(url) {
  try {
    const p = new URL(url).pathname;
    let base = path.basename(p) || 'asset';
    base = base.replace(/[^a-zA-Z0-9._-]/g, '_');
    return base.slice(0, 120);
  } catch { return 'asset'; }
}

async function fetchBuf(url) {
  const ctrl = new AbortController();
  const id = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, { headers: { 'User-Agent': UA }, redirect: 'follow', signal: ctrl.signal });
    const buf = Buffer.from(await res.arrayBuffer());
    return { status: res.status, mime: res.headers.get('content-type') || '', buf };
  } finally { clearTimeout(id); }
}

function csvCell(s) { return `"${String(s ?? '').replace(/"/g, '""')}"`; }

async function main() {
  if (!(await exists(JSON_DIR))) { console.error('Falta data/json/. Ejecuta antes parse-html.mjs'); process.exit(1); }
  await mkdir(DOC_DIR, { recursive: true });
  await mkdir(IMG_DIR, { recursive: true });

  // Reúne assets candidatos desde todos los registros parseados
  const docMap = new Map();   // url -> Set(pages)
  const imgMap = new Map();   // url -> { pages:Set, alt }
  const files = (await readdir(JSON_DIR)).filter(f => f.endsWith('.json'));
  for (const f of files) {
    const rec = JSON.parse(await readFile(path.join(JSON_DIR, f), 'utf8'));
    for (const d of rec.documents || []) {
      if (!docMap.has(d)) docMap.set(d, new Set());
      docMap.get(d).add(rec.url);
    }
    for (const m of rec.media_assets || []) {
      if (!m.src || isSkippableImage(m.src)) continue;
      if (!imgMap.has(m.src)) imgMap.set(m.src, { pages: new Set(), alt: m.alt || '' });
      imgMap.get(m.src).pages.add(rec.url);
      if (!imgMap.get(m.src).alt && m.alt) imgMap.get(m.src).alt = m.alt;
    }
  }

  // Prioriza imágenes: uploads (contenido real) y full-size sobre miniaturas
  const imgEntries = [...imgMap.entries()].sort((a, b) => {
    const score = u => (/\/uploads\//.test(u) ? 0 : 1) + (/-\d{1,3}x\d{1,3}\./.test(u) ? 2 : 0);
    return score(a[0]) - score(b[0]);
  });

  const rows = [];
  const captured_at = new Date().toISOString();

  // 1) documentos (todos)
  let okDocs = 0, okImgs = 0, errors = 0;
  for (const [url, pages] of docMap) {
    if (new URL(url).host !== HOST && !/socecol\.cl/.test(url)) { /* permitir docs externos? solo registrar */ }
    await sleep(RATE_MS);
    try {
      const { status, mime, buf } = await fetchBuf(url);
      const name = normalizedName(url);
      if (status === 200 && buf.length) { await writeFile(path.join(DOC_DIR, name), buf); okDocs++; }
      rows.push({
        source_url: [...pages][0] || '', asset_url: url, original_filename: path.basename(new URL(url).pathname),
        normalized_filename: name, mime_type: mime, size_bytes: buf.length, sha256: sha256buf(buf),
        found_on_pages: [...pages].join(' | '), alt_text: '', caption: '', asset_type: 'document',
        rights_or_usage_note: 'publicado públicamente en socecol.cl; validar autorización antes de reutilizar',
        recommended_action: 'validate_with_client', status, captured_at,
      });
      console.log(`[doc ] ${status} ${url} (${buf.length}B)`);
    } catch (e) { errors++; console.log(`[derr] ${url} -> ${e.message}`); }
  }

  // 2) imágenes clave (cap MAX_IMAGES)
  for (const [url, info] of imgEntries.slice(0, MAX_IMAGES)) {
    await sleep(RATE_MS);
    try {
      const { status, mime, buf } = await fetchBuf(url);
      const name = normalizedName(url);
      if (status === 200 && buf.length) { await writeFile(path.join(IMG_DIR, name), buf); okImgs++; }
      const type = classifyAsset(url);
      rows.push({
        source_url: [...info.pages][0] || '', asset_url: url, original_filename: path.basename(new URL(url).pathname),
        normalized_filename: name, mime_type: mime, size_bytes: buf.length, sha256: sha256buf(buf),
        found_on_pages: [...info.pages].join(' | '), alt_text: info.alt, caption: '', asset_type: type,
        rights_or_usage_note: 'publicado públicamente en socecol.cl; validar autorización antes de reutilizar',
        recommended_action: buf.length > 500000 ? 'compress' : 'reuse', status, captured_at,
      });
      console.log(`[img ] ${status} ${type} ${url} (${buf.length}B)`);
    } catch (e) { errors++; console.log(`[ierr] ${url} -> ${e.message}`); }
  }

  // media-inventory.csv
  const header = ['source_url','asset_url','original_filename','normalized_filename','mime_type','size_bytes','sha256','found_on_pages','alt_text','caption','asset_type','rights_or_usage_note','recommended_action','status','captured_at'];
  const csv = header.join(',') + '\n' + rows.map(r => header.map(h => csvCell(r[h])).join(',')).join('\n') + '\n';
  await writeFile(path.join(OUT, 'media-inventory.csv'), csv);
  await writeFile(path.join(OUT, 'media-inventory.json'), JSON.stringify(rows, null, 2));

  console.log(`\n[assets] documentos OK=${okDocs}, imágenes OK=${okImgs}, errores=${errors}`);
  console.log(`[assets] total registros media-inventory: ${rows.length}`);
  console.log(`[assets] salida: assets/documents/, assets/images/, media-inventory.csv/json`);
}

main().catch(e => { console.error('FATAL', e); process.exit(1); });
