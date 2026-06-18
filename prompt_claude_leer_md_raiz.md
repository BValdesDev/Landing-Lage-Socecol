Actua como agente tecnico en este workspace y ejecuta estas tareas en orden, con evidencia:

1) Lee el archivo de la raiz llamado "prompt_tecnico_extraccion_socecol_c4a.md".
2) Confirma en una sola linea que la lectura fue exitosa e indica el total de lineas leidas.
3) Entrega un resumen tecnico en exactamente 5 bullets con estos encabezados:
- Objetivo
- Alcance
- Estructura
- Requisitos clave
- Riesgos y limitaciones
4) Vincula este repositorio local con GitHub usando esta URL:
https://github.com/cherrera0001/SOCECOL-Landingpage
5) Inicia la extraccion de contenido del dominio publico https://www.socecol.cl/ y deja evidencia de ejecucion.

Reglas para la vinculacion Git:
- Si no existe repositorio Git local, inicializalo.
- Si no existe remote origin, agregalo con esa URL.
- Si origin ya existe, no lo sobrescribas sin informar; muestra la URL actual y propon ajuste.
- Ejecuta validaciones: git status, git remote -v y git branch -a.
- No hagas push ni cambios destructivos.

Reglas para iniciar la extraccion:
- Crea una carpeta de salida llamada socecol-content-audit si no existe.
- Ejecuta un crawl inicial real (no simulado) sobre https://www.socecol.cl/ con profundidad 1 para bootstrap y validacion tecnica.
- Registra evidencia minima del arranque: timestamp, URL inicial, cantidad de URLs descubiertas, cantidad de paginas capturadas y ruta de salida.
- Genera al menos estos archivos iniciales: extraction-log.md, sitemap-discovered.csv y data/raw-html/.
- Si faltan dependencias o scripts, crea un bootstrap minimo (por ejemplo script de crawler) y deja comando exacto para continuar con profundidad 5.
- Respeta robots.txt, rate limit conservador y politica no invasiva (sin login, sin formularios, sin wp-admin).

Formato de salida final:
- Bloque 1: confirmacion de lectura (1 linea).
- Bloque 2: resumen tecnico (5 bullets exactos).
- Bloque 3: estado Git (repo inicializado o existente, remote origin, rama actual, pendientes).
- Bloque 4: evidencia de inicio de extraccion (estado, metricas iniciales, archivos generados, comando ejecutado).
- Bloque 5: proximos pasos recomendados (maximo 3).