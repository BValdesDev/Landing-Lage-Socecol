# Prompt técnico — Extracción, auditoría de contenido y nueva landing page SOCECOL

**Cliente:** Sociedad de Ecología de Chile (SOCECOL)  
**Proveedor:** Cyber Security For All SpA (C4A)  
**Sitio origen:** https://www.socecol.cl/  
**Objetivo:** extraer, ordenar y versionar toda la información pública actualmente disponible en el portal SOCECOL para construir una nueva versión de sitio web / landing page institucional, sin perder contenido histórico, enlaces, documentos, imágenes ni estructura editorial.

---

## 1. Contexto operativo

C4A será el nuevo proveedor de servicios digitales para SOCECOL. El portal actual contiene información institucional, noticias, reuniones anuales, directiva, socios, estatutos, documentos, enlaces, contacto, obituario, versión en inglés y archivo histórico.

La nueva versión debe conservar la memoria institucional de SOCECOL y, al mismo tiempo, preparar una base moderna para una plataforma propia de gestión de congresos, socios, pagos, resúmenes, certificados y comunicaciones.

El trabajo no consiste solo en copiar textos. Debe producirse una extracción verificable, auditable y reutilizable para rediseño, migración y desarrollo posterior.

---

## 2. Rol que debes asumir

Actúa como un equipo técnico senior compuesto por:

- Arquitecto web.
- Especialista en scraping ético y migración de contenido.
- Analista SEO.
- Especialista en accesibilidad web.
- Redactor técnico institucional.
- Ingeniero de seguridad defensiva.
- Product owner para plataforma científica/académica.

Debes trabajar con criterio conservador: no inventar contenido, no alterar hechos institucionales, no publicar información privada no disponible públicamente y no ejecutar acciones destructivas sobre el sitio origen.

---

## 3. Reglas obligatorias

1. Respetar `robots.txt`, rate limits razonables y buenas prácticas de crawling.
2. No hacer fuzzing, fuerza bruta, explotación, bypass, login no autorizado ni pruebas invasivas.
3. Extraer solo contenido público accesible sin credenciales.
4. Registrar cada URL visitada, estado HTTP, fecha/hora de extracción, título, tipo de contenido y hash de contenido.
5. Conservar evidencia de origen: URL, fecha de captura, HTML bruto, texto limpio, imágenes y documentos descargados.
6. No sobrescribir datos sin generar respaldo.
7. Detectar duplicados, enlaces rotos, redirecciones, archivos pesados, imágenes sin ALT y contenido desactualizado.
8. Separar contenido vigente, histórico, legal, noticioso y material de archivo.
9. Todo contenido transformado para la nueva landing debe indicar si proviene de fuente directa o si es una propuesta editorial derivada.
10. El resultado debe quedar listo para alimentar una nueva web estática o una app moderna.

---

## 4. Alcance mínimo de extracción

Extrae y documenta todo el contenido público disponible bajo `https://www.socecol.cl/`, incluyendo como mínimo:

### 4.1 Estructura de navegación actual

- SOCECOL.
- Quiénes somos.
- Misión y Visión.
- Directiva.
- Directivas Pasadas.
- Socios.
- Hágase Socio.
- Listados de Socios.
- Premio Patricio Sánchez.
- Reuniones Anuales.
- XXX Reunión Anual 2024.
- Reuniones anteriores:
  - Reunión Anual 2023.
  - Reunión Anual 2022.
  - Reunión Anual 2021.
  - Reunión Anual 2019.
  - Reunión Anual 2018.
  - Reunión Anual 2017.
  - Reunión Anual 2015.
  - Reunión Anual 2014.
  - Reunión Binacional 2013.
  - Reunión Anual 2012.
- Media.
- Acta de reuniones.
- Enlaces.
- Estatutos.
- Proceso de membresía.
- Noticias.
- Obituario.
- Contacto.
- English Version.

### 4.2 Contenido institucional

