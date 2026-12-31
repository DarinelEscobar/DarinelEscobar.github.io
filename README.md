# Darinel Escobar — Portafolio

Portafolio construido con React, TypeScript y Vite. El inicio presenta el perfil y los proyectos en un recorrido de desplazamiento normal. Las rutas `/#/Project` y `/#/Contact` ofrecen el catálogo y los medios de contacto. El navegador recuerda el idioma, el tema y la vista del catálogo. Si bloquea el almacenamiento local, las preferencias se conservan hasta recargar la página.

## Desarrollo local con Node 24

```bash
npm install
npm run dev
npm run lint
npx tsc --noEmit -p tsconfig.app.json
node --test tests/*.test.mjs
npm run build
```

## Contenido

Los datos versionados están en `data/data.json`, `data/experience.json` y `data/projects.json`. Las traducciones y normalización están en `src/content/portfolio/`. El módulo `src/lib/portfolioContent.ts` los expone a los componentes. Las imágenes están en `src/assets/images/`. Verifica los enlaces y datos antes de publicarlos.

Cada proyecto tiene un `id` único y estable en los JSON. La selección de inicio usa estos identificadores en `src/components/Projects/Projects.tsx`. Para localizar un título, conserva el nombre fuente usado en los diccionarios de traducción y define el nombre visible en cada idioma.

El catálogo abre en lista compacta y permite cambiar a tarjetas. Los filtros de proyectos personales y profesionales funcionan en ambas vistas. La ficha muestra hasta tres aportaciones y dos resultados inicialmente. «Ver más» permite consultar el resto. Los periodos usan meses localizados y se pueden desplegar para consultar los días exactos.

Cada ficha admite un enlace directo como `/#/Project/fitlog`. «Copiar enlace» permite compartirlo y el selector ES/EN cambia el idioma sin cerrar la galería. Al cerrar una ficha o pulsar Atrás desde el catálogo, se recuperan el filtro y la posición de lectura. Al cerrar una ficha abierta desde un enlace externo, se muestra el proyecto dentro del catálogo.

Las capturas verticales conservan su proporción. Pulsa una imagen para ampliarla y vuelve a pulsarla para regresar a la ficha. La galería también admite flechas, gestos y Escape. El sitio respeta la preferencia de movimiento reducido. Los iconos de habilidades se descargan cuando la sección se acerca a la pantalla.

Al compilar, Vite usa Sharp para crear miniaturas WebP de 160 px y portadas adaptables de 480, 800 y 1120 px cuando el original es más ancho. Las imágenes seleccionadas y ampliadas usan los originales, al igual que el servidor de desarrollo. Usa `npm run build` y luego `npm run preview` para comprobar las descargas reales.

Las redes sociales leen la portada general de `public/portfolio-share.png` (1200 × 630 px). Las rutas con `#` comparten esa vista previa porque el navegador solo envía al servidor la parte de la dirección anterior a `#`.

FREX Club reúne la plataforma Laravel y la app Flutter en una experiencia profesional, con contenido en español e inglés y capturas de datos demostrativos. Su autoría, periodo, fuentes y galería se describen en [el caso FREX Club](docs/frex-club.md).

Las contribuciones verificadas de EcoBrush, Resident Check, IMCHISSA, TuxVentas y Voldo, junto con los proyectos personales Finance App y FitLog, se describen en [contribuciones y capturas del portafolio](docs/project-contributions.md). Incluye fechas de intervención, commits de respaldo y reproducción de las galerías con datos ficticios.

La publicación en GitHub Pages requiere autorización separada; `npm run deploy` genera y publica la rama `gh-pages`.
