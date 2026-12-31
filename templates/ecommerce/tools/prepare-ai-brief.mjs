#!/usr/bin/env node
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { join, resolve } from 'node:path';

const config = JSON.parse(await readFile('project.config.json', 'utf8'));
const args = process.argv.slice(2);
function option(name) {
  const pos = args.indexOf(`--${name}`);
  return pos >= 0 ? args[pos + 1] : undefined;
}
if (args.includes('--help')) {
  console.log('Uso: pnpm ai:brief --brand "Marca" --sector "Ropa" --features "categorías, filtros"');
  process.exit(0);
}
const brand = option('brand') ?? config.name;
const sector = option('sector') ?? 'e-commerce general';
const features = option('features') ?? 'personalización visual del catálogo';
for (const value of [brand,sector,features]) {
  if (value.length > 1000) throw new Error('Texto demasiado largo. Máximo 1000 caracteres por campo.');
}
const message = `# Encargo para agente de programación\n\n` +
`## Contexto\n\nProyecto: ${config.name}\nEmpresa/marca: ${brand}\nSector: ${sector}\n\n` +
`## Objetivo\n\n${features}\n\n` +
`## Instrucciones obligatorias\n\n` +
`1. Lee AGENTS.md, docs/ARCHITECTURE.md y docs/SECURITY.md antes de modificar código.\n` +
`2. Revisa los módulos existentes y plantea un plan breve.\n` +
`3. Implementa la personalización sin romper rutas, contratos, roles ni validaciones.\n` +
`4. Incluye pruebas y ejecuta lint, typecheck, test y build cuando sea posible.\n` +
`5. No declares pagos listos ni generes secretos. Indica cambios, limitaciones y pendientes.\n`;
await mkdir('docs/ai', { recursive: true });
const file = resolve(join('docs', 'ai', 'ENCARGO.md'));
await writeFile(file, message, 'utf8');
console.log(`Encargo generado: ${file}\nAbre el proyecto en tu agente (ej. Codex) y pídele: "Lee docs/ai/ENCARGO.md y ejecuta el encargo respetando AGENTS.md".`);
