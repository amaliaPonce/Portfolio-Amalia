---
title: Baile
summary: "Portfolio web para bailarines y escuelas de danza (Next.js + video + reservas)."
category: web
order: 17
featured: false
role: Desarrollo full-stack (plantilla reutilizable)
status: En desarrollo
cover: /media/baile.webp
coverAlt: Captura del portfolio de baile
links:
  - label: Ver el codigo
    url: https://github.com/amaliaPonce/baile
tools: [Next.js, React, TypeScript, TailwindCSS, Prisma, NextAuth]
---

Plantilla **Next.js** para portfolios de **bailarines, coreografos y escuelas de danza**.

Basada en el proyecto real **Pablo Cabezuelo Fayos** (ya en portfolio), generalizada como boilerplate.

**Funcionalidades:**
- **Perfil artista**: bio, fotos, videos integrados (YouTube/Vimeo/MP4), repertorio
- **Clases y talleres**: calendario, niveles, plazas, reservas online (Stripe opcional)
- **Galeria**: masonry grid, lightbox, categorias (estilos, eventos, backstage)
- **Blog/News**: articulos, novedades, prensa, MDX support
- **Contacto**: formulario validado, mapa, redes sociales
- **Admin**: CMS headless (Prisma + SQLite/PostgreSQL) para editar todo sin codigo
- **SEO**: JSON-LD Person/Event, sitemap, Open Graph, meta tags dinamicos
- **Performance**: ISR/SSG, imagenes optimizadas (next/image), fonts self-hosted
- **Auth**: NextAuth.js (credentials, Google, GitHub), roles (admin, artist, student)

**Stack:** Next.js 14 (App Router) + TypeScript + TailwindCSS + Prisma + NextAuth + Zod.

Desplegable en Vercel (recomendado) o Docker.