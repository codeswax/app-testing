import { NextResponse } from 'next/server';
import { z } from 'zod';
import { sameOrigin, SESSION_COOKIE_NAME } from '@/lib/session';
const schema = z.object({ email: z.email(), password: z.string().min(1) });
export async function POST(request: Request) {
  if (!sameOrigin(request)) return NextResponse.json({ message: 'Origen no permitido' }, { status: 403 });
  let data: unknown;
  try { data = await request.json(); } catch { return NextResponse.json({ message: 'JSON inválido' }, { status: 400 }); }
  const parsed = schema.safeParse(data);
  if (!parsed.success) return NextResponse.json({ message: 'Correo o contraseña inválidos' }, { status: 400 });
  try {
    const api = (process.env.API_INTERNAL_URL ?? 'http://localhost:4000').replace(/\/$/, '');
    const response = await fetch(`${api}/api/auth/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(parsed.data), cache: 'no-store' });
    if (!response.ok) return NextResponse.json({ message: 'Credenciales incorrectas o servicio no disponible' }, { status: response.status === 401 ? 401 : 502 });
    const payload = await response.json() as { accessToken?: string; expiresIn?: number };
    if (typeof payload.accessToken !== 'string') return NextResponse.json({ message: 'Respuesta inesperada de la API' }, { status: 502 });
    const result = NextResponse.json({ ok: true });
    result.cookies.set(SESSION_COOKIE_NAME, payload.accessToken, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict', path: '/', maxAge: Math.min(payload.expiresIn ?? 28800, 28800) });
    result.headers.set('Cache-Control', 'no-store');
    return result;
  } catch { return NextResponse.json({ message: 'No se pudo conectar con la API' }, { status: 502 }); }
}
