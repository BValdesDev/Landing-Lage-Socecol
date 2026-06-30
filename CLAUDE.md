# CLAUDE.md — Bitácora y guía del proyecto SOCECOL Landing / Content Audit

> **Cliente:** Sociedad de Ecología de Chile (SOCECOL) · **Proveedor:** Cyber Security For All SpA (C4A)
> **Sitio origen:** https://www.socecol.cl/ · **Repo:** https://github.com/cherrera0001/SOCECOL-Landingpage
> **Objetivo global:** extraer, auditar y versionar todo el contenido público de socecol.cl para construir
> una nueva landing institucional sin perder memoria histórica, y preparar la base para una plataforma propia
> (congresos, socios, pagos, certificados).

Este archivo es la **memoria de trabajo** del proyecto: qué se hizo, cómo está organizado y qué falta.
Mantenerlo actualizado al final de cada sesión.

---

## 1. Estado del repositorio

- **Rama activa:** `master` (rastrea `origin/master`).
- **Rama residual:** `main` (vacía, de cuando el remoto no tenía commits). *Pendiente: eliminar.*
- **Remote:** `origin → https://github.com/cherrera0001/SOCECOL-Landingpage.git`
- **Regla:** no hacer `push` ni cambios destructivos sin pedirlo explícitamente.

### Estructura actual
```text
SOCECOL-Landingpage/
├── CLAUDE.md                                  # este archivo
├── .gitignore
├── prompt_claude_leer_md_raiz.md              # lista de tareas de arranque
├── prompt_tecnico_extraccion_socecol_c4a.md   # brief técnico maestro (spec del proyecto)
├── logo/
└── socecol-content-audit/                      # workspace de auditoría de contenido
    ├── extraction-log.md                       # evidencia de ejecución (métricas)
    ├── content-inventory.csv / .json           # inventario de capturas
    ├── sitemap-discovered.csv / .json          # URLs descubiertas
    ├── media-inventory.csv / .json             # assets descargados + SHA-256  (pendiente)
    ├── data/
    │   ├── raw-html/                            # HTML bruto por página
    │   ├── json/                                # 1 registro JSON por página (esquema §6) (pendiente)
    │   └── clean-md/                            # markdown limpio por página (pendiente)
    ├── assets/
    │   ├── documents/                           # PDF/DOC descargados (pendiente)
    │   └── images/                              # imágenes clave descargadas (pendiente)
    ├── pdf socecol/                               # PDFs descargados del sitio (51 archivos)
    └── scripts/
        ├── crawl-socecol.mjs                    # crawler (depth configurable)
        ├── parse-html.mjs                       # parser HTML → JSON/MD
        ├── download-assets.mjs                  # descarga + hash de assets
        └── download-pdfs-socecol.mjs            # descarga masiva de PDFs → pdf socecol/
```

---

## 2. Trabajo realizado — 2026-06-03

### 2.1 Acceso y sincronización del repo
1. **Diagnóstico de acceso:** `git` v2.42 OK; el remoto daba `404 Repository not found`. Se verificó vía API
   que el usuario `cherrera0001` existe pero el repo no era público / no estaba accesible.
2. **Autenticación:** se detectó credencial previa de otra cuenta (`BValdesDev`). Se resolvió el acceso
   (token/credenciales del usuario) y se clonó a `C:\Users\Brayatan\Desktop\Socecool\SOCECOL-Landingpage`.
3. **Sincronización:** el contenido vivía en la rama `master` (no `main`). `fetch` + `checkout master`
   trajo 56 archivos versionados. Commit base: `ca36cde "Commit inicial: auditoría de contenido SOCECOL + assets"`.

### 2.2 Lectura de briefs
- Leídos `prompt_claude_leer_md_raiz.md` (tareas de arranque) y `prompt_tecnico_extraccion_socecol_c4a.md`
  (548 líneas: spec completa de extracción, esquemas JSON, auditorías SEO/A11y/seguridad, mapa editorial, backlog).
- Confirmado el bootstrap previo en `extraction-log.md`: crawl depth 1 → 824 URLs descubiertas, 75 capturas, 0 errores.

### 2.3 Construcción del pipeline de extracción
- **`crawl-socecol.mjs` (mejorado):** a profundidad 5 se enfoca en HTML **editorial** (filtra CSS/JS/feeds/
  wp-json/wp-includes/plugins/themes como no-páginas), **siembra la cola con los URLs editoriales del sitemap**
  (502 internas) y emite además `content-inventory.json`.
