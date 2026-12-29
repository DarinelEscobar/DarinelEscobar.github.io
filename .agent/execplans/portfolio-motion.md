# Portafolio bilingüe con movimiento discreto

Partimos de fbf441f en feat/portfolio-visual-refresh. Conservar la tipografía, las tres rutas, los datos verificados y el desplazamiento nativo. El usuario aprobó la propuesta de lista compacta por defecto, selección de vista recordada, fichas progresivas, galería adaptable y cuatro enlaces de contacto. La publicación en Pages queda fuera del encargo.

| Hito | depends_on | Entrega y comprobación | Estado |
| --- | --- | --- | --- |
| 1 | [] | Identidad estable y revisión ES/EN. Comprobar 19 identificadores, selección de destacados y 92 elementos multimedia. | Completado |
| 2 | [1] | Lista y tarjetas, periodos localizados y fichas progresivas. Probar filtros, formato sin desplazamientos de zona horaria, foco y persistencia. | Completado |
| 3 | [2] | Galería adaptable, zoom y gestos. Probar imágenes horizontales, teléfonos, documentos, vídeo subtitulado y cierre por toque. | Completado |
| 4 | [3] | Movimiento, habilidades y contacto. Revisar tamaños de pantalla, contraste, teclado, reducción de movimiento y peso del JavaScript. | Completado |
| 5 | [4] | Validar compilación, tipos, lint y pruebas. Documentar el uso y comparar capturas y vídeo con la versión inicial. | Completado |

La validación con Node 24 incluye `npm run lint`, `npx tsc --noEmit -p tsconfig.app.json`, `node --test tests/*.test.mjs` y `npm run build`. Probar la compilación local en Chromium con ambas preferencias de movimiento. El límite del módulo inicial es 112 kB con gzip. La versión de referencia ocupa 107,19 kB. Mantener las evidencias visuales fuera del repositorio.

## Resultados

- Se conservaron 19 proyectos, 15 profesionales y 4 personales. Los 92 elementos de galería cuentan con descripciones en ambos idiomas. La prueba de traducciones carga el catálogo real a través de Vite.
- Las siete fichas con datos de Git conservan el origen internamente. Los 18 periodos conocidos se pueden desplegar. Lavafy queda sin fecha. En COEPES se emplea «registros» porque las fuentes difieren al identificar programas o universidades.
- La revisión con Chromium cubrió 21 anchos de 320 a 1920 px, ambos temas e idiomas, teclado y entrada táctil simulada. Se corrigió el ancho del encabezado del catálogo en pantallas estrechas. Las 32 imágenes verticales conservan su proporción.
- Se verificaron las nueve pruebas automatizadas, la comprobación de tipos, ESLint y la compilación. El JavaScript inicial ocupa 105,73 kB comprimidos. Los iconos de habilidades y el detalle se descargan por separado.
- Se comprobaron las capturas comparativas y el vídeo de 32 segundos. La publicación en GitHub Pages queda pendiente de autorización separada.
