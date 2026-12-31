---
title: Timestamp Microservice
summary: "Microservicio Node.js/Express para timestamps Unix/UTC. Tests automatizados y Docker."
category: web
order: 14
featured: false
role: Desarrollo backend (microservicio)
status: Proyecto completo
cover: /media/timestamp-api.webp
coverAlt: Documentacion de la API Timestamp
links:
  - label: Ver el codigo
    url: https://github.com/amaliaPonce/Timestamp
tools: [Node.js, Express, TypeScript, Jest, Docker, GitHub Actions]
---

Microservicio **Node.js + Express** (TypeScript) que convierte fechas a **Unix timestamp** y **UTC ISO 8601**.

**Endpoints:**
- `GET /api/:date?` -> `{ unix: 1234567890, utc: "Fri, 13 Feb 2009 23:31:30 GMT" }`
- Acepta: Unix ms (`1234567890000`), ISO (`2009-02-13`), natural (`February 13, 2009`)
- Validacion robusta + errores descriptivos (`{ error: "Invalid Date" }`)

**Calidad:**
- Tests unitarios (Jest + Supertest) -> cobertura 100%
- Tests de integracion: casos borde (leap years, DST, limites Unix)
- Dockerfile multi-stage (Alpine, non-root user, healthcheck)
- GitHub Actions: lint -> test -> build -> push GHCR
- OpenAPI/Swagger generado desde codigo (tsdoc + swagger-jsdoc)

**Deploy:** Fly.io / Railway / Render / Azure Container Apps con 0 config extra.

Ejercicio clasico de freeCodeCamp Backend APIs, llevado a produccion real.