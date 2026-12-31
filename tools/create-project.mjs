#!/usr/bin/env node
import { cp, mkdir, readFile, rm, stat, writeFile } from 'node:fs/promises';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { createInterface } from 'node:readline/promises';

const here = dirname(fileURLToPath(import.meta.url));
const repo = resolve(here, '..');
const usage = `Uso: node tools/create-project.mjs <nombre> [--output ruta] [--template ecommerce] [--backend postgres] [--without-examples] [--dry-run]

Ejemplos:
  node tools/create-project.mjs tienda-acme
  node tools/create-project.mjs tienda-acme --output ./clientes
  node tools/create-project.mjs tienda-acme --without-examples
`;

function parseArgs(args) {
  const opts = { name: '', output: join(repo, 'generated'), template: 'ecommerce', backend: 'postgres', examples: true, dryRun: false };
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '--help' || arg === '-h') return { help: true };
    if (arg === '--without-examples') opts.examples = false;
    else if (arg === '--with-examples') opts.examples = true;
    else if (arg === '--dry-run') opts.dryRun = true;
    else if (['--output', '--template', '--backend'].includes(arg)) {
      if (!args[i + 1]) throw new Error(`Falta el valor de ${arg}`);
      opts[arg.slice(2)] = args[++i];
    } else if (arg.startsWith('-')) throw new Error(`Opción desconocida: ${arg}`);
    else if (opts.name) throw new Error('Indica solo un nombre de proyecto.');
    else opts.name = arg;
  }
  return opts;
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) return console.log(usage);
  if (!opts.name && process.stdin.isTTY) {
    const rl = createInterface({ input: process.stdin, output: process.stdout });
    try { opts.name = (await rl.question('Nombre del proyecto (ej. tienda-acme): ')).trim(); }
    finally { rl.close(); }
  }
  if (!/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(opts.name)) throw new Error('Nombre inválido. Usa minúsculas, números y guiones (ej. tienda-acme).');
  if (opts.template !== 'ecommerce') throw new Error('Por ahora solo está disponible la plantilla ecommerce.');
  if (opts.backend !== 'postgres') throw new Error('Por ahora solo está disponible el backend postgres.');
  const source = join(repo, 'templates', opts.template);
  const destination = resolve(opts.output, opts.name);
  try { await stat(destination); throw new Error(`La carpeta ya existe: ${destination}`); }
  catch (error) { if (error.code !== 'ENOENT') throw error; }
  if (opts.dryRun) return console.log(`Se generaría ${destination} desde ${source}`);
  await mkdir(resolve(opts.output), { recursive: true });
  try {
    await cp(source, destination, { recursive: true, errorOnExist: true, force: false, filter: (file) => !/(?:^|[/\\])(node_modules|\.next|dist|\.env|generated)(?:$|[/\\])/.test(file) });
    const pkgPath = join(destination, 'package.json');
    const pkg = JSON.parse(await readFile(pkgPath, 'utf8'));
    pkg.name = opts.name;
    await writeFile(pkgPath, JSON.stringify(pkg, null, 2) + '\n');
    const configPath = join(destination, 'project.config.json');
    const projectConfig = JSON.parse(await readFile(configPath, 'utf8'));
    projectConfig.name = opts.name;
    await writeFile(configPath, JSON.stringify(projectConfig, null, 2) + '\n');
    const readme = join(destination, 'README.md');
    await writeFile(readme, (await readFile(readme, 'utf8')).replaceAll('{{PROJECT_NAME}}', opts.name));
    if (!opts.examples) {
      await rm(join(destination, 'apps', 'storefront', 'src', 'app', 'ejemplos'), { recursive: true, force: true });
      await rm(join(destination, 'apps', 'storefront', 'src', 'app', 'bienvenida'), { recursive: true, force: true });
      // La portada se sustituye para no dejar enlaces a las páginas eliminadas.
      const initialPage = join(destination, 'apps', 'storefront', 'src', 'app', 'page.tsx');
      const page = await readFile(join(destination, 'tools', 'home-no-examples.tsx'), 'utf8');
      await writeFile(initialPage, page);
    }
    if (!opts.examples) {
      const doc = await readFile(readme, 'utf8');
      await writeFile(readme, doc.replace(/- Guías educativas:.*\n/, '- Guías educativas excluidas durante la generación (`--without-examples`).\n').replace('http://localhost:3000/bienvenida', '(no disponible sin ejemplos)'));
    }
    const result = spawnSync(process.execPath, ['tools/init-env.mjs'], { cwd: destination, encoding: 'utf8' });
    if (result.status !== 0) throw new Error(result.stderr || 'Falló la configuración del entorno.');
    console.log(`\nCreado: ${destination}\n${result.stdout}\nSiguiente paso:\n cd "${destination}"\n corepack pnpm install\n corepack pnpm db:up\n corepack pnpm db:generate\n corepack pnpm db:push\n corepack pnpm db:seed\n corepack pnpm dev`);
  } catch (error) {
    await rm(destination, { recursive: true, force: true });
    throw error;
  }
}
main().catch((error) => { console.error(`Error: ${error.message}`); process.exitCode = 1; });
