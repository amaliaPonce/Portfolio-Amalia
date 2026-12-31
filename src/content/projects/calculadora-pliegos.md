---
title: Calculadora de Pliegos y Bobinas
summary: "Calculadora para industria de impresion: pliegos, bobinas, costes de produccion de tarjetas."
category: web
order: 15
featured: false
role: Desarrollo frontend + logica de negocio
status: Herramienta en uso
cover: /media/calculadora-pliegos.webp
coverAlt: Interfaz de la calculadora de pliegos y bobinas
links:
  - label: Ver el codigo
    url: https://github.com/amaliaPonce/Calculadora-de-Pliegos-y-Bobinas
tools: [React, TypeScript, Vite, TailwindCSS, PWA]
---

Calculadora especializada para **industria de artes graficas / impresion**.

**Calculos implementados:**
- **Pliegos**: aprovechamiento, merma, numero de pliegos por bobina
- **Bobinas**: metros lineales, diametro, peso, coste por metro
- **Tarjetas**: unidades por pliego, coste unitario, precio venta con margen
- **Costes**: papel, tinta, troquelado, plastificado, mano de obra, overhead

**UX:**
- Formularios guiados paso a paso (wizard)
- Validacion en tiempo real (Zod)
- Resultados exportables (PDF, CSV, copiar enlace con params)
- Historial local (IndexedDB) de ultimos calculos
- **PWA**: instalable, offline-first (Workbox), update prompt

**Stack:** React 18 + TypeScript + Vite + TailwindCSS. Logica de negocio pura (testable, portable a backend).

Herramienta usada en produccion por talleres de impresion para presupuestos rapidos.