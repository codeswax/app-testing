# Contrato REST inicial

Raíz: `http://localhost:4000/api`. Todas las fechas son strings ISO tras serializar JSON.

| Método | Ruta | Acceso | Uso |
| --- | --- | --- | --- |
| GET | `/health` | Público | Estado básico de proceso |
| GET | `/products?q=&page=1&limit=24` | Público | Lista paginada (máximo 50 por solicitud) |
| GET | `/products/:slug` | Público | Detalle por slug |
| POST | `/auth/login` | Público | Acceso de admin, devuelve JWT al BFF |
| POST | `/products` | ADMIN | Crea producto |
| PATCH | `/products/:id` | ADMIN | Actualiza campos |
| DELETE | `/products/:id` | ADMIN | Elimina producto |

## Ejemplo de respuesta de producto

```json
{
  "id": "clxxxx",
  "slug": "mochila-urbana",
  "name": "Mochila Urbana",
  "description": "Mochila resistente y ligera para desplazamientos diarios.",
  "category": "Accesorios",
  "priceCents": 4590,
  "stock": 24,
  "imageUrl": null,
  "createdAt": "2026-11-12T00:00:00.000Z",
  "updatedAt": "2026-11-12T00:00:00.000Z"
}
```

> La muestra es ilustrativa: identificadores, fechas y existencias reales dependen de la base local.

## Publicación

La API **no crea pedidos ni procesa pagos**. Toda integración de checkout futuro debe recuperar precios e inventario del servidor y ejecutar una transacción antes de confirmar la compra.
