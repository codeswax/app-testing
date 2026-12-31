# Verificación del Starter Kit

## Comprobado en la entrega

- El generador Node.js ejecuta correctamente cuatro pruebas automatizadas.
- La opción `--without-examples` produce una portada sin enlaces a páginas eliminadas.
- Archivos JSON válidos y sintaxis TypeScript/TSX analizada sin errores de parseo.
- Se generó una aplicación de prueba para inspeccionar su estructura.

## No comprobado desde este entorno

La instalación con pnpm, la compilación real de Next/NestJS, el arranque de PostgreSQL y las pruebas end-to-end **no se pudieron ejecutar** aquí porque el entorno no dispone de acceso al registro npm ni de Docker. El hecho de que el CLI pase sus pruebas no acredita todavía que todas las aplicaciones compilen al instalarse.

## Validación en tu computadora

1. Ejecuta `pnpm install`, `pnpm setup`, `pnpm db:up`, `pnpm db:generate`, `pnpm db:push`, `pnpm db:seed`.
2. Ejecuta `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build`.
3. Inicia `pnpm dev` y visita las tres aplicaciones.
4. Confirma que API muestra productos, que el admin inicia sesión y que CRUD persiste al refrescar.
5. Comprueba que POST `/api/products` sin token devuelve 401 y con token ADMIN sí es admitido.
6. Antes de publicar, completa la lista de `docs/SECURITY.md`.
