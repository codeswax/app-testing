# Trabajar con un agente de IA (Codex, Claude Code, Cursor)

## Prompt inicial para abrir el proyecto

> Revisa AGENTS.md, docs/ARCHITECTURE.md, docs/SECURITY.md y docs/GETTING_STARTED.md. Resume qué rutas y contratos usan el módulo de productos. No modifiques nada todavía; identifica riesgos de seguridad y pruebas necesarias.

## Preparar un encargo desde la terminal

```bash
pnpm ai:brief --brand "Empresa ACME" --sector "Ropa" --features "Crear un catálogo con filtros de talla y color"
```

El comando genera `docs/ai/ENCARGO.md`; ábrelo en Codex, Cursor o Claude Code junto con `AGENTS.md`. **No ejecuta un agente ni envía archivos o secretos a servicios externos automáticamente**.

## Implementar una funcionalidad

> Implementa un filtro de categoría en el catálogo público. Mantén los parámetros en la URL; la respuesta remota debe seguir validándose con Zod; añade tests de lógica y actualiza GETTING_STARTED. Respeta el AGENTS.md. Muestra exactamente qué cambiaste y el resultado de lint/typecheck/test.

## Crear una empresa nueva

1. Ejecutar `node tools/create-project.mjs nueva-tienda` desde Plantillas Futuras.
2. Abrir la carpeta `generated/nueva-tienda` en el editor con el agente.
3. Pedirle que lea AGENTS.md antes de cualquier cambio.
4. Indicar identidad de marca, módulos, usuarios, procesos y criterios de aceptación.
5. Revisar diffs y pruebas. Nunca delegar aprobación de pagos/permisos de producción sin validación humana.

## Reglas para agentes

No inventar integraciones que no están implementadas. No habilitar pagos sin pruebas del servidor. No eliminar controles de roles. No poner variables privadas en `NEXT_PUBLIC_`. Preguntar únicamente cuando una decisión empresarial haga imposible una implementación responsable; no bloquear detalles técnicos normales.