- **`parse-html.mjs` (nuevo):** por cada HTML genera un registro JSON según el **esquema obligatorio (§6)**:
  url/canonical/title/h1/meta/lang/page_type/clean_text/links/media/documents/emails/SEO+A11y issues/hash.
  Salidas: `data/json/<slug>.json`, `data/clean-md/<slug>.md`, `content-inventory-parsed.json`.
- **`download-assets.mjs` (nuevo):** descarga documentos (PDF/DOC/XLS) e imágenes clave (cap configurable),
  calcula **SHA-256**, clasifica el asset y genera `media-inventory.csv/.json` (esquema de assets §6).

### 2.4 Ejecución
- `node crawl-socecol.mjs --depth=5` lanzado (red real, rate limit 1500 ms, concurrencia 1).
  **En curso** al cierre de esta entrada: sembrando 502 URLs editoriales del sitemap + expansión por enlaces.

---

## 3. Planificación / Roadmap

Prioridades alineadas con el backlog del brief técnico (§14).

| Fase | Foco | Estado |
|------|------|--------|
| **P0** | Preservación: crawl completo, inventario de URLs, descarga de assets, hashes, backup | 🔄 En curso |
| **P1** | Orden institucional: historia, misión/visión, directiva, membresía, estatutos, contacto | ⏳ Pendiente |
| **P2** | Congreso y comunidad: reuniones anuales, premios, libros de resúmenes, noticias, declaraciones | ⏳ Pendiente |
| **P3** | Rediseño: arquitectura de información, nueva landing, componentes, SEO, A11y, performance | ⏳ Pendiente |
| **P4** | Plataforma C4A: portal de congreso, registro, pagos, abstracts, certificados, newsletter, back-office | ⏳ Pendiente |

### Pipeline objetivo de esta etapa (P0)
```bash
cd socecol-content-audit/scripts
node crawl-socecol.mjs --depth=5     # 1. barrido editorial
node parse-html.mjs                  # 2. HTML → JSON/MD por página
node download-assets.mjs             # 3. descarga + hash de PDFs/imágenes
```

---

## 4. Pendientes (próximos pasos concretos)

### Inmediatos (cerrar P0)
- [ ] **Esperar fin del crawl depth 5** y verificar métricas en `extraction-log.md`.
- [ ] Ejecutar `parse-html.mjs` → generar `data/json/` (1 registro por página) y `data/clean-md/`.
- [x] **Descargar PDFs** → `pdf socecol/` (51/52 OK; 1 enlace roto en el sitio origen).
- [ ] Ejecutar `download-assets.mjs` → `assets/documents/`, `assets/images/`, `media-inventory.csv`.
- [ ] Actualizar `extraction-log.md` con **métricas finales**: total páginas, noticias estimadas,
      documentos, imágenes, enlaces rotos, duración.
- [ ] Generar **informe ejecutivo** (markdown): resumen + backlog P1–P4 + dudas para validar con SOCECOL.

### Auditorías derivadas (del brief, aún no generadas)
- [ ] `seo-audit.md` (titles, H1, meta, canonical, OG, imágenes sin ALT, enlaces rotos, duplicados).
- [ ] `accessibility-audit.md` (WCAG 2.2 AA: contraste, ALT, labels, orden semántico, `lang`).
- [ ] `security-observations.md` (cabeceras, HTTPS, cookies, exposición de correos, WordPress/plugins visibles).
- [ ] `broken-links.csv` y `redirects.csv`.
- [ ] `migration-risks.md`.

### Rediseño (P3)
- [ ] `landingpage-content-map.md`, `proposed-information-architecture.md`, `editorial-rewrite-draft.md`.
- [ ] `landingpage/`: `landing-brief.md`, `homepage-wireframe.md`, `copy-v1.md`, `component-map.md`, `implementation-notes.md`.

### Higiene del repo
- [ ] Eliminar rama local `main` vacía (dejar solo `master`).
- [ ] Añadir `package.json` (aunque los scripts no tengan dependencias, documentar `node >=22` y comandos).
- [ ] Revisar `.gitignore` para no versionar `assets/` pesados ni `data/raw-html/` si crecen demasiado
      (decidir política de versionado de binarios con el cliente).

---

## 5. Reglas y política (no negociables)

