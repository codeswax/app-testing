# Plantillas Futuras — generador

Base original para crear proyectos empresariales reutilizables, sin reutilizar código licenciado de terceros.

## Requisitos

- Node.js 22.12+ y pnpm 10 (Corepack: `corepack enable`).
- Docker Desktop, solo para PostgreSQL en desarrollo.

## Crear una aplicación

```bash
node tools/create-project.mjs mi-tienda
# o interactivo, cuando la terminal lo soporte:
node tools/create-project.mjs
# revisar opciones:
node tools/create-project.mjs --help
```

Por defecto se genera en `generated/mi-tienda`. El generador incluye los ejemplos de `/bienvenida` salvo que se indique `--without-examples`.

```bash
cd generated/mi-tienda
corepack pnpm install
corepack pnpm setup             # Crea apps/api/.env con secretos aleatorios
corepack pnpm db:up
corepack pnpm db:generate
corepack pnpm db:push
corepack pnpm db:seed
corepack pnpm dev
```

La contraseña de administración queda únicamente en el archivo local `apps/api/.env` (ignorado por Git). Consulta el README del proyecto generado para los puertos y las limitaciones.

## Contenido

- `templates/ecommerce/`: plantilla íntegra, con tienda Next.js, administración Next.js, NestJS y PostgreSQL.
- `tools/create-project.mjs`: copia, personalización y configuración.
- `tools/tests/`: pruebas sin dependencias del generador.

El generador admite por ahora **ecommerce + PostgreSQL**. Otras variantes (Firebase, SaaS, dashboard aislado) podrán agregarse como templates concretos, sin prometer compatibilidad que todavía no está implementada.

## Comprobar el generador

```bash
npm test
node tools/create-project.mjs demo --dry-run
```

No se incluyen `node_modules`, secretos ni activos de PickBazar.
