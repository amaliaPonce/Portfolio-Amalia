---
title: sinquedarte-web
summary: "Web del proyecto Sin Quedarte - plataforma de gestion artistica y cultural."
category: web
order: 16
featured: false
role: Desarrollo frontend
status: En desarrollo
cover: /media/sinquedarte.webp
coverAlt: Captura de la web Sin Quedarte
links:
  - label: Ver el codigo
    url: https://github.com/amaliaPonce/sinquedarte-web
tools: [React, Vite, TailwindCSS, TypeScript]
---

Frontend de **Sin Quedarte**, plataforma para gestion y difusion de proyectos artisticos y culturales.

- **React 18 + Vite + TypeScript + TailwindCSS**
- Arquitectura por features (auth, events, artists, spaces, bookings)
- Autenticacion con proveedores OAuth (Google, GitHub) + email/password
- Dashboard artista: perfil, portfolio, calendario, solicitudes
- Dashboard espacio: disponibilidad, reservas, ingresos, analytics
- Busqueda y filtros avanzados (ubicacion, fechas, capacidad, equipamiento)
- Mapa interactivo (Leaflet/MapLibre) para localizar espacios
- PWA: offline-first, notificaciones push, instalable
- i18n (ES/EN/CA) preparado

Backend separado (sinquedarte-ai-agent) con IA para matchmaking artista-espacio.