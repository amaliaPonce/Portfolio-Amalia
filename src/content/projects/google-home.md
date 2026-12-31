---
title: Google Home
summary: "Panel tactil para Nest Hub 1024x600: controles Mac, YouTube, IA local, macro Buenas noches."
category: web
order: 5
featured: true
role: Arquitectura, desarrollo full-stack y hardware
status: En produccion (mesita de noche)
cover: /media/google-home.webp
coverAlt: Captura del panel en Nest Hub mostrando controles de Mac y asistentes IA
links:
  - label: Ver el codigo
    url: https://github.com/amaliaPonce/google-home
tools: [React, TypeScript, Node 24, Vite, Python, pychromecast, macOS osascript/blueutil/pmset]
---

Panel de control casero para **Google Nest Hub (1024 x 600)** que funciona 100 % en red local, sin dependencias en la nube.

**Que hace:**
- **Tu Mac**: CPU, RAM, GPU, red, bateria, TouchDesigner FPS. Audio routing (Mac / ZIU Z-MAX PRO), volumen, mute, Bluetooth. Boton "Buenas noches": pausa musica -> DND -> pantalla negra -> suspende Mac -> apaga Nest Hub (con confirmacion token).
- **Asistentes IA**: Actividad y consumo real de Claude Code, Codex, Gemini (Antigravity), Ollama, Nemotron, Agnes. Tokens, prompts/hora, fallos, cuotas oficiales. Explicaciones en espanol "para tontitos".
- **Musica**: YouTube en Chrome del Mac -> audio por ZIU o altavoces. Play/pausa, seek, volumen, sleep timer.
- **Foco**: Temporizador Pomodoro persistente (supervive recargas).
- **Noche**: Reloj grande, modo bajo consumo, pixel-shift anti-quemado OLED.

**Arquitectura:** React 19 + TypeScript + Vite (frontend) . Node HTTP + SSE + WebSocket (backend) . macOS osascript/blueutil/pmset (controles Mac) . pychromecast + DashCast (Nest Hub).

**Seguridad:** Solo LAN, cookie de emparejamiento 32 bytes, cabecera X-Hub: 1, confirmacion de un solo uso (15 s), sin telemetria externa.

**CI/CD:** GitHub Actions (type-check, tests, build, Python validation, secret scanning con gitleaks).