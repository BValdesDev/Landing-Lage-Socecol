# extraction-log.md — SOCECOL content audit (bootstrap)

## Ejecución
- **Inicio (UTC):** 2026-06-03T16:18:29.922Z
- **Fin (UTC):** 2026-06-03T16:28:03.096Z
- **URL inicial:** https://www.socecol.cl/
- **Profundidad:** 1
- **User-Agent:** `C4A-SOCECOL-Audit/1.0 (+contacto: herrera.jara.cristobal@gmail.com)`
- **Rate limit:** 1500 ms entre requests, concurrencia 1
- **robots.txt:** `Disallow:` vacío → todo permitido. Sitemap declarado: https://www.socecol.cl/sitemap.xml
- **Política:** solo GET público; sin login, sin formularios, sin wp-admin/wp-login/xmlrpc.

## Métricas
- **URLs descubiertas (total):** 824
- **URLs internas vía sitemap.xml:** 502
- **Páginas capturadas (fetch realizado):** 75
- **Respuestas 2xx/3xx OK:** 75
- **Errores:** 0
- **Ruta de salida:** `socecol-content-audit/`

## Archivos generados
- `extraction-log.md` (este archivo)
- `sitemap-discovered.csv` / `sitemap-discovered.json`
- `content-inventory.csv`
- `data/raw-html/*.html` (HTML bruto, 48 archivos)

