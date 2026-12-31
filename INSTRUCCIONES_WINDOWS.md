# Iniciar Plantillas Futuras en Windows 11

Requisitos: Node.js 22.12 o superior, Docker Desktop y PowerShell.

## Generar tu primer proyecto

```powershell
cd .\Plantillas_Futuras_Starter
node .\tools\create-project.mjs tienda-acme
cd .\generated\tienda-acme
corepack enable
corepack pnpm install
corepack pnpm db:up
corepack pnpm db:generate
corepack pnpm db:push
corepack pnpm db:seed
corepack pnpm dev
```

La generación crea `apps/api/.env` con un secreto JWT y una contraseña administrativa aleatorios. Abre ese archivo **localmente** para consultar el acceso de `admin@local.test`. No compartas el archivo ni lo subas a Git.

- Tienda: http://localhost:3000
- Guía: http://localhost:3000/bienvenida
- Administrador: http://localhost:3001
- API: http://localhost:4000/api/health

Si `corepack enable` falla por permisos, abre PowerShell como administrador únicamente para ese comando. Si Docker está apagado, enciende Docker Desktop antes de `pnpm db:up`.

> Importante: la plantilla no procesa pagos. Es una base técnica con CRUD y ejemplos, no un e-commerce listo para cobrar.
