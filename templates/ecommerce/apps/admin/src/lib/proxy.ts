import { token, sameOrigin } from './session';
const api = (process.env.API_INTERNAL_URL ?? 'http://localhost:4000').replace(/\/$/, '');
export async function adminProxy(req: Request, resource: string): Promise<Response> {
  const bearer = await token();
  if (!bearer) return Response.json({ message: 'Sesión requerida' }, { status: 401 });
  if (req.method !== 'GET' && !sameOrigin(req)) return Response.json({ message: 'Origen no permitido' }, { status: 403 });
  const incoming = new URL(req.url);
  const endpoint = `${api}/api/${resource}${incoming.search}`;
  const body = req.method === 'GET' ? undefined : await req.text();
  if (body && body.length > 20_000) return Response.json({ message: 'Solicitud demasiado grande' }, { status: 413 });
  try {
    const result = await fetch(endpoint, {
      method: req.method,
      headers: { Authorization: `Bearer ${bearer}`, ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}) },
      body, cache: 'no-store',
    });
    return new Response(await result.text(), { status: result.status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
  } catch { return Response.json({ message: 'No se pudo contactar con la API NestJS' }, { status: 502 }); }
}
