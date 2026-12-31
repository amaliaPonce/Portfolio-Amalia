---
title: Angular Blog
summary: "Blog con Angular: articulos, vista detalle, autenticacion y panel admin."
category: web
order: 13
featured: false
role: Desarrollo frontend (Angular)
status: Proyecto de aprendizaje
cover: /media/angular-blog.webp
coverAlt: Captura del blog en Angular
links:
  - label: Ver el codigo
    url: https://github.com/amaliaPonce/Angular-Blog
tools: [Angular, TypeScript, RxJS, Angular Router, Firebase/Backend]
---

Blog **full-featured** construido con **Angular** (standalone components, signals).

- **Arquitectura modular**: Core, Shared, Features (posts, auth, admin)
- **Standalone components** + **Signals** (Angular 17+) para reactividad fine-grained
- **Router** con lazy loading: `/posts`, `/post/:slug`, `/admin`, `/login`
- **Autenticacion**: Guards, interceptors (JWT), login/registro, protected routes
- **CRUD articulos**: Markdown editor, imagenes, categorias, tags, borradores
- **Estado**: Signals + RxJS para datos asincronos (HTTP, WebSocket)
- **Testing**: Unit (Jest), E2E (Cypress/Playwright)
- **Pipes personalizados**: fecha, lectura estimada, truncado, slugify

**Stack:** Angular 17+ + TypeScript + SCSS + RxJS. Base solida para apps escalables.
