---
title: La Noche de Ana
summary: "Web de evento cultural/nocturno con estetica inmersiva y venta de entradas."
category: web
order: 18
featured: false
role: Diseno y desarrollo web
status: Proyecto entregado
cover: /media/la-noche-de-ana.webp
coverAlt: Captura de la web La Noche de Ana
links:
  - label: Ver el codigo
    url: https://github.com/amaliaPonce/la-noche-de-ana-
tools: [Astro, HTML, CSS, JavaScript, Stripe, Netlify]
---

Web para **La Noche de Ana**, evento cultural nocturno con estetica inmersiva y venta de entradas.

- **Astro** (SSG) para performance maximo y SEO
- **Diseno inmersivo**: modo oscuro, animaciones scroll-triggered (IntersectionObserver), parallax suave
- **Venta de entradas**: integracion **Stripe Checkout** (serverless function Netlify)
- **Cuenta atras** dinamica al evento (zona horaria auto-detectada)
- **Lineup** interactivo: artistas, horarios, escenarios, biografia + SoundCloud/Spotify embed
- **Mapa/Ubicacion**: Leaflet ligero, direcciones, transporte publico
- **Galeria** ediciones anteriores (lightbox, lazy load)
- **Accesibilidad**: WCAG 2.1 AA, reduced motion, alto contraste
- **PWA**: manifest, service worker (Workbox), offline basic

**Stack:** Astro 4 + TypeScript + CSS puro + Stripe + Netlify Functions.