Extraer y estructurar:

- Historia.
- Descripción institucional.
- Misión.
- Visión.
- Metas futuras.
- Modelo de financiamiento.
- Directiva vigente.
- Directivas anteriores.
- Datos de contacto públicos.
- Correos institucionales públicos.
- Textos legales o estatutarios publicados.

### 4.3 Socios y membresía

Extraer:

- Requisitos de incorporación.
- Proceso de postulación.
- Documentos asociados.
- Cuotas.
- Medios de pago publicados.
- Correos de contacto públicos para membresía y tesorería.
- Reglamento de membresía si está disponible.
- Formularios públicos enlazados.
- Listados públicos de socios, si existen.

### 4.4 Reuniones, congresos y archivo histórico

Extraer:

- Páginas de reuniones anuales.
- Programas.
- Convocatorias.
- Libros de resumen.
- Documentos PDF.
- Imágenes oficiales.
- Fechas.
- Organizadores.
- Enlaces externos.
- Formularios o plataformas de inscripción antiguas.
- Cualquier referencia útil para diseñar el nuevo módulo de congresos.

### 4.5 Noticias, declaraciones y obituarios

Extraer:

- Todas las noticias paginadas.
- Título.
- Slug.
- Fecha.
- Autor.
- Categorías.
- Etiquetas.
- Extracto.
- Cuerpo completo.
- Imagen destacada.
- Enlaces internos y externos.
- Documentos adjuntos.
- Estado del contenido: vigente, histórico, archivo, posible actualización requerida.

### 4.6 Multimedia y archivos

Descargar y catalogar:

- Imágenes.
- Logos.
- Banners.
- PDFs.
- DOC/DOCX.
- XLS/XLSX.
- Formularios.
- Archivos comprimidos si existen.
- Recursos externos embebidos.

Para cada archivo registrar:

- URL origen.
- Nombre original.
- Nombre normalizado.
- Tipo MIME.
- Tamaño.
- Hash SHA-256.
- Página donde fue encontrado.
- Uso probable: logo, noticia, documento legal, reunión anual, membresía, archivo histórico, otro.

---

## 5. Salidas esperadas

Crear una carpeta de trabajo con esta estructura:

```text
socecol-content-audit/
├── README.md
├── extraction-log.md
├── sitemap-discovered.csv
├── sitemap-discovered.json
├── content-inventory.csv
├── content-inventory.json
├── media-inventory.csv
├── broken-links.csv
├── redirects.csv
├── seo-audit.md
├── accessibility-audit.md
├── security-observations.md
├── migration-risks.md
├── landingpage-content-map.md
├── proposed-information-architecture.md
├── editorial-rewrite-draft.md
├── data/
│   ├── raw-html/
│   ├── clean-md/
│   ├── json/
│   └── screenshots/
├── assets/
│   ├── images/
│   ├── documents/
│   └── external-references/
└── landingpage/
    ├── landing-brief.md
    ├── homepage-wireframe.md
    ├── copy-v1.md
    ├── component-map.md
    └── implementation-notes.md
```

---

## 6. Esquema de datos obligatorio

Cada página extraída debe registrarse con este esquema JSON:

```json
{
  "url": "",
  "canonical_url": "",
  "status_code": 200,
  "content_type": "",
  "title": "",
  "h1": "",
  "meta_description": "",
  "language": "es",
  "breadcrumbs": [],
  "nav_section": "",
  "page_type": "institutional | news | annual_meeting | membership | document | contact | obituary | archive | other",
  "published_date": "",
  "modified_date": "",
  "author": "",
  "categories": [],
  "tags": [],
  "summary": "",
  "clean_text": "",
  "internal_links": [],
  "external_links": [],
  "media_assets": [],
  "documents": [],
  "forms_detected": [],
  "emails_detected": [],
  "phones_detected": [],
  "tables_detected": [],
  "seo_issues": [],
  "accessibility_issues": [],
  "migration_priority": "high | medium | low",
  "recommended_new_location": "",
  "notes": "",
  "content_hash_sha256": "",
  "captured_at": ""
}
```

