---
title: Business System
summary: "Sistema de gestion de empleados (frontend React + backend Node.js) con autenticacion y servicios CRUD."
category: web
order: 8
featured: false
role: Desarrollo full-stack
status: Proyecto completo
cover: /media/business-system.webp
coverAlt: Dashboard del sistema de gestion de empleados
links:
  - label: Frontend (React)
    url: https://github.com/amaliaPonce/Business-System
  - label: Backend (Node.js)
    url: https://github.com/amaliaPonce/Business-System-Backend
tools: [React, Vite, TailwindCSS, Node.js, Express, JWT, MySQL]
---

Aplicacion **full-stack** para gestion de empleados con arquitectura cliente-servidor separada.

**Frontend (Business-System):**
- React 18 + Vite + TailwindCSS
- Autenticacion JWT (login, registro, refresh token, logout)
- Dashboard con metricas, tablas paginadas, filtros, ordenacion
- CRUD completo: empleados, departamentos, roles, permisos
- Formularios validados (React Hook Form + Zod)
- Modo oscuro/claro, responsive

**Backend (Business-System-Backend):**
- Node.js + Express
- Autenticacion JWT con access/refresh tokens, middleware de proteccion
- API RESTful con validacion (express-validator)
- Base de datos MySQL con migraciones
- Tests automatizados (Jest + Supertest)
- Despliegue en Azure Web Apps con GitHub Actions

**Seguridad:** Rate limiting, CORS, helmet, sanitizacion, variables de entorno.