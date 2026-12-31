# Instrucciones del repositorio (agentes de IA)

Este es un proyecto generador con tienda Next.js, administración Next.js y API NestJS.

## Orden obligatorio antes de modificar código
1. Leer `docs/ARCHITECTURE.md`, `docs/SECURITY.md` y el README.
2. Identificar si el cambio corresponde a `apps/storefront`, `apps/admin`, `apps/api` o a un paquete.
3. Proponer cambios acotados, preservar las API públicas y no duplicar estado de servidor en Zustand.
4. Añadir pruebas; ejecutar `pnpm lint`, `pnpm typecheck` y `pnpm test` si hay dependencias instaladas.
5. Documentar cualquier variable o endpoint nuevo.

## Seguridad
- Nunca imprimir, copiar a documentación o versionar archivos `.env`, contraseñas, tokens o datos de clientes.
- Toda escritura sobre productos requiere rol ADMIN en la API; no confiar en ocultar botones en el frontend.
- No almacenar JWT ni contraseñas en `localStorage`; el admin utiliza cookie HttpOnly de sesión en su BFF.
- No aceptar importes de cobro proporcionados por el cliente; el checkout real aún NO está implementado.
- La demo se ejecuta localmente. Antes de desplegar: ajustar CORS, cookies, CSRF, límites de peticiones, HTTPS, rotación y observabilidad.

## Convenciones
- TypeScript estricto, módulos por funcionalidad y nombres descriptivos.
- Zod en datos remotos del frontend; DTO/validation pipes en la API.
- Query cache: TanStack Query. Estado local del carrito: Zustand.
- Reutilizar `packages/ui` y `packages/contracts` si el componente o contrato lo requiere.
- No introducir librerías sin explicar su valor; evita código muerto y saltarte validaciones de compilación.
- NO reutilizar código, íconos, imágenes ni recursos comerciales de PickBazar.

## Peticiones de ejemplo
- "Añade filtros a productos respetando arquitectura, pruebas y documentación".
- "Crea un módulo de clientes en API + administración, protegido por rol, con tests".
- "Sustituye el catálogo demo de la tienda por un diseño de una marca, sin cambiar contratos".
