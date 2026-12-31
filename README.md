# Portfolio de Amalia Ponce

Portfolio en español de diseño web, visuales y motion, y e-commerce. El sitio está hecho con Astro, TypeScript y CSS. Los proyectos y servicios se mantienen en Markdown dentro de `src/content` y la selección de TouchDesigner en `src/data/visuals.ts`.

## Abrir en local

Con Node.js 22.12 o posterior, abre Terminal en la carpeta del proyecto y ejecuta:

```sh
npm ci
npm run dev
```

Abre [la vista previa local](http://127.0.0.1:4321). Si el puerto está ocupado, Astro imprime la URL disponible. Para revisar la compilación de producción:

```sh
npm run check
npm run build
npm run preview
```

El ZIP también incluye la compilación estática en `dist`. Para verla sin instalar dependencias de Node, usa `python3 -m http.server 4321 --bind 127.0.0.1 --directory dist` desde la carpeta del proyecto.

## Actualizar contenido

- `src/content/projects` contiene los casos, su categoría, orden, aportación, estado y enlaces.
- `src/content/services` contiene los servicios y los proyectos relacionados.
- `public/media` contiene los recursos optimizados y las imágenes de los casos. La imagen de portada de Techno Filament Engine y el vídeo corresponden a una prueba del proyecto. El vídeo no contiene audio y se carga al pulsar «Reproducir».
- Los casos de Gran Fondo Sierra Morena y La Guzmán el Bueno recogen la creación y gestión web hasta 2025. Sus portadas tipográficas no representan las webs actuales.
- El contacto de esta versión se hace por correo y LinkedIn.

La compilación local se marca como no indexable. Para una futura compilación pública, define `SITE_URL` con el dominio definitivo y ejecuta `npm run build`. Astro generará las URL canónicas, `robots.txt` y el sitemap con esa dirección.

## Recursos

El collage abstracto de portada fue generado con la herramienta integrada ImageGen y optimizado en WebP para este proyecto. El archivo es `public/media/hero-collage.webp`. Anton e IBM Plex Mono se distribuyen con sus paquetes Fontsource y sus respectivas licencias.

Prompt del collage:

> Use case: stylized-concept. Create a single original abstract editorial collage cutout for the right-hand part of a 1990s independent zine / music poster website hero. Transparent background only. High-contrast BLACK INK only, values from peppered black print to clear transparent gaps, no white paper rectangle. Subject: a giant swirling sculptural loop of torn black photographic paper, like crumpled ribbons of woven film bending in liquid motion, made of layered photocopied forms. Broad organic shape with jagged torn edges occupying 90% of the canvas. Visible large halftone dots along the organic boundaries and finer fax stipple in the dense core; places where light passes through curled folds rendered as distinct visible areas of sparse dots. Photographic feel with tactile dry ink, authentic black-and-white punk zine xerox, screenprint and analogue offsets. Asymmetric, energetic diagonal composition, heavy masses center and right and lots of small irregular torn details. Isolated cutout, landscape 3:2. No people, eyes, faces, portraits, devices, text, letters, logos, white background, colors, stickers, UI, or border. This is an isolated layer to be composited with site-native orange rectangles, a wireframe globe and video UI.

## Retrato y visuales

El retrato de Inicio y Sobre mí se editó con ImageGen a partir de la fotografía aportada por Amalia. La versión web conserva un canal alfa en `public/media/amalia-retrato.webp`. La foto original no forma parte del proyecto.

> Edit the attached photograph of Amalia for the hero of her personal web portfolio. Precisely extract the SAME PERSON with transparent alpha background, using a head-and-shoulders portrait crop from this actual selfie: all hair and ponytail top retained with a little transparent breathing room, both eyes, hoop earring and shoulders, trim at upper chest. Preserve exact identity, facial geometry, gaze, pose, expression, eyeliner, hair shape, hoop and age. Convert the photo to tactile two-tone BLACK AND OFF-WHITE 1990s independent music zine xerox: visibly printed black halftone dots on the midtones, rich blacks, softly warm paper white within the silhouette, high contrast while keeping her face clearly recognizable. Minor roughness along the cutout edge as if cut from a photocopied print. Keep the attractive natural photographic likeness. Preserve true transparency outside her silhouette, especially around hair and left/right edges. No drop shadow or generated background, no gray rectangle, no text, no colored marks, no other collage layers. Vertical bust composition, centered portrait, full crown uncut. This is only the portrait layer onto which the existing website adds orange paper, blue wireframe, and lime graphics.

La galería reúne BLOOD / VOID / PULSE, Nova Rota, Hard Techno, Filament y Pixel. Los fragmentos para la web se exportaron sin audio. La captura del proyecto de Pablo se tomó de su web pública.
