# Guía rápida para desarrolladores

Después de ejecutar el setup del README, abre `http://localhost:3000/bienvenida`.

## Recorrido

1. **Routing:** revisa `apps/storefront/src/app/ejemplos/rutas/page.tsx` y `.../rutas/[codigo]/page.tsx`. Next.js App Router usa carpetas como rutas, y el parámetro es asíncrono en Next.js 16.
2. **Consulta de datos:** abre `.../ejemplos/consultas/page.tsx`; el hook `useProducts` usa TanStack Query, mientras `lib/api.ts` valida respuestas con Zod.
3. **Estado:** `.../ejemplos/estado/page.tsx` utiliza el store `features/cart/cart.store.ts` para un contador/carrito local. No se guardan contraseñas.
4. **Formularios:** `.../ejemplos/formularios/page.tsx` enseña React Hook Form + Zod con errores de validación.
5. **Autenticación:** `.../ejemplos/auth/page.tsx` describe cómo el panel admin guarda sesión HttpOnly, y el backend valida permisos reales.
6. **Admin:** inicia sesión en http://localhost:3001 y prueba operaciones CRUD con productos de prueba.

## Añadir una página

Crea `apps/storefront/src/app/contacto/page.tsx`. Exporta por defecto un componente React. Añade navegación en `src/components/site-header.tsx`.

## Añadir un endpoint

Crea un módulo/controlador/servicio NestJS en `apps/api/src` y regístralo en `app.module.ts`. Para operaciones privadas utiliza `AdminGuard`; valida entradas con DTO y `ValidationPipe`.

## Añadir un contrato

Define el esquema en `packages/contracts/src/index.ts` con Zod. Utilízalo en el cliente para verificar el JSON recibido de la API. La validación de servidor debe seguir existiendo aunque el cliente valide.

## Estado: una regla simple

- Estado del servidor (listas de productos, disponibilidad): **TanStack Query**.
- Estado compartido del cliente (carrito temporal, preferencias UI): **Zustand**.
- Parámetros de búsqueda/filtros navegables: **URL**.
- Formularios: **React Hook Form**.

## Antes de reutilizarlo para un cliente

Cambia nombre, estilos y textos; configura dominio/HTTPS/CORS; define roles, almacenamiento, impuestos, moneda, pagos y política de privacidad; crea pruebas de integración y despliega migrations reales. Consulta `docs/SECURITY.md`.
