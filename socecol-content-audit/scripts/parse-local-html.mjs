// parse-local-html.mjs — Procesa los HTML locales ya descargados (data/raw-html/*.html)
// y consolida todos los artículos del sitio SOCECOL en un único JSON estructurado.
// NO realiza peticiones HTTP: trabaja 100% sobre los archivos locales.
//
// Salida: data/socecol-articles-archive.json
//   { generated_at, source, total, by_category, articles: [
//       { id, slug, source_url, title, date_raw, date_published, date_modified,
//         category, tags, main_image_url, summary,
//         content: { html, text, word_count, inscription_links[], pdf_attachments[] } }
//   ] }
//
// Uso (desde socecol-content-audit/scripts):  node parse-local-html.mjs
// Requiere: cheerio (declarado en socecol-content-audit/package.json). Node 22+.

import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as cheerio from 'cheerio';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');            // socecol-content-audit/
const RAW_DIR = path.join(ROOT, 'data', 'raw-html');
const OUT_FILE = path.join(ROOT, 'data', 'socecol-articles-archive.json');
const ORDER_FILE = path.join(ROOT, 'data', 'news-order.json');   // lista blanca del feed (sync-news.mjs)
const HOST = 'www.socecol.cl';

/**
 * Carga la lista blanca de noticias generada por sync-news.mjs.
 * Devuelve { set, order } donde `order` mapea slug → posición en el feed del sitio.
 * Si el archivo no existe, devuelve null y el parser cae a su comportamiento anterior
 * (incluir todo lo que parezca artículo, ordenado por fecha).
 */
async function loadWhitelist() {
  try {
    const raw = await readFile(ORDER_FILE, 'utf8');
    const data = JSON.parse(raw);
    const order = new Map();
    for (const s of data.slugs || []) order.set(s.slug, s.order);
    if (order.size === 0) return null;
    return { set: new Set(order.keys()), order, source: data.source };
  } catch {
    return null;
  }
}

// Páginas de listado/archivo o fragmentos de plantilla que NO son artículos individuales.
// `section__*` son bloques de layout del tema WordPress (carouseles, grids), sin contenido propio.
const LISTING_RE = /^(category|author|tag|section)__|(^|[-_])paged([-_]|$)/i;

// Ruido de origen: posts-adjunto de imagen / configuración de slider de los inicios del sitio
// (2011) cuyo "título" es un número suelto, "Home", "slider" o "imagen N". No son noticias.
const NOISE_TITLE_RE = /^(\d{1,4}|home|slider|imagen\s*\d*)$/i;

// Páginas institucionales que el editor asignó por error a la categoría de prensa
// (aparecen en el feed del sitio pero son ítems de menú, no noticias).
const INSTITUTIONAL_SLUGS = new Set([
  'noticias', 'hagase-socio', 'contacto', 'directiva', 'directivas-pasadas',
  'acta-de-reuniones', 'estatutos', 'historia', 'mision-y-vision',
  'listado-socios', 'proceso-de-membresia', 'enlaces',
]);

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Fecha relativa en español a partir de una fecha ISO, relativa a `now`. */
function relativeEs(iso, now) {
  if (!iso) return '';
  const then = new Date(iso);
  if (Number.isNaN(then.getTime())) return '';
  const days = Math.floor((now - then.getTime()) / 86_400_000);
  if (days < 1) return 'Hoy';
  if (days < 2) return 'Hace 1 día';
  if (days < 30) return `Hace ${days} días`;
  const months = Math.floor(days / 30);
  if (months < 2) return 'Hace 1 mes';
  if (months < 12) return `Hace ${months} meses`;
  const years = Math.floor(days / 365);
  return years < 2 ? 'Hace 1 año' : `Hace ${years} años`;
}

