# Darinel Escobar — Portafolio

Portafolio construido con React, TypeScript y Vite. El inicio presenta el perfil y los proyectos en un recorrido de desplazamiento normal. Las rutas `/#/Project` y `/#/Contact` ofrecen el catálogo y los medios de contacto. El navegador recuerda el idioma, el tema y la vista del catálogo.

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

Las capturas verticales conservan su proporción. Pulsa una imagen para ampliarla y vuelve a pulsarla para regresar a la ficha. La galería también admite flechas, gestos y Escape. El sitio respeta la preferencia de movimiento reducido. Los iconos de habilidades se descargan cuando la sección se acerca a la pantalla.

FREX Club reúne la plataforma Laravel y la app Flutter en una experiencia profesional, con contenido en español e inglés y capturas de datos demostrativos. Su autoría, periodo, fuentes y galería se describen en [el caso FREX Club](docs/frex-club.md).

Las contribuciones verificadas de EcoBrush, Resident Check, IMCHISSA, TuxVentas y Voldo, junto con los proyectos personales Finance App y FitLog, se describen en [contribuciones y capturas del portafolio](docs/project-contributions.md). Incluye fechas de intervención, commits de respaldo y reproducción de las galerías con datos ficticios.

La publicación en GitHub Pages requiere autorización separada; `npm run deploy` genera y publica la rama `gh-pages`.
