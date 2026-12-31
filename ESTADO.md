# Estado · Portfolio web

## Última comprobación

31 de diciembre de 2026. `npm run check`: 19 archivos, 0 errores ni avisos. La página `/lab` muestra cada serie una sola vez y sirve los nuevos mp4. El servidor de desarrollo sigue en 4321.

## Actividad del 31/12/2026

- Se añadieron 5 piezas nuevas comprimidas a 540×960 sin audio con ffmpeg (libx264, crf 30, 24 fps): LATIDO 505 (3,0 MB), RAVE IS LOVE (832 KB), RAVE KID (996 KB), NUDO SCULTA (2,0 MB) y BUBBLEGUM (2,0 MB). Sus pósters se generan como PNG, porque el ffmpeg de este equipo no tiene encoder webp.
- `src/data/visuals.ts`: NUDO SCULTA se integra en el grupo Nova Rota y LATIDO 505 + RAVE IS LOVE + RAVE KID forman la serie LATIDO 505. Se eliminaron grupos duplicados.
- Nuevos casos: `src/content/projects/latido-505.md` (agrupa la serie completa). Se amplió `nova-rota.md` con NUDO SCULTA. Se eliminaron los casos duplicados rave-is-love.md, rave-kid.md y nudo-sculta.md.
- `src/pages/lab/index.astro`: el póster de cada pieza admite la propiedad opcional `poster`.
- El ffmpeg de este equipo no tiene encoder webp; los pósters nuevos se generan como PNG.

## Pendiente de revisar

Hay mp4 de los proyectos que no están aún subidos (fuente en ~/Desktop/Touchdesigner): BLOOD/VOID/PULSE 160 BPM (versiones nuevas de la serie), RAVE IS LOVE LUCES, RAVE KID v2, extractos de RAVE IS LOVE, BUBBLEGUM REELS/SIN_AUDIO, Comparativa de NUDO SCULTA, SWITCH_Final y Tutorial_HyperFrames. Hay que decidir cuáles entran y si las versiones 160 BPM sustituyen a las ya subidas.

## Siguiente paso

Esperar la siguiente tarea de Amalia. Si se suben más piezas, repetir el flujo: comprimir a 540×960 sin audio, generar póster, registrar en visuals.ts y comprobar `/lab`.