Cada archivo descargado debe registrarse con este esquema JSON:

```json
{
  "source_url": "",
  "asset_url": "",
  "original_filename": "",
  "normalized_filename": "",
  "mime_type": "",
  "size_bytes": 0,
  "sha256": "",
  "found_on_pages": [],
  "alt_text": "",
  "caption": "",
  "asset_type": "logo | banner | profile_photo | document | form | meeting_file | news_image | other",
  "rights_or_usage_note": "publicado públicamente en socecol.cl; validar autorización antes de reutilizar en rediseño",
  "recommended_action": "reuse | compress | replace | archive | validate_with_client",
  "captured_at": ""
}
```

---

## 7. Método técnico recomendado

Usa Node.js o Python, pero prioriza una ejecución reproducible.

### Opción recomendada con Playwright + crawler controlado

1. Crear script `crawl-socecol.ts`.
2. Iniciar desde `https://www.socecol.cl/`.
3. Detectar enlaces internos bajo el mismo dominio.
4. Normalizar URLs eliminando fragmentos y parámetros innecesarios.
5. Limitar concurrencia a 2 o 3 requests.
6. Esperar carga de contenido dinámico cuando aplique.
7. Guardar HTML bruto.
8. Extraer texto limpio con Readability/Cheerio.
9. Descargar assets públicos.
10. Generar screenshot por página relevante.
11. Exportar CSV/JSON/Markdown.

### Criterios de crawling

- Profundidad inicial: 5.
- Dominio permitido: `www.socecol.cl`.
- No seguir redes sociales, Twitter/X, Facebook, YouTube u otros dominios salvo para registrarlos como enlaces externos.
- No ejecutar formularios.
- No enviar datos.
- No probar endpoints administrativos.
- No acceder a `/wp-admin`, `/wp-login.php` ni rutas privadas.
- Detectar si el portal es WordPress y registrar versión solo si es visible públicamente, sin enumeración agresiva.

---

## 8. Auditoría SEO mínima

Para cada página revisar:

- Title presente y longitud.
- H1 único.
- Meta description.
- Slug legible.
- Canonical.
- Open Graph.
- Imágenes sin ALT.
- Jerarquía H2/H3.
- Enlaces internos rotos.
- Enlaces externos rotos.
- Páginas huérfanas.
- Duplicidad de títulos.
- Duplicidad de meta descriptions.
- Contenido muy corto.
- Fechas ausentes en noticias.
- Paginación de noticias.
- Sitemap XML si existe.
- Robots.txt.
- Rendimiento básico percibido.

---

## 9. Auditoría de accesibilidad mínima

Revisar:

- Contraste básico.
- ALT en imágenes.
- Labels en formularios.
- Navegación por teclado.
- Orden semántico de encabezados.
- Texto de enlaces no descriptivos, como “Leer más”.
- Tamaños de fuente.
- Uso de idioma `lang`.
- Componentes que requieren JavaScript para contenido esencial.
- Problemas relevantes para WCAG 2.2 nivel AA.

---

## 10. Observaciones de seguridad defensiva

Generar un archivo `security-observations.md` solo con observaciones pasivas:

- Cabeceras HTTP visibles.
- HTTPS.
- Formularios públicos.
- Dependencias visibles.
- Cookies visibles.
- Exposición de correos públicos.
- Riesgos de spam por correos en texto plano.
- Presencia de WordPress o plugins solo si aparece públicamente.
- Recomendaciones defensivas para la nueva versión.

No ejecutar pruebas ofensivas. No explotar nada. No enumerar usuarios. No intentar credenciales.

---

## 11. Mapa editorial para nueva landing page

Con la información extraída, proponer una arquitectura simple para la nueva landing institucional:

### Home

