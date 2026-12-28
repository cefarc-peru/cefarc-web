# CEFARC — Sitio Web Institucional Multipágina

Sitio web estático editorial e institucional para **CEFARC — Círculo de Estudios y Formación en Arbitraje y Resolución de Conflictos**, construido en HTML5, CSS3 y JavaScript puro (sin frameworks ni compilación), listo para publicarse en **GitHub Pages**.

## Estructura de carpetas

```text
cefarc-web/
├── assets/
│   ├── hero-bg.jpg        # Fotografía arquitectónica de fondo
│   └── logo-cefarc.png    # Logo oficial de CEFARC
├── data/
│   └── cefarc-data.js     # Base de datos editable (artículos, miembros, noticias, eventos)
├── index.html             # Portada ejecutiva
├── quienes-somos.html     # Misión, pilares y directorio buscable
├── blog.html              # Blog CEFARC con búsqueda y filtros por especialidad
├── articulo.html          # Lector de ensayos con índice fijo y notas al pie bidireccionales
├── investigacion.html     # Grupos de investigación, documentos y lineamientos editoriales
├── formacion.html         # Agenda filtrable e inscripciones + videoteca horizontal
├── actualidad.html        # Comunicados, convocatorias y notas jurisprudenciales
├── membresia.html         # Modalidades y formulario de postulación
├── contacto.html          # Datos oficiales y formulario de consultas
├── normativas.html        # Estatuto institucional y reglamentos internos
├── styles.css             # Sistema de diseño editorial, variables CSS y responsive
├── script.js              # Desplegable CEFARC, filtros en vivo, modales y validación
└── README.md              # Guía de mantenimiento y publicación
```

## Cómo agregar artículos al Blog o miembros al Directorio

No necesitas editar el HTML para publicar nuevo contenido:

1. Abre **`data/cefarc-data.js`**.
2. Para un nuevo artículo del Blog, agrega un objeto dentro del arreglo `articles` (con `slug`, `category`, `title`, `date`, `readingTime`, `excerpt`, `author`, `sections` y `footnotes`). Aparecerá automáticamente en `blog.html` y se leerá en `articulo.html?slug=<tu-slug>`.
3. Para un nuevo integrante o comisión, agrega o edita un objeto dentro de `members`. Aparecerá automáticamente en el directorio buscable de `quienes-somos.html`.
4. Para actualizar noticias, próximos eventos, sesiones grabadas o reglamentos, edita los arreglos `news`, `events`, `sessions` y `regulations`.
5. Sube el cambio a `main` en GitHub y **GitHub Pages** actualizará el sitio automáticamente.

## Personalización pendiente

- Reemplazar los textos en corchetes dentro de `data/cefarc-data.js` (comisiones pendientes, afiliaciones universitarias, autores definitivos de los 4 artículos de muestra, fechas reales, enlaces de grabación y PDFs de estatuto/reglamentos).
- Opcional: sustituir `assets/hero-bg.jpg` por una fotografía propia manteniendo el mismo nombre de archivo.

> **Nota sobre formularios:** Al ser un sitio 100 % estático para GitHub Pages, todos los formularios validan datos localmente en el navegador. Para recibir envíos en tiempo real, conéctalos a Formspree, Google Forms o al correo `cefarccirculodeestudios@gmail.com`.

## Publicación en GitHub Pages (rama `main`)

- **Repositorio:** `https://github.com/cefarc-peru/cefarc-web`
- **Sitio público:** `https://cefarc-peru.github.io/cefarc-web/`
- Configuración: **Settings → Pages → Source: Deploy from a branch → Branch: `main` / `(root)`**.
- Todas las rutas son relativas (`./styles.css`, `./script.js`, `./data/cefarc-data.js`, `./assets/...`), por lo que funciona igual en subcarpeta o en la raíz (`cefarc-peru.github.io`).