/** Quita el sufijo institucional del title/og:title. */
function cleanTitle(t) {
  return (t || '')
    .replace(/\s*[-–|]\s*Sociedad de Ecología de Chile\s*$/i, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Convierte un href relativo/absoluto en URL absoluta sobre el host del sitio. */
function absolutize(href, base) {
  try {
    return new URL(href, base).toString();
  } catch {
    return null;
  }
}

/** slug a partir de la URL canónica (último segmento de path). */
function slugFromUrl(url, fallback) {
  try {
    const p = new URL(url).pathname.replace(/\/+$/, '');
    const seg = p.split('/').filter(Boolean).pop();
    return seg || fallback;
  } catch {
    return fallback;
  }
}

const INSCRIPTION_TEXT_RE = /inscr[ií]b|inscripci[oó]n|reg[ií]str|formulario|postula|env[ií]a\s+tu\s+resumen|abstract|reserva/i;
const INSCRIPTION_HREF_RE = /docs\.google|forms\.gle|forms\.office|drive\.google|typeform|eventbrite|surveymonkey/i;

/**
 * Extrae el bloque de contenido principal de un artículo y lo limpia.
 * Devuelve { html, text, word_count, inscription_links, pdf_attachments }.
 */
function extractContent($, baseUrl) {
  // Contenedor principal según el tema WordPress del sitio.
  let $content = $('.postcontent.content').first();
  if (!$content.length) $content = $('.postcontentwrap').first();
  if (!$content.length) $content = $('.entry-content, article .postcontent, article').first();
  if (!$content.length) $content = $('main').first();

  // Clonar para no mutar el árbol original y eliminar ruido.
  const $c = $content.clone();
  $c.find(
    'script, style, noscript, .related-posts, .related, .post-share, .sharedaddy, ' +
    '.jp-relatedposts, .post-like, .post-nav, .author-bio, .comments, #comments, ' +
    '.social, .sharebox, .open-popup-link, nav, form'
  ).remove();

  // Para los enlaces (PDFs/inscripción) escaneamos TODO el documento sin la
  // navegación/cabecera/pie, ya que algunas plantillas de página (reuniones
  // anuales, etc.) colocan los adjuntos fuera del contenedor de contenido.
  const $doc = $('body').clone();
  $doc.find(
    'script, style, noscript, header, footer, nav, .menu, #menu, .nav, ' +
    '.sidebar, .widget, .related-posts, .related, .post-share, .sharedaddy, ' +
    '.jp-relatedposts, .social, .sharebox'
  ).remove();

  // Enlaces de inscripción / formularios y PDFs adjuntos.
  const inscription = new Map();
  const pdfs = new Map();
  $doc.find('a[href]').each((_, a) => {
    const $a = $(a);
    const rawHref = ($a.attr('href') || '').trim();
    if (!rawHref || rawHref.startsWith('#')) return;
    const href = absolutize(rawHref, baseUrl);
    if (!href) return;
    const label = $a.text().replace(/\s+/g, ' ').trim();

    if (/\.pdf(\?|#|$)/i.test(href)) {
      if (!pdfs.has(href)) {
        pdfs.set(href, {
          url: href,
          label: label || decodeURIComponent(href.split('/').pop() || '').replace(/\.pdf$/i, ''),
        });
      }
      return;
    }
    if (INSCRIPTION_HREF_RE.test(href) || (label && INSCRIPTION_TEXT_RE.test(label))) {
      if (!inscription.has(href)) inscription.set(href, { url: href, label: label || 'Inscripción' });
    }
  });

  // HTML limpio (texto enriquecido) y texto plano.
  const html = ($c.html() || '').replace(/\s+\n/g, '\n').replace(/[ \t]{2,}/g, ' ').trim();
  const text = $c.text().replace(/\s+/g, ' ').trim();

  return {
    html,
    text,
    word_count: text ? text.split(/\s+/).length : 0,
    inscription_links: [...inscription.values()],
    pdf_attachments: [...pdfs.values()],
  };
}

/** Extrae categorías y tags desde los enlaces de taxonomía del post. */
function extractTaxonomy($) {
  const categories = new Set();
  const tags = new Set();
  $('a[href*="/category/"]').each((_, a) => {
    const $a = $(a);
    const cls = $a.attr('class') || '';
    const txt = $a.text().replace(/\s+/g, ' ').trim();
    // Sólo enlaces de categoría propios del post (clase category-N), no menús.
    if (/category-\d+/.test(cls) && txt) categories.add(txt);
  });
  // Fallback: cualquier enlace /category/ con texto, si no se halló por clase.
  if (categories.size === 0) {
    $('a[href*="/category/"]').each((_, a) => {
      const txt = $(a).text().replace(/\s+/g, ' ').trim();
      const href = $(a).attr('href') || '';
      if (txt && /\/category\/[a-z0-9-]+\/?$/i.test(href) && txt.length < 40) categories.add(txt);
    });
  }
  $('a[href*="/tag/"]').each((_, a) => {
    const txt = $(a).text().replace(/\s+/g, ' ').trim();
    if (txt) tags.add(txt);
  });
  return { categories: [...categories], tags: [...tags] };
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

async function main() {
  const now = Date.now();
  const files = (await readdir(RAW_DIR)).filter((f) => f.endsWith('.html'));

  const whitelist = await loadWhitelist();
  if (whitelist) {
    console.log(`[parse-local] lista blanca activa (${whitelist.set.size} slugs) desde ${whitelist.source}`);
  } else {
    console.log('[parse-local] sin news-order.json: se incluye todo lo que parezca artículo (modo heredado).');
  }

  const articles = [];
  let skipped = 0;

  for (const file of files) {
    const slug = file.replace(/\.html$/, '');

    // Con lista blanca: el feed es EXACTAMENTE la categoría sincronizada del sitio.
    // Esto excluye páginas estáticas del menú (Contacto, Directiva, Historia, …) que
    // se colaron en el crawl, sin tener que adivinar por heurística.
    if (whitelist && !whitelist.set.has(slug)) {
      skipped++;
      continue;
    }

    // Páginas institucionales que el sitio asignó a la categoría de prensa: fuera del feed.
    if (INSTITUTIONAL_SLUGS.has(slug)) {
      skipped++;
      continue;
    }

    if (LISTING_RE.test(file)) {
      skipped++;
      continue;
    }

    const raw = await readFile(path.join(RAW_DIR, file), 'utf8');
    const $ = cheerio.load(raw);

    const og = (prop) => $(`meta[property="${prop}"]`).attr('content') || '';
    const metaName = (name) => $(`meta[name="${name}"]`).attr('content') || '';

    const ogType = og('og:type');
    const datePublished = og('article:published_time');

    // Un artículo válido tiene tipo "article" y/o fecha de publicación y/o contenedor de post.
    // Si el slug está en la lista blanca, ya está validado por el feed del sitio (incluye
    // páginas sin fecha asignadas a la categoría, p. ej. "reunion-anual-2021"): no se descarta.
    const looksLikeArticle =
      ogType === 'article' || !!datePublished || $('.postcontent.content').length > 0;
    if (!whitelist && !looksLikeArticle) {
      skipped++;
      continue;
    }

    const canonical =
      $('link[rel="canonical"]').attr('href') ||
      og('og:url') ||
      `https://${HOST}/${file.replace(/\.html$/, '')}/`;

    const title =
      cleanTitle(og('og:title')) ||
      cleanTitle($('.title.entry-title').first().text()) ||
      cleanTitle($('title').first().text()) ||
      cleanTitle($('h1').first().text());

    // Descarta posts-adjunto/slider de 2011 (título "3", "Home", "slider", "imagen 1").
    if (NOISE_TITLE_RE.test(title.trim())) {
      skipped++;
      continue;
    }

    const dateModified = og('article:modified_time');
    const rawImage = og('og:image') || $('img.wp-post-image').first().attr('src') || '';
    const mainImage = rawImage ? absolutize(rawImage, canonical) || rawImage : '';
    const summary = (og('og:description') || metaName('description') || '')
      .replace(/\s*\[?\.\.\.\]?\s*Leer m[aá]s\s*$/i, '')
      .replace(/\s+/g, ' ')
      .trim();

    const { categories, tags } = extractTaxonomy($);
    const content = extractContent($, canonical);

    articles.push({
      id: slugFromUrl(canonical, file.replace(/\.html$/, '')),
      slug: file.replace(/\.html$/, ''),
      source_url: canonical,
      source_file: path.join('data', 'raw-html', file),
      title,
      date_raw: relativeEs(datePublished, now),
      date_published: datePublished || '',
      date_modified: dateModified || '',
      category: categories[0] || '',
      categories,
      tags,
      main_image_url: mainImage,
      summary,
      content,
    });
  }

  // Orden del feed:
  //  - Con lista blanca: respetamos el orden cronológico del propio sitio (más reciente
  //    primero), que ya viene resuelto en news-order.json. Esto coloca correctamente
  //    incluso las páginas sin `date_published`.
  //  - Sin lista blanca: orden por fecha desc; los sin fecha al final por título.
  if (whitelist) {
    articles.sort((a, b) => {
      const oa = whitelist.order.get(a.slug) ?? Number.MAX_SAFE_INTEGER;
      const ob = whitelist.order.get(b.slug) ?? Number.MAX_SAFE_INTEGER;
      return oa - ob;
    });
  } else {
    articles.sort((a, b) => {
      if (a.date_published && b.date_published) return b.date_published.localeCompare(a.date_published);
      if (a.date_published) return -1;
      if (b.date_published) return 1;
      return a.title.localeCompare(b.title, 'es');
    });
  }

  const by_category = {};
  for (const a of articles) {
    const key = a.category || '(sin categoría)';
    by_category[key] = (by_category[key] || 0) + 1;
  }

  const out = {
    generated_at: new Date(now).toISOString(),
    source: `local raw-html (${HOST})`,
    total: articles.length,
    files_scanned: files.length,
    files_skipped: skipped,
    by_category,
    articles,
  };

  await writeFile(OUT_FILE, JSON.stringify(out, null, 2), 'utf8');

  const withPdfs = articles.filter((a) => a.content.pdf_attachments.length).length;
  const withInscription = articles.filter((a) => a.content.inscription_links.length).length;

  console.log(`[parse-local] archivos escaneados : ${files.length}`);
  console.log(`[parse-local] listados omitidos    : ${skipped}`);
  console.log(`[parse-local] artículos extraídos  : ${articles.length}`);
  console.log(`[parse-local] con PDFs adjuntos     : ${withPdfs}`);
  console.log(`[parse-local] con inscripción       : ${withInscription}`);
  console.log(`[parse-local] por categoría         :`, by_category);
  console.log(`[parse-local] salida                : ${path.relative(ROOT, OUT_FILE)}`);
}

main().catch((e) => {
  console.error('FATAL', e);
  process.exit(1);
});
