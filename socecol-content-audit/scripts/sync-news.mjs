// sync-news.mjs — Sincroniza el archivo de noticias con el feed real de socecol.cl.
//
// Qué hace:
//   1. Recorre el listado paginado de una categoría (por defecto /category/informacion/,
//      el resumen de prensa que alimenta la sección Noticias del nuevo sitio) descubriendo
//      la última página automáticamente, y obtiene en el orden cronológico del propio
//      sitio los permalinks de TODOS los posts (contenedores `.isobrick`).
//      Esto excluye por construcción los enlaces del menú institucional
//      (Contacto, Directiva, Historia, etc.), que viven en el sidebar y NO en la grilla.
//   2. Compara contra el HTML que ya tenemos en data/raw-html/ y descarga sólo los
//      posts faltantes (resumible: si el .html ya existe, lo omite).
//   3. Escribe data/news-order.json con la lista blanca ordenada de slugs de noticias,
//      que parse-local-html.mjs usa para filtrar y ordenar el feed (quita páginas estáticas).
//
// Ética (ver CLAUDE.md §5): sólo contenido público, User-Agent identificado,
// rate limit conservador, concurrencia 1. No toca wp-admin/login/formularios.
//
// Uso (desde socecol-content-audit/scripts):
//   node sync-news.mjs --dry-run                 # diagnostica /category/informacion/
//   node sync-news.mjs                           # descarga faltantes + escribe news-order.json
//   node sync-news.mjs --category=noticias       # usa otra categoría
//   node sync-news.mjs --category=informacion --dry-run
//
// Requiere: cheerio (en socecol-content-audit/package.json). Node 22+.

import { readdir, readFile, writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as cheerio from "cheerio";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const RAW_DIR = path.join(ROOT, "data", "raw-html");
const ORDER_FILE = path.join(ROOT, "data", "news-order.json");

const HOST = "https://www.socecol.cl";
const UA = "SOCECOL-content-audit/1.0 (+secretariasocecol@gmail.com)";
const RATE_MS = 1200;       // pausa entre peticiones
const MAX_PAGES = 200;      // tope de seguridad para el descubrimiento

const DRY_RUN = process.argv.includes("--dry-run");
const catArg = process.argv.find((a) => a.startsWith("--category="));
const CATEGORY = (catArg ? catArg.split("=")[1] : "informacion").replace(/^\/|\/$/g, "");
const LIST_BASE = `${HOST}/category/${CATEGORY}/`;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function slugFromUrl(u) {
  return u.replace(/[#?].*$/, "").replace(/\/+$/, "").split("/").pop();
}

async function fetchText(url) {
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  return { status: res.status, text: res.status === 200 ? await res.text() : "" };
}

/** Permalinks de posts dentro de la grilla de la página de listado (no el menú). */
function postLinksFromListing(html) {
  const $ = cheerio.load(html);
  const slugs = [];
  $(".isobrick h2.title a[href]").each((_, a) => {
    const href = $(a).attr("href") || "";
    // Post = un único segmento de path en el host (descarta /category/, /page/, /tag/…).
    if (/^https?:\/\/www\.socecol\.cl\/[a-z0-9][a-z0-9-]+\/?$/i.test(href)) {
      slugs.push({ slug: slugFromUrl(href), url: href.replace(/\/?$/, "/") });
    }
  });
  return slugs;
}

async function discoverNewsOrder() {
  const order = [];
  const seen = new Set();
  for (let p = 1; p <= MAX_PAGES; p++) {
    const url = p === 1 ? LIST_BASE : `${LIST_BASE}page/${p}/`;
    const { status, text } = await fetchText(url);
    if (status === 404) break;             // pasamos la última página → fin
    if (status !== 200) {
      console.warn(`[sync] aviso: ${url} devolvió HTTP ${status}; deteniendo descubrimiento.`);
      break;
    }
    const links = postLinksFromListing(text);
    if (links.length === 0) break;          // página sin posts → fin
    let added = 0;
    for (const l of links) {
      if (!seen.has(l.slug)) { seen.add(l.slug); order.push({ ...l, page: p }); added++; }
    }
    console.log(`[sync] página ${p}: ${links.length} posts (${added} nuevos) — total ${order.length}`);
    await sleep(RATE_MS);
  }
  return order;
}

async function main() {
  if (!existsSync(RAW_DIR)) await mkdir(RAW_DIR, { recursive: true });

  console.log(`[sync] descubriendo feed de noticias en ${LIST_BASE} …`);
  const order = await discoverNewsOrder();
  console.log(`[sync] total posts de noticias en el sitio: ${order.length}`);

  const localFiles = new Set(
    (await readdir(RAW_DIR)).filter((f) => f.endsWith(".html")).map((f) => f.replace(/\.html$/, "")),
  );

  const missing = order.filter((o) => !localFiles.has(o.slug));
  console.log(`[sync] ya en raw-html/: ${order.length - missing.length} · faltantes: ${missing.length}`);

  if (missing.length) {
    console.log(`\n[sync] posts faltantes:`);
    for (const m of missing) console.log(`   - p${m.page}  ${m.slug}`);
  }

  if (DRY_RUN) {
    console.log(`\n[sync] --dry-run: no se descarga nada ni se escribe news-order.json.`);
    return;
  }

  // Descarga resumible de los faltantes.
  let ok = 0, fail = 0;
  for (const m of missing) {
    const { status, text } = await fetchText(m.url);
    if (status === 200 && text) {
      await writeFile(path.join(RAW_DIR, `${m.slug}.html`), text, "utf8");
      ok++;
      console.log(`[sync] ↓ ${m.slug} (${text.length} bytes)`);
    } else {
      fail++;
      console.warn(`[sync] ✗ ${m.slug} — HTTP ${status}`);
    }
    await sleep(RATE_MS);
  }

  // Lista blanca ordenada (slug → orden del sitio) para el parser/feed.
  const newsOrder = order.map((o, i) => ({ slug: o.slug, order: i, page: o.page }));
  await writeFile(ORDER_FILE, JSON.stringify({
    generated_at: new Date().toISOString(),
    source: LIST_BASE,
    total: newsOrder.length,
    slugs: newsOrder,
  }, null, 2), "utf8");

  console.log(`\n[sync] descargados: ${ok} · fallidos: ${fail}`);
  console.log(`[sync] lista blanca escrita: ${path.relative(ROOT, ORDER_FILE)} (${newsOrder.length} slugs)`);
  console.log(`[sync] siguiente paso: node parse-local-html.mjs`);
}

main().catch((e) => { console.error("FATAL", e); process.exit(1); });
