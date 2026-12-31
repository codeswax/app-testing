# Seguridad: guía de despliegue

## Controles incluidos

- Autenticación del administrador con `bcryptjs` y JWT firmado; cuenta demo creada por seed.
- Escritura de productos protegida en API mediante `AdminGuard`, no solo por visibilidad en UI.
- Next.js admin almacena JWT en cookie HttpOnly, SameSite=Strict, `secure` en producción.
- Route Handlers de escritura comparan `Origin` con el host configurado, como defensa CSRF básica.
- DTO y `ValidationPipe` del lado servidor; contratos Zod del lado cliente.
- `.env` excluidos de Git; la herramienta genera secretos aleatorios locales.
- El API retorna mensajes genéricos de autenticación y no devuelve hashes de contraseña.
- Docker PostgreSQL solo expone puerto en `127.0.0.1` en desarrollo.

## Pendientes antes de exponerlo a Internet

1. TLS/HTTPS y una estrategia de dominios/sesiones; ajustar `ADMIN_ORIGIN`, `CORS_ORIGINS`, cookies/proxy y política CSRF.
2. Protección contra fuerza bruta y rate limits (login/API), registro de eventos y alertas.
3. Gestión de usuarios, alta/baja de administradores, recuperación de acceso y MFA cuando corresponda.
4. Rotación de secretos y almacenamiento en secret manager; nunca usar credenciales del seed en producción.
5. Política de errores, logs estructurados (sin secretos), backups, restauración y monitoreo.
6. Pruebas end-to-end, de permisos, sanitización, dependencias y pentest antes del go-live.
7. Migrations versionadas: `prisma migrate dev` y `migrate deploy` en lugar de `db push`.
8. Añadir idempotencia, transacciones, cálculos del servidor y validación de pasarela antes de cobrar.
9. Una política de subida/almacenamiento de imágenes y validación de archivos, si se introduce.
10. Revisar límites del hosting, privacidad, cookies y legislación pertinente.

## Notas del entorno demo

- PostgreSQL usa password conocido **solo local** en docker-compose; reemplazar si se despliega.
- El carrito es temporal en memoria del navegador: no constituye una orden de compra.
- La cuenta demo se crea desde `ADMIN_EMAIL` y `ADMIN_PASSWORD` en `.env` tras ejecutar `pnpm db:seed`.
- No se ofrece register público ni tokens guardados en localStorage.
