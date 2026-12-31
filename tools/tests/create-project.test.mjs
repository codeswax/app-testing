import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtemp, readFile, readdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const script = resolve(fileURLToPath(new URL('../create-project.mjs', import.meta.url)));
function run(...args) { return spawnSync(process.execPath, [script, ...args], { encoding: 'utf8' }); }
test('el CLI rechaza nombres inseguros', () => {
  const p = run('../escape', '--dry-run');
  assert.notEqual(p.status, 0);
  assert.match(p.stderr, /Nombre inválido/);
});
test('el CLI acepta dry-run sin escribir', () => {
  const p = run('empresa-demo', '--dry-run');
  assert.equal(p.status, 0);
  assert.match(p.stdout, /Se generaría/);
});
test('genera un proyecto con secretos únicos sin pisar otros directorios', async () => {
  const output = await mkdtemp(join(tmpdir(), 'pf-test-'));
  try {
    const p = run('mi-empresa', '--output', output);
    assert.equal(p.status, 0, p.stderr);
    const root = join(output, 'mi-empresa');
    const pkg = JSON.parse(await readFile(join(root, 'package.json'), 'utf8'));
    assert.equal(pkg.name, 'mi-empresa');
    const env = await readFile(join(root, 'apps/api/.env'), 'utf8');
    assert.match(env, /JWT_SECRET=[A-Za-z0-9_-]{32,}/);
    assert.match(env, /ADMIN_PASSWORD=[A-Za-z0-9_-]{20,}/);
    assert.ok((await readdir(join(root, 'apps/storefront/src/app/bienvenida'))).includes('page.tsx'));
    assert.notEqual(run('mi-empresa', '--output', output).status, 0);
  } finally { await rm(output, { recursive: true, force: true }); }
});
test('sin ejemplos quita rutas educativas', async () => {
  const output = await mkdtemp(join(tmpdir(), 'pf-test-'));
  try {
    assert.equal(run('demo', '--output', output, '--without-examples').status, 0);
    const pages = await readdir(join(output, 'demo/apps/storefront/src/app'));
    assert.ok(!pages.includes('bienvenida'));
    assert.ok(!pages.includes('ejemplos'));
  } finally { await rm(output, { recursive: true, force: true }); }
});
