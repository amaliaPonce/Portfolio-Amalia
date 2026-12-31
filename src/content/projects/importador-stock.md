---
title: Importador Stock PrestaShop
summary: "Sistema PHP para procesar Excel de proveedores y actualizar stock automaticamente en PrestaShop."
category: ecommerce
order: 20
featured: false
role: Desarrollo backend y automatizacion
status: En produccion
cover: /media/importador-stock.webp
coverAlt: Interfaz del importador de stock procesando archivos Excel
links:
  - label: Ver el codigo
    url: https://github.com/amaliaPonce/Importador_stock
tools: [PHP, MySQL, PrestaShop, Excel, .env, Docker]
---

Sistema personalizado en **PHP** para automatizar la actualizacion de catalogo y stock en **PrestaShop** a partir de archivos Excel de proveedores.

**Funcionalidades:**
- Procesa multiples formatos Excel (xlsx, xls, csv) de distintos proveedores
- Control individual por marca/proveedor con mapeo de columnas configurable
- Anonimizacion de datos sensibles en logs y base de datos
- Interfaz minima en `index.php` para subida y ejecucion manual
- Variables de entorno (`.env`) para credenciales BD, rutas, API keys
- Validacion y saneamiento de datos antes de insertar/actualizar
- Reporte de errores y productos no encontrados
- Idempotente: re-ejecutable sin duplicados

**Arquitectura:** PHP 8 + MySQL + Composer (PhpSpreadsheet). Contenedorizable con Docker. Variables de entorno para entorno dev/staging/prod.

Relacionado con la experiencia **Ciclos Cabello** (gestion catalogo PrestaShop + SEO).