- **Scraping ético:** respetar `robots.txt` (Disallow vacío → permitido), rate limit conservador (1500 ms),
  concurrencia 1, User-Agent identificado con contacto.
- **Solo contenido público:** sin login, sin formularios, sin `wp-admin`/`wp-login`/`xmlrpc`, sin fuzzing,
  sin enumeración agresiva, sin pruebas ofensivas.
- **Trazabilidad:** registrar URL, estado HTTP, fecha/hora, tipo, hash SHA-256 de cada captura/asset.
- **No inventar contenido institucional.** Separar siempre: *contenido extraído* / *propuesta editorial* /
  *pendiente de validación por SOCECOL*.
- **Git:** sin `push` ni cambios destructivos salvo petición explícita.

---

## 6. Comandos útiles

```bash
# Estado git
git -C "C:/Users/Brayatan/Desktop/Socecool/SOCECOL-Landingpage" status -sb
git -C "..." remote -v && git -C "..." branch -a

# Pipeline de extracción (desde socecol-content-audit/scripts)
node crawl-socecol.mjs --depth=5
node parse-html.mjs
node download-assets.mjs --max-images=80
node download-pdfs-socecol.mjs       # PDFs → pdf socecol/

# Re-ejecutar solo descubrimiento/inventario sin re-descargar todo: ajustar --depth
```

---

## 7. Notas / decisiones abiertas para validar con SOCECOL

- Política de versionado de binarios (PDFs/imágenes) en Git vs. almacenamiento externo.
- Confirmar autorización de reutilización de imágenes y documentos en el rediseño.
- Definir dominio/subdominios objetivo: `www` (landing) · `congreso` · `socios` · `admin`.
- Validar qué contenido es vigente vs. histórico/archivo antes de publicar.

---

## 8. Sesión 2026-06-30 — Reconstrucción del feed de Noticias

**Problema:** la sección Noticias (`/noticias`) llegaba sólo a 24 páginas y, tras el "punto de
quiebre" (ago-2021: *Limpieza del tinderbox* / *Declaración especies exóticas*), el JSON listaba
páginas estáticas del menú (Contacto, Directiva, Acta de reuniones…) como si fueran noticias.

**Diagnóstico:** el archivo (117 entradas) = 91 noticias reales + 26 páginas institucionales que
se colaron desde el **sidebar** del crawl. La cifra de "78 páginas" del cliente corresponde a la
categoría **`/category/informacion/`** del sitio origen (hoy 97 págs / ~381 posts), **no** a
`/category/noticias/` (sólo 23 págs / 89 posts). Las categorías se solapan.

**Decisión (cliente):** el feed de Noticias = categoría `informacion`; limpieza por lista blanca
conservando el `raw-html`.

**Hecho:**
- `scripts/sync-news.mjs` (nuevo): recorre `/category/<cat>/` (auto-descubre última página vía
  `.isobrick h2.title a`, que excluye el menú), descarga faltantes (resumible, rate-limit 1200 ms,
  UA identificado) y escribe `data/news-order.json` (lista blanca ordenada por el feed del sitio).
  Descargados **298/298** posts faltantes, 0 fallidos.
- `scripts/parse-local-html.mjs`: ahora filtra a la lista blanca, ordena por el orden del sitio,
  y descarta páginas institucionales (`INSTITUTIONAL_SLUGS`) y ruido de adjuntos 2011
  (`NOISE_TITLE_RE`: títulos "3", "Home", "slider", "imagen 1").
- Resultado: `data/socecol-articles-archive.json` = **372 noticias limpias (2011–2026)** →
  **75 páginas** (paginación dinámica, 5/pág). `tsc --noEmit` OK; `next build` OK (381 páginas).

**Comandos:**
```bash
cd socecol-content-audit/scripts
node sync-news.mjs --dry-run     # diagnóstico (qué falta)
node sync-news.mjs               # descarga faltantes + news-order.json
node parse-local-html.mjs        # reconstruye el archivo filtrado/ordenado
```

**Pendiente opcional:** dedupe de `carta-aclaratoria-bernabe-santelices…` (el sitio origen lista 2
versiones); re-ejecutar `sync-news.mjs` periódicamente para capturar posts nuevos.

---

_Última actualización: 2026-06-30 — feed de Noticias reconstruido: 372 artículos limpios (2011–2026),
75 páginas; nuevo `sync-news.mjs` + filtros en `parse-local-html.mjs`. Antes: 2026-06-10, 51 PDFs._
