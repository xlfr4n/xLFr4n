# Rediseño xLFr4n — registro de cambios

**Última actualización:** 2026-11-28  
**Rama:** `main`  
**Sitio:** https://xlfr4n.github.io/xLFr4n/

## Implementado

- Auditoría inicial documentada en `docs/audit-baseline.md`.
- Paleta principal oscura con cian y verde; fuentes externas eliminadas.
- Hero estático y breve, con enlaces a repo OSINT, nota técnica y perfil HTB.
- Retirados typewriter, rotador, canvas animado, consola de estado ficticio y secciones repetidas de metodología/OSINT.
- Bildu8 retirado de la home y conservado como easter egg en terminal.
- HTB enlazado al perfil público facilitado; nivel y rango ocultos hasta verificación.
- Rutas `/proyectos/` y `/evidencia/`; `/status/` conserva compatibilidad mediante redirección HTML.
- Datos iniciales estructurados en `data/` para proyectos, evidencias, Writeups, timeline, contacto y HTB.
- Feed Atom inicial en `feed.xml` y plantilla editorial en `docs/writeup-template.html`.
- `.well-known/security.txt` publicado.
- Búsqueda de proyectos y Writeups; filtros por categoría/tag y hash de URL.
- Paleta de comandos con Ctrl/Cmd+K y /, accesible mediante diálogo nativo.
- Tema claro/oscuro con persistencia en localStorage y script local previo al CSS.
- Terminal y estilos del artículo OSINT externalizados.
- Metadatos Open Graph y datos estructurados ProfilePage/Person y Article en las páginas principales.
- FMCP unificado a `https://www.fmcplabs.com/`.
- Workflow Pages ejecuta sintaxis JS y pruebas de regresión; workflow MICRODOOM filtra ejecuciones por rutas relevantes e incluye el runtime compartido en sus triggers.

## Validación observada

- `node --check assets/xlfr4n.js`: correcto en la ejecución de GitHub Actions.
- `node --check terminal/terminal.js`: correcto.
- `node tests/site-smoke.mjs`: correcto.
- `node tests/microdoom-static.mjs`: correcto.
- Validador de archivos y enlaces locales de Pages: correcto.
- MICRODOOM Browser smoke: debe considerarse según la ejecución más reciente; no se modificó `play/microdoom.js`.

## Fase de URL raíz\n\n- Confirmado que `/xLFr4n/` aparece porque el repositorio actual es un sitio de proyecto.\n- Confirmada la disponibilidad del nombre especial `xlfr4n.github.io`.\n- Auditoría de rutas terminada: enlaces internos mayoritariamente relativos; canonicals, sitemap, feed, robots, security.txt y base de 404 requieren cambio en el nuevo repositorio.\n- Estrategia seleccionada: crear un nuevo repositorio público `xlfr4n.github.io` y conservar el actual hasta validar el sitio raíz. Detalles en `docs/MIGRACION-GITHUB-PAGES-ROOT.md`.\n\n## Pendiente antes de considerar el rediseño completo

1. Terminar CSP: retirar estilos inline restantes de páginas, 404 y MICRODOOM; documentar excepciones y probar en navegador.
2. Añadir imagen OG real de 1200×630 y completar Twitter Cards.
3. Completar metadatos de todas las rutas secundarias.
4. Completar la terminal para consumir el resto de JSON y validar comandos y estados de carga.
5. Mostrar las herramientas sin evidencia como pendientes de documentación; vincular solo Python al repositorio verificable.
6. Añadir una capa de datos de GitHub con fecha de snapshot solo si se puede mantener sin Actions innecesarias.
7. Añadir pruebas Playwright/axe y mediciones Lighthouse en anchos 320–1440 px; no se han medido todavía LCP/CLS/INP ni puntuaciones Lighthouse.
8. Confirmar URL de perfiles HackerOne/Bugcrowd si el propietario facilita sus enlaces.
9. Añadir clave PGP solo cuando el propietario proporcione la clave pública.
10. Completar el generador de Writeups y el índice RSS a partir de una fuente de datos única.

## Límites de veracidad

No se han añadido cifras HTB, certificaciones, hallazgos, recompensas, CVE ni estadísticas de reputación. La única nota técnica publicada sigue siendo la de procedencia OSINT. Las herramientas Burp Suite, Nmap y Wireshark se muestran sin atribuirles casos publicados; Python enlaza al repositorio xLFr4n-OSINT.
