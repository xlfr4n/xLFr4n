# Auditoría inicial — xLFr4n Security Research Lab

**Fecha:** 2026-11-28  
**Rama revisada:** `main`  
**Commit base:** `8b6b852028f545aa55eb7d68e425fbbaa00e1b52`  
**Repositorio:** https://github.com/xlfr4n/xLFr4n  
**Publicación:** https://xlfr4n.github.io/xLFr4n/

## Alcance inspeccionado

Lectura directa de los archivos de entrada y recursos principales:
- `index.html`, `assets/xlfr4n.css`, `assets/xlfr4n.js`
- `status/index.html`, `writeups/index.html`, `writeups/osint-provenance/index.html`
- `terminal/index.html`, `play/index.html`, `404.html`
- `tests/site-smoke.mjs`, `tests/microdoom-static.mjs`
- `.github/workflows/pages.yml`, `README.md`, `BRAND.md`, `SECURITY.md`
- `manifest.json`, `robots.txt`, `sitemap.xml`

## Hallazgos confirmados

### P0 — Credibilidad y coherencia
1. El enlace HTB de la home y el footer es genérico (`https://app.hackthebox.com/`) y la insignia muestra manualmente nivel 24 / Apprentice. El perfil público facilitado por el propietario es `https://profile.hackthebox.com/profile/01a0a640-d278-7014-8810-1c5c3f860d44`. No se ha podido verificar automáticamente el rango ni el nivel; deben ocultarse hasta confirmación.
2. La navegación y los nombres varían entre home, registro de proyectos, Writeups y terminal (por ejemplo, “Investigaciones”, “Bitácora”, “Writeups”).
3. El registro de proyectos vive en `/status/`, una ruta que puede confundirse con un monitor de disponibilidad.
4. La etiqueta Python de Habbo Furni Radar usa `data-filter="software"` y no el atributo de tecnología `data-tag`.
5. FMCP Labs aparece con variantes de host `fmcplabs.com` y `www.fmcplabs.com`; la URL canónica requiere comprobación antes de unificarla.
6. La home repite el flujo metodológico en consola, bloque OSINT y sección Método.
7. Bildu8 aparece como bloque visual principal en la home; se conservará como easter egg de la terminal.

### P1 — Diseño, recursos y arquitectura
1. CSS y HTML cargan Inter y JetBrains Mono desde Google Fonts; esto añade dependencias externas.
2. La home incluye canvas animado, typewriter, rotador de texto y una consola con estados demostrativos (“LOCAL”, “proceso iniciado”) que no representan telemetría real.
3. Hay contenido duplicado entre la home y `/status/`.
4. El sitio ya tiene un toggle de tema inyectado desde JavaScript y persistencia en `localStorage`; no es necesario reimplementarlo, pero sí validar su accesibilidad y coherencia en todas las páginas.
5. Los datos de proyectos, stack, HTB y publicaciones están escritos manualmente en varias páginas.
6. Writeups y páginas secundarias presentan diferencias de navegación y metadatos sociales.

### P2 — Funcionalidades
- Los filtros de categoría y tecnología ya existen en la home y actualizan `aria-pressed`; falta persistir el filtro en el hash y añadir búsqueda.
- Ya existe una terminal de demostración con comandos y easter egg Bildu8. La lógica se encuentra inline en `terminal/index.html`; no ejecuta comandos del sistema.
- Existe copia de correo con fallback y aviso accesible.
- Existe una nota técnica de OSINT con procedencia y límites claramente explicados.
- No se ha encontrado un feed RSS/Atom en el inventario inspeccionado.
- No existe aún un registro estructurado único de evidencias.

### P3 — Seguridad y automatización
1. No se encontró una CSP en los documentos inspeccionados.
2. La CSP estricta propuesta no se puede activar sin más: hay scripts inline en terminal y estilos inline en varias páginas, además de estilos embebidos en MICRODOOM.
3. El workflow de Pages declara permisos mínimos para validar y permisos Pages/OIDC para desplegar. Usa referencias de acciones por tag (`@v7`, `@v6`, `@v5`), no SHA inmutable.
4. El workflow actual valida archivos y enlaces locales con Python; no ejecuta las pruebas Node existentes.
5. No se inspeccionó el historial completo de secretos ni se hizo un escaneo forense del repositorio.

## Línea base y límites de medición

No se ejecutaron Lighthouse, axe, Playwright, pruebas de red ni mediciones de Core Web Vitals en un navegador real durante esta auditoría. Por tanto, no se asignan puntuaciones, tamaños transferidos, LCP, CLS o INP sin medición. La línea base funcional disponible son los dos tests Node existentes y el workflow estático de Pages; deben ejecutarse antes y después del rediseño.

## Plan de ejecución

1. Corregir veracidad HTB, enlaces, etiquetas y navegación.
2. Establecer datos estructurados como fuente única sin inventar fechas, estadísticas o logros.
3. Simplificar home y retirar redundancias/animaciones gratuitas.
4. Completar Writeups, búsqueda, filtros, feed y terminal basada en datos compartidos.
5. Aplicar endurecimiento CSP después de eliminar o justificar todo el código inline.
6. Ejecutar pruebas existentes y nuevas, además de QA visual en los anchos acordados.

## Restricciones de publicación

- Solo `main`; no crear ramas ni PR.
- Mantener GitHub Pages y todas las rutas existentes.
- Sin Supabase, proveedores de pago, runtime externo ni dependencias de ejecución innecesarias.
- No alterar la lógica interna de MICRODOOM.
- No publicar datos HTB no verificados ni inventar certificaciones, hallazgos, métricas o fechas.
- No publicar writeups de objetivos privados o sin autorización.
