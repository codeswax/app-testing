"use client";
import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@starter/ui';
export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState(''); const [password, setPassword] = useState('');
  const [error, setError] = useState(''); const [loading, setLoading] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(''); setLoading(true);
    try {
      const response = await fetch('/api/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) });
      if (!response.ok) { const data = await response.json() as { message?: string }; throw new Error(data.message ?? 'No se pudo iniciar sesión'); }
      router.replace('/'); router.refresh();
    } catch (err) { setError(err instanceof Error ? err.message : 'Error inesperado'); }
    finally { setLoading(false); }
  }
  return <main className="grid min-h-screen place-items-center bg-gradient-to-br from-slate-900 to-indigo-950 px-5"><div className="w-full max-w-md rounded-3xl border border-white/20 bg-white p-8 shadow-2xl"><p className="text-xs font-bold uppercase tracking-widest text-indigo-600">Plantillas Futuras</p><h1 className="mt-3 text-3xl font-black">Acceso administrativo</h1><p className="mt-2 text-sm text-slate-600">Cuenta local del seed. El token se guarda en cookie HttpOnly, nunca en localStorage.</p><form onSubmit={submit} className="mt-8 space-y-5"><div><label className="mb-1 block text-sm font-semibold" htmlFor="email">Correo</label><input id="email" type="email" required value={email} onChange={e => setEmail(e.target.value)} autoComplete="username" className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-indigo-500" placeholder="admin@local.test"/></div><div><label className="mb-1 block text-sm font-semibold" htmlFor="password">Contraseña</label><input id="password" type="password" required value={password} onChange={e => setPassword(e.target.value)} autoComplete="current-password" className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-indigo-500" placeholder="La contraseña de apps/api/.env"/></div>{error && <p role="alert" className="rounded-lg bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}<Button type="submit" disabled={loading} className="w-full">{loading ? 'Verificando...' : 'Entrar al administrador'}</Button></form></div></main>;
}
