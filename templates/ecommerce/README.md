# {{PROJECT_NAME}} — plantilla de comercio electrónico

Starter original y explicativo. Incluye **tienda**, **administración protegida**, **API NestJS/PostgreSQL**, **generación de datos**, **pruebas**, **documentación** y una pantalla de bienvenida que enseña rutas, datos, estado y formularios.

## Qué está implementado

- Tienda: catálogo público, detalle de producto, carrito local y página de resumen **sin cobro**.
- Administración: login por API, cookie HttpOnly gestionada en Next.js, listado de productos, creación, edición y eliminación.
- Backend: autenticación administrativa con contraseña hasheada y JWT, productos CRUD, Zod para respuestas del cliente, DTO y guard de rol en servidor, Prisma/PostgreSQL.
- Guías educativas: `/bienvenida`, `/ejemplos/rutas`, `/ejemplos/consultas`, `/ejemplos/estado`, `/ejemplos/formularios`, `/ejemplos/auth`.

> **No es una plataforma comercial lista para producción.** No incorpora pasarela real, facturación, pedidos persistentes, recuperación de cuenta, emails transaccionales ni protección adicional contra abuso. Revisa `docs/SECURITY.md` antes de desplegar.

## Instalación (Windows, Linux o macOS)

1. Instala Node.js 22.12+ y Docker Desktop.
2. Activa pnpm con `corepack enable`.
3. Abre una terminal en esta carpeta.

```bash
corepack pnpm install
corepack pnpm setup
corepack pnpm db:up
corepack pnpm db:generate
corepack pnpm db:push
corepack pnpm db:seed
corepack pnpm dev
```

La aplicación se inicia en tres puertos:

| Componente | URL local |
| --- | --- |
| Tienda | http://localhost:3000 |
| Bienvenida y ejemplos | http://localhost:3000/bienvenida |
| Administración | http://localhost:3001 |
| API salud | http://localhost:4000/api/health |
| Productos API | http://localhost:4000/api/products |

Admin: correo `admin@local.test` y contraseña **generada de forma aleatoria** en `apps/api/.env` por `pnpm setup`. No publiques ese archivo. El script de seed necesita que `pnpm setup` se haya ejecutado primero.

## Preparar un agente de IA

```bash
pnpm ai:brief --brand "Marca ejemplo" --sector "Moda" --features "Filtros por talla, color y disponibilidad"
```

Lee `docs/ai/ENCARGO.md`, `docs/AI_WORKFLOW.md` y `AGENTS.md`. Este comando prepara instrucciones para Codex u otro agente, pero no ejecuta IA automáticamente.

## Desarrollo cotidiano

```bash
pnpm dev                # los 3 servidores
pnpm dev:store          # solo tienda
pnpm dev:admin          # solo administración
pnpm dev:api            # solo API
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

Cualquier migración hacia producción debe utilizar migraciones versionadas con `prisma migrate dev/deploy`. `db:push` es exclusivamente un atajo para desarrollo local.

## Dónde comienzo

- `docs/GETTING_STARTED.md`: tutorial de 20 minutos.
- `docs/ARCHITECTURE.md`: organización y flujo de datos.
- `docs/SECURITY.md`: controles existentes y pendientes.
- `docs/AI_WORKFLOW.md`: cómo darle trabajo al agente de IA.
- `AGENTS.md`: instrucciones generales de automatización y calidad.

No contiene archivos del proyecto comercial original. Usa los flujos comunes de un comercio electrónico como referencia funcional, con código propio.
