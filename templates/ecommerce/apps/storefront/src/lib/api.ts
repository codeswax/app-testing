import { productSchema, productsSchema } from '@starter/contracts';
const baseUrl = (process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000').replace(/\/$/, '');
async function getJson(path: string): Promise<unknown> {
  let response: Response;
  try { response = await fetch(`${baseUrl}/api${path}`, { cache: 'no-store' }); }
  catch { throw new Error('No se pudo conectar con la API. Inicia el servidor NestJS en el puerto 4000.'); }
  if (!response.ok) throw new Error(`La API respondió con el estado ${response.status}`);
  return response.json();
}
export async function fetchProducts(q = '') {
  const params = new URLSearchParams({ limit: '24' });
  if (q.trim()) params.set('q', q.trim());
  return productsSchema.parse(await getJson(`/products?${params.toString()}`));
}
export async function fetchProduct(slug: string) {
  return productSchema.parse(await getJson(`/products/${encodeURIComponent(slug)}`));
}
