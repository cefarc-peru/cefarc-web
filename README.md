# CEFARC — Landing Page Institucional

Sitio web estático editorial e institucional para **CEFARC — Círculo de Estudios y Formación en Arbitraje y Resolución de Conflictos**, construido en HTML5, CSS3 y JavaScript puro (sin frameworks ni compilación), listo para publicarse en **GitHub Pages**.

## Estructura de carpetas

```text
cefarc-landing/
├── assets/
│   └── hero-bg.jpg    # Fotografía arquitectónica de fondo del hero
├── index.html         # Estructura semántica y contenido institucional
├── styles.css         # Sistema de diseño editorial, variables CSS y responsive
├── script.js          # Menú móvil, scroll suave, modales accesibles y validación
└── README.md          # Guía de personalización y despliegue en GitHub Pages
```

## Personalización antes de publicar

Reemplace los textos en corchetes dentro de `index.html` y `script.js`:

- `[Trujillo, Perú]` — sede institucional.
- `[correo@cefarc.org]` — correo oficial (y su atributo `mailto:`).
- `[+51 961 303 561]` — teléfono institucional opcional.
- `[Enlace LinkedIn]` — elimine `data-placeholder-link` y coloque la URL real en `href`.
- `[Dirección o Facultad, Ciudad, Perú]` — dirección postal o facultad.
- Representantes, fechas reales de agenda y correo editorial dentro de `script.js`.
- Opcional: sustituya `assets/hero-bg.jpg` por una fotografía propia (manteniendo el nombre de archivo o actualizando la ruta relativa en `styles.css`).

> **Nota sobre formularios:** Al ser un sitio 100 % estático para GitHub Pages, los formularios de `INSCRIPCIONES`, `CONSULTAS`, `POSTULAR A LA MEMBRESÍA` y `SUSCRIBIRSE` validan los datos en el navegador y muestran una confirmación accesible. Para recibir registros en tiempo real, puede conectarlos a Formspree, Google Forms o a su correo institucional.

## Publicación en GitHub Pages (rama `main`)

1. **Crear el repositorio en GitHub**
   - Inicie sesión en GitHub y cree un nuevo repositorio público (por ejemplo, `cefarc-web`). No añada archivos iniciales si va a subir estos localmente.

2. **Subir los archivos desde su computadora**
   Ejecute en la terminal dentro de la carpeta `cefarc-landing/`:

   ```bash
   git init
   git add .
   git commit -m "Versión inicial de la landing institucional de CEFARC"
   git branch -M main
   git remote add origin https://github.com/gc1305/cefarc-web.git
   git push -u origin main
   ```

   *(También puede subir los archivos y la carpeta `assets/` directamente desde la interfaz web de GitHub con **Add file → Upload files**).*

3. **Activar GitHub Pages**
   - En su repositorio, vaya a **Settings → Pages**.
   - En **Build and deployment → Source**, seleccione **Deploy from a branch**.
   - En **Branch**, elija **`main`** y la carpeta **`/ (root)`**.
   - Haga clic en **Save**.

4. **Verificar el despliegue**
   - Espere 1–2 minutos y recargue **Settings → Pages**. GitHub mostrará la URL pública (`https://gc1305.github.io/cefarc-web/`).
   - Todas las rutas son relativas (`./styles.css`, `./script.js`, `./assets/hero-bg.jpg`), por lo que el sitio funcionará correctamente tanto en un subdirectorio como con un dominio personalizado.
