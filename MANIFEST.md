# Entrega — Plantillas Futuras Starter

## Incluye

- `tools/create-project.mjs`: generador Node.js (`ecommerce`, `postgres`, `--without-examples`).
- `tools/tests/create-project.test.mjs`: cuatro pruebas de CLI.
- `templates/ecommerce/apps/storefront`: tienda Next.js 16, página `/bienvenida` y cinco ejemplos.
- `templates/ecommerce/apps/admin`: BFF Next.js 16 + sesión HttpOnly + CRUD de productos.
- `templates/ecommerce/apps/api`: NestJS 12 + PostgreSQL + Prisma ORM 7, guard ADMIN y autenticación JWT.
- `templates/ecommerce/packages/ui`: elementos de diseño reutilizables.
- `templates/ecommerce/packages/contracts`: esquemas Zod.
- `templates/ecommerce/tools/prepare-ai-brief.mjs`: archivo de tareas para agentes.
- `templates/ecommerce/docs`: arquitectura, seguridad, instalación, referencia API y flujo de IA.
- `INSTRUCCIONES_WINDOWS.md`: comandos para Windows 11.

## Alcance

La primera plantilla es ecommerce + PostgreSQL. No implementa cobros, órdenes comerciales, multitenancy ni autoejecución del agente. La compilación completa requiere instalar dependencias y PostgreSQL: aquí no hay salida al registro npm ni Docker. El CLI sí fue probado con Node.js.
