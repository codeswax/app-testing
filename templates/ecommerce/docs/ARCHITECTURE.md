# Arquitectura

```text
Navegador comprador → Next.js storefront:3000 → API NestJS:4000 → Prisma 7 → PostgreSQL
                                   └→ Zustand (carrito local)
                                   └→ TanStack Query (caché de consultas)
Navegador admin → Next.js admin:3001 (BFF: /api/*) → API NestJS:4000 → PostgreSQL
             └→ cookie HttpOnly (JWT)               └→ guard ADMIN
```

## Workspaces

- `apps/storefront`: interfaz pública con Next App Router (Server/Client Components).
- `apps/admin`: BFF con Route Handlers Next, sesión guardada por cookie HttpOnly; componentes y formularios de gestión.
- `apps/api`: NestJS (REST), validación DTO, guard de roles, PostgreSQL/Prisma.
- `packages/contracts`: esquemas Zod para validar JSON remoto y reutilizar tipos del cliente.
- `packages/ui`: componentes mínimos de presentación.
- `packages/config`: TypeScript compartido.

## Flujo de productos

1. `GET /api/products` es público y lee productos de PostgreSQL con Prisma.
2. El frontend solicita datos con `fetch`, comprueba HTTP y valida el JSON con Zod.
3. TanStack Query gestiona carga, reintentos, cache y errores; Zustand NO replica esos datos.
4. En administración, un Route Handler recibe la petición, lee JWT de cookie HttpOnly y lo adjunta como Bearer hacia NestJS.
5. NestJS valida firma y rol ADMIN en cada operación de escritura.

## Diseño y extensiones

- Mantener funcionalidad cerca de su uso (`features/products`, `features/cart`).
- No convertir cada componente en un paquete. Extraer al paquete `ui` solo cuando haya dos usos reales.
- No implementar múltiples backends incompatibles antes de tener una abstracción realmente útil.
- Base comercial no significa multiempresa: cada app generada usa su propia base y despliegue. Multi-tenant exige aislamiento y auditoría adicionales.

## Decisiones de la primera versión

- **Next.js 16:** permite storefront renderizado en servidor y un admin con BFF, evitando exponer JWT al cliente.
- **NestJS 12 + Prisma 7/PostgreSQL:** API persistente, separación de capas y esquema de datos.
- **Zustand + TanStack Query:** separación entre estado del cliente y estado remoto.
- **Tailwind v4:** estilos compartidos por tokens CSS; cero componentes de terceros propietarios.

## Fuera del alcance

Checkout real, almacenamiento de pedidos, impuestos legales de cada país, multi-tenant, recuperación de contraseña, observabilidad de producción y políticas de retención. La pantalla de resumen del carrito NO procesa pagos.
