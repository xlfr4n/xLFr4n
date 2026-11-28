<div align="center">

# ⚡ xLFr4n — Security & Development Lab

**Construyo, investigo y compruebo.**

[![Website](https://img.shields.io/badge/WEB-EXPLORAR-4FD8E8?style=for-the-badge&labelColor=101620)](https://xlfr4n.github.io/xLFr4n/)
[![GitHub](https://img.shields.io/badge/GITHUB-REPOSITORIOS-252A34?style=for-the-badge&logo=github&logoColor=white)](https://github.com/xlfr4n?tab=repositories)

Security Research · Bug Bounty · Reconnaissance · OSINT · Desarrollo

</div>

---

## El laboratorio

Este repositorio contiene la web personal de xLFr4n, publicada con GitHub Pages. Es un sitio estático construido con HTML, CSS y JavaScript, sin frameworks de ejecución ni servicios externos necesarios para mostrar el contenido principal.

La idea es sencilla: enseñar proyectos y metodología con una presentación cuidada, manteniendo las afirmaciones técnicas verificables y dejando claro qué es público, qué es una demostración y qué sigue siendo un experimento.

## Secciones

| Ruta | Contenido |
| --- | --- |
| `/` | Hero, evidencias, proyectos, stack, Writeups y contacto. |
| `/proyectos/` | Registro de proyectos y enlaces públicos. |
| `/evidencia/` | Registro de fuentes y evidencias verificables. |
| `/timeline/` | Cronología de creación y actividad pública registrada. |
| `/writeups/` | Notas técnicas, laboratorios e investigaciones publicables. |
| `/writeups/osint-provenance/` | Nota de ingeniería sobre procedencia y evidencia en xLFr4n-OSINT. |
| `/writeups/template/` | Plantilla profesional de informe técnico. |
| `/terminal/` | Terminal interactiva de demostración; no ejecuta comandos del sistema. |
| `/feed.xml` | Feed Atom de publicaciones. |
| `/play/` | MICRODOOM, experimento jugable para navegador. |

## Desarrollo local

No se requiere compilación. Desde la raíz del repositorio:

```bash
python -m http.server 8000
```

Abre `http://localhost:8000/xLFr4n/` si sirves el directorio padre, o `http://localhost:8000/` si sirves directamente esta carpeta.

## Comprobaciones

La validación de GitHub Pages comprueba la presencia de las páginas esenciales y los enlaces locales antes del despliegue. También se mantienen pruebas estáticas de MICRODOOM y una comprobación rápida de la estructura del sitio:

```bash
node tests/site-smoke.mjs
node tests/microdoom-static.mjs
```

## Criterios de publicación

- No inventar cifras de visitas, actividad, uptime, impacto o rendimiento.
- No presentar aprendizaje o laboratorios como certificaciones profesionales.
- No publicar credenciales, datos privados, objetivos sensibles ni información de terceros.
- Las investigaciones de seguridad deben mantenerse dentro de laboratorios o programas con autorización y respetar sus reglas de divulgación.
- Respetar navegación por teclado, foco visible y `prefers-reduced-motion`.
- Evitar dependencias innecesarias y mantener usable el contenido principal aunque JavaScript esté desactivado.

## Identidad

La web utiliza un tema oscuro con acentos cian y verde, tipografía de sistema y detalles monoespaciados. La consulta opcional de repositorios públicos es manual y no requiere token. No depende de Google Fonts. Las animaciones son decorativas y discretas; la información y los enlaces siguen teniendo prioridad.

**Pruebas antes que promesas.**