## Capturas
| status | depth | bytes | url |
|---|---|---|---|
| 200 | 0 | 86743 | https://www.socecol.cl/ |
| 200 | 1 | 79526 | https://www.socecol.cl/wp-content/uploads/2024/06/favicon-1.png |
| 200 | 1 | 37538 | https://www.socecol.cl/feed/ |
| 200 | 1 | 688 | https://www.socecol.cl/comments/feed/ |
| 200 | 1 | 97517 | https://www.socecol.cl/wp-includes/css/dist/block-library/style.min.css |
| 200 | 1 | 291 | https://www.socecol.cl/wp-includes/css/classic-themes.min.css |
| 200 | 1 | 53435 | https://www.socecol.cl/wp-content/plugins/redux-framework/redux-core/assets/css/extendify-utilities.css?ver=4.4.10 |
| 200 | 1 | 127480 | https://www.socecol.cl/wp-content/plugins/socialfans-counter/assets/css/socialfans-style.css?ver=4.4 |
| 200 | 1 | 29063 | https://www.socecol.cl/wp-content/plugins/socialfans-counter/assets/css/font-awesome.min.css?ver=4.4 |
| 200 | 1 | 23739 | https://www.socecol.cl/wp-content/themes/edition/css/font-awesome/css/font-awesome.min.css?ver=4.3.0 |
| 200 | 1 | 97352 | https://www.socecol.cl/wp-content/themes/edition/css/bootstrap.min.css |
| 200 | 1 | 297939 | https://www.socecol.cl/wp-content/themes/edition/style.css |
| 200 | 1 | 691 | https://www.socecol.cl/wp-content/themes/edition/css/ie8.css?ver=1.7.2 |
| 200 | 1 | 30028 | https://www.socecol.cl/wp-content/plugins/themewich-shortcodes/css/themewich-shortcodes.css |
| 200 | 1 | 218921 | https://www.socecol.cl/wp-json/ |
| 200 | 1 | 5328 | https://www.socecol.cl/wp-json/wp/v2/pages/698 |
| 200 | 1 | 1045 | https://www.socecol.cl/wp-includes/wlwmanifest.xml |
| 200 | 1 | 2398 | https://www.socecol.cl/wp-json/oembed/1.0/embed?url=https%3A%2F%2Fwww.socecol.cl%2F |
| 200 | 1 | 61677 | https://www.socecol.cl/historia/ |
| 200 | 1 | 62033 | https://www.socecol.cl/mision-y-vision/ |
| 200 | 1 | 74624 | https://www.socecol.cl/directiva/ |
| 200 | 1 | 73094 | https://www.socecol.cl/directivas-pasadas/ |
| 200 | 1 | 61626 | https://www.socecol.cl/hagase-socio/ |
| 200 | 1 | 101526 | https://www.socecol.cl/listado-socios/ |
| 200 | 1 | 64699 | https://www.socecol.cl/premio-patricio-sanchez/ |
| 200 | 1 | 60809 | https://www.socecol.cl/xxx-reunion-anual-2024/ |
| 200 | 1 | 82115 | https://www.socecol.cl/xxix-reunion-anual-2023/ |
| 200 | 1 | 62368 | https://www.socecol.cl/reunion-anual-2022/ |
| 200 | 1 | 62068 | https://www.socecol.cl/reunion-anual-2021/ |
| 200 | 1 | 61136 | https://www.socecol.cl/reunion-anual-2019/ |
| 200 | 1 | 89409 | https://www.socecol.cl/xxv-reunion-anual-la-sociedad-ecologia-chile-2018/ |
| 200 | 1 | 70728 | https://www.socecol.cl/reunion-anual-2017/ |
| 200 | 1 | 60668 | https://www.socecol.cl/reunion-anual-2015/ |
| 200 | 1 | 60345 | https://www.socecol.cl/reunion-anual-2014/ |
| 200 | 1 | 63271 | https://www.socecol.cl/reunion-binacional-2013/ |
| 200 | 1 | 62820 | https://www.socecol.cl/reunion-anual-2012/ |
| 200 | 1 | 61272 | https://www.socecol.cl/acta-de-reuniones/ |
| 200 | 1 | 69227 | https://www.socecol.cl/enlaces/ |
| 200 | 1 | 58627 | https://www.socecol.cl/estatutos/ |
| 200 | 1 | 58809 | https://www.socecol.cl/proceso-de-membresia/ |
| 200 | 1 | 83790 | https://www.socecol.cl/noticias/ |
| 200 | 1 | 94480 | https://www.socecol.cl/obituario/ |
| 200 | 1 | 89353 | https://www.socecol.cl/contacto/ |
| 200 | 1 | 63992 | https://www.socecol.cl/english-version/ |
| 200 | 1 | 77639 | https://www.socecol.cl/category/informacion/ |
| 200 | 1 | 77567 | https://www.socecol.cl/category/noticias/ |
| 200 | 1 | 84562 | https://www.socecol.cl/comunicado-de-la-sociedad-de-ecologia-de-chile/ |
| 200 | 1 | 84316 | https://www.socecol.cl/ricardo-rozzi-en-ee-uu-no-podemos-usar-el-termino-cambio-climatico-nos-estan-censurando/ |
| 200 | 1 | 77172 | https://www.socecol.cl/category/destacados/ |
| 200 | 1 | 83843 | https://www.socecol.cl/i-reunion-trinacional-de-ecologia/ |
| 200 | 1 | 84793 | https://www.socecol.cl/reglamento-que-regula-la-clasificacion-de-ecosistemas-segun-estado-de-conservacion-y-la-elaboracion-de-los-planes-de-manejo-para-la-conservacion-de-ecosistemas-amenazados/ |
| 200 | 1 | 86143 | https://www.socecol.cl/minuta-posicion-de-socecol-sobre-el-proyecto-de-ley-sernafor-y-su-impacto-en-la-conservacion-de-la-biodiversidad/ |
| 200 | 1 | 76480 | https://www.socecol.cl/?paged_section=2%2F |
| 200 | 1 | 77274 | https://www.socecol.cl/?paged_section=3%2F |
| 200 | 1 | 69538 | https://www.socecol.cl/?paged_section=78%2F |
| 200 | 1 | 86880 | https://www.socecol.cl/formulario-para-publicacion-de-papers-de-socias-y-socios/ |
| 200 | 1 | 83987 | https://www.socecol.cl/incendios-forestales-catastroficos-que-nuevamente-afectan-el-sur-de-chile/ |
| 200 | 1 | 78613 | https://www.socecol.cl/author/sociedad-de-ecologia-de-chile/ |
| 200 | 1 | 78580 | https://www.socecol.cl/category/declaraciones-de-la-socecol/ |
| 200 | 1 | 92117 | https://www.socecol.cl/declaracion-publica-rechazo-acuicultura-aps/ |
| 200 | 1 | 87506 | https://www.socecol.cl/declaracion-publica-la-agenda-politica-debe-abordar-decididamente-la-crisis-climatica-y-ambiental/ |
| 200 | 1 | 93284 | https://www.socecol.cl/declaracion-publica-llamado-urgente-a-suspender-el-uso-de-especies-exoticas-para-la-forestacion-dirigida-a-la-captura-de-carbono-en-la-patagonia-chilena/ |
| 200 | 1 | 72725 | https://www.socecol.cl/category/seccion/ |
| 200 | 1 | 61567 | http://www.socecol.cl/hagase-socio/ |
| 200 | 1 | 83731 | http://www.socecol.cl/noticias/ |
| 200 | 1 | 2064 | https://www.socecol.cl/wp-content/plugins/accordions/assets/frontend/css/style.css |
| 200 | 1 | 37326 | https://www.socecol.cl/wp-content/plugins/accordions/assets/frontend/css/jquery-ui.css |
| 200 | 1 | 1917 | https://www.socecol.cl/wp-content/plugins/accordions/assets/global/css/themes.style.css |
| 200 | 1 | 70942 | https://www.socecol.cl/wp-content/plugins/accordions/assets/global/css/font-awesome-5.css |
| 200 | 1 | 896 | https://www.socecol.cl/wp-content/plugins/nextgen-gallery/static/GalleryDisplay/trigger_buttons.css?ver=3.55 |
| 200 | 1 | 5419 | https://www.socecol.cl/wp-content/plugins/nextgen-gallery/static/Lightbox/simplelightbox/simple-lightbox.css?ver=3.55 |
| 200 | 1 | 26702 | https://www.socecol.cl/wp-content/plugins/nextgen-gallery/static/FontAwesome/css/v4-shims.min.css |
| 200 | 1 | 59305 | https://www.socecol.cl/wp-content/plugins/nextgen-gallery/static/FontAwesome/css/all.min.css |
| 200 | 1 | 1668 | https://www.socecol.cl/wp-content/plugins/nextgen-gallery/static/GalleryDisplay/pagination_style.css?ver=3.55 |
| 200 | 1 | 8072 | https://www.socecol.cl/wp-content/plugins/nextgen-gallery/static/Thumbnails/nextgen_basic_thumbnails.css?ver=3.55 |

## Continuar a profundidad 5
```bash
cd socecol-content-audit/scripts && node crawl-socecol.mjs --depth=5
```
> Para depth completo se recomienda añadir extracción de texto limpio (Readability/Cheerio),
> descarga de assets (PDF/imágenes) con hash SHA-256 y screenshots (Playwright), según el prompt técnico.
