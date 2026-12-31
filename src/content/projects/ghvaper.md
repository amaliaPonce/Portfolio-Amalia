---
title: ghvaper
summary: "Backend Express para pedidos, presupuestos y notificaciones email. Deploy en Azure con GitHub Actions."
category: web
order: 9
featured: false
role: Desarrollo backend y DevOps
status: En produccion
cover: /media/ghvaper.webp
coverAlt: Diagrama de arquitectura del backend ghvaper
links:
  - label: Backend (Express)
    url: https://github.com/amaliaPonce/ghvaper
  - label: Frontend
    url: https://github.com/amaliaPonce/ghvaper-front
tools: [Node.js, Express, Nodemailer, Azure Web Apps, GitHub Actions, Docker]
---

Backend **Express** para gestion de pedidos y presupuestos con notificaciones por email, desplegado en **Azure Web Apps** con **GitHub Actions**.

**Funcionalidades:**
- API REST para crear/consultar pedidos y presupuestos
- Calculo automatico de precios con reglas de negocio configurables
- Notificaciones email transaccionales (Nodemailer + plantillas HTML)
- Panel admin para gestion de pedidos (frontend separado: ghvaper-front)
- Validacion de entrada, manejo de errores centralizado
- Logs estructurados (Pino) + healthcheck endpoint

**DevOps:**
- Dockerfile multi-stage (build -> runtime minimal)
- GitHub Actions CI/CD: lint -> test -> build image -> push ACR -> deploy Azure
- Variables de entorno en Azure App Configuration / Key Vault
- Blue-green deployment slots (staging -> production)
- Health checks y auto-healing en Azure

**Frontend (ghvaper-front):** React + Vite para panel admin (gestion pedidos, clientes, estadisticas).

Stack: Node 20 + Express + TypeScript + MySQL/PostgreSQL + Azure.