- Hero institucional.
- Qué es SOCECOL.
- Misión y visión.
- Próximo congreso / reunión anual.
- Membresía.
- Noticias destacadas.
- Declaraciones públicas.
- Directiva.
- Recursos y documentos.
- Contacto.

### Secciones recomendadas

- Institución.
- Directiva.
- Membresía.
- Reuniones Anuales.
- Noticias y Declaraciones.
- Premios.
- Documentos.
- Contacto.

### Plataforma futura

Considerar que C4A puede desarrollar una plataforma propia para:

- Registro de asistentes.
- Recepción de resúmenes.
- Revisión por comité científico.
- Pagos directos.
- Emisión de certificados.
- Libro de resúmenes.
- Newsletter.
- Back-office administrativo.

La landing debe poder convivir con esta plataforma mediante subdominio, por ejemplo:

```text
www.socecol.cl          -> sitio institucional / landing
congreso.socecol.cl     -> plataforma de congreso
socios.socecol.cl       -> portal de membresía futura
admin.socecol.cl        -> administración protegida
```

---

## 12. Criterios para reescritura editorial

El texto propuesto para la nueva web debe ser:

- Institucional.
- Científico.
- Sobrio.
- Claro.
- No comercial.
- Respetuoso de la historia de SOCECOL.
- Orientado a investigadores, académicos, estudiantes, profesionales ambientales y socios.
- Compatible con SEO.
- Sin exageraciones.
- Sin prometer funciones no implementadas.
- Sin alterar la misión oficial.

Separar siempre:

```text
Contenido original extraído
Contenido editorial sugerido
Contenido pendiente de validación por SOCECOL
```

---

## 13. Entregable final esperado

Al terminar, entrega un informe ejecutivo con:

1. Resumen del contenido encontrado.
2. Total de páginas extraídas.
3. Total de noticias.
4. Total de documentos.
5. Total de imágenes.
6. Total de enlaces internos.
7. Total de enlaces externos.
8. Enlaces rotos.
9. Riesgos de migración.
10. Contenido crítico que no debe perderse.
11. Recomendación de arquitectura para la nueva web.
12. Borrador de copy para landing page.
13. Backlog técnico priorizado.

---

## 14. Backlog inicial sugerido

Prioriza así:

### P0 — Preservación

- Crawl completo.
- Inventario de URLs.
- Descarga de documentos e imágenes.
- Hashes y evidencia.
- Backup estructurado.

### P1 — Orden institucional

- Historia.
- Misión y visión.
- Directiva.
- Membresía.
- Estatutos.
- Contacto.

### P2 — Congreso y comunidad

- Reuniones anuales.
- Premios.
- Libros de resúmenes.
- Noticias.
- Declaraciones.

### P3 — Rediseño

- Nueva arquitectura.
- Nueva landing.
- Componentes web.
- SEO.
- Accesibilidad.
- Performance.

### P4 — Plataforma C4A

- Portal de congreso.
- Registro.
- Pagos.
- Abstracts.
- Certificados.
- Newsletter.
- Back-office.

---

## 15. Comando final de trabajo

Ejecuta el proceso completo y entrega:

```text
1. Carpeta socecol-content-audit completa.
2. Inventario CSV/JSON de todo el contenido.
3. Markdown limpio por cada página.
4. Assets descargados y catalogados.
5. Informe de auditoría.
6. Propuesta de arquitectura de información.
7. Borrador de nueva landing page SOCECOL.
8. Lista de dudas para validar con SOCECOL antes de diseñar o publicar.
```

No cierres el trabajo solo con una extracción parcial de la Home. Debe cubrir todo el dominio público navegable y dejar evidencia de cobertura.

---

## 16. Nota estratégica para C4A

El objetivo correcto no es “hacer una página bonita”. El objetivo es que SOCECOL no pierda su historia institucional y quede con una base digital limpia, propia, mantenible y preparada para operar congresos, membresía y comunicación científica sin dependencia de plataformas genéricas.
