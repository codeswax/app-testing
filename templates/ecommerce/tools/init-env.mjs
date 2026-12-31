import { randomBytes } from 'node:crypto';
import { readFile, writeFile, stat } from 'node:fs/promises';
import { resolve } from 'node:path';
const dest = resolve('apps/api/.env');
try {
  await stat(dest);
  console.log('El archivo apps/api/.env ya existe; no se modificó.');
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
  const source = await readFile('apps/api/.env.example', 'utf8');
  const env = source
    .replace('CAMBIAR_POR_CLAVE_ALEATORIA', randomBytes(48).toString('base64url'))
    .replace('CAMBIAR_POR_PASSWORD_ALEATORIA', randomBytes(20).toString('base64url'));
  await writeFile(dest, env, { mode: 0o600, flag: 'wx' });
  console.log('Se creó apps/api/.env con secretos aleatorios. Abre ese archivo para consultar la contraseña local de admin@local.test. NO lo subas a Git.');
}
