"use client";
import { useEffect, useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { productInputSchema, productsSchema, type Product } from '@starter/contracts';
import { Button, Card } from '@starter/ui';

type Draft = { name: string; slug: string; description: string; category: string; priceCents: string; stock: string; imageUrl: string };
const emptyDraft: Draft = { name: '', slug: '', description: '', category: 'General', priceCents: '0', stock: '0', imageUrl: '' };
function fromProduct(product: Product): Draft { return { name: product.name, slug: product.slug, description: product.description, category: product.category, priceCents: String(product.priceCents), stock: String(product.stock), imageUrl: product.imageUrl ?? '' }; }
async function apiFetch(url: string, init?: RequestInit): Promise<unknown> {
  const response = await fetch(url, { ...init, cache: 'no-store' });
  if (!response.ok) {
    let message = `HTTP ${response.status}`;
    try { const body = await response.json() as { message?: string | string[] }; if (body.message) message = Array.isArray(body.message) ? body.message.join(', ') : body.message; } catch { /* sin JSON */ }
    throw Object.assign(new Error(message), { status: response.status });
  }
  return response.json();
}
async function fetchAdminProducts() { return productsSchema.parse(await apiFetch('/api/products?limit=50')); }
export function AdminDashboard() {
  const router = useRouter(); const qc = useQueryClient();
  const { data: products, isPending, error } = useQuery({ queryKey: ['admin-products'], queryFn: fetchAdminProducts });
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false); const [message, setMessage] = useState('');
  useEffect(() => { if (error && 'status' in error && error.status === 401) router.replace('/login'); }, [error, router]);
  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setMessage('');
    const valid = productInputSchema.safeParse(draft);
    if (!valid.success) { setMessage(valid.error.issues.map(i => `${i.path.join('.')}: ${i.message}`).join(' · ')); return; }
    setBusy(true);
    try {
      const payload = { ...valid.data, imageUrl: valid.data.imageUrl || undefined };
      await apiFetch(editingId ? `/api/products/${encodeURIComponent(editingId)}` : '/api/products', { method: editingId ? 'PATCH' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      setMessage(editingId ? 'Producto actualizado.' : 'Producto creado.'); setDraft(emptyDraft); setEditingId(null);
      await qc.invalidateQueries({ queryKey: ['admin-products'] });
    } catch (err) { setMessage(err instanceof Error ? err.message : 'Error al guardar'); }
    finally { setBusy(false); }
  }
  async function remove(product: Product) {
    if (!window.confirm(`¿Eliminar ${product.name}?`)) return;
    setBusy(true); setMessage('');
    try { await apiFetch(`/api/products/${encodeURIComponent(product.id)}`, { method: 'DELETE' }); await qc.invalidateQueries({ queryKey: ['admin-products'] }); setMessage('Producto eliminado.'); }
    catch (err) { setMessage(err instanceof Error ? err.message : 'No se pudo eliminar'); }
    finally { setBusy(false); }
  }
  async function logout() { await fetch('/api/auth/logout', { method: 'POST' }); router.replace('/login'); router.refresh(); }
  return <main className="min-h-screen"><header className="border-b bg-white"><div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5"><div><p className="text-xs font-semibold uppercase tracking-widest text-indigo-600">Plantillas Futuras</p><h1 className="text-xl font-black">Panel administrativo</h1></div><button onClick={() => void logout()} className="rounded-xl border px-4 py-2 text-sm font-semibold hover:bg-slate-50">Cerrar sesión</button></div></header>
    <div className="mx-auto grid max-w-7xl gap-6 px-5 py-10 lg:grid-cols-[1.3fr_1fr]"><section><div className="mb-5"><h2 className="text-2xl font-extrabold">Productos</h2><p className="mt-1 text-sm text-slate-500">CRUD de demostración con persistencia PostgreSQL y autorización en la API.</p></div><Card className="!p-0"><div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500"><tr><th className="p-4">Producto</th><th className="p-4">Precio</th><th className="p-4">Stock</th><th className="p-4">Acciones</th></tr></thead><tbody>{products?.map(product => <tr key={product.id} className="border-t"><td className="p-4"><span className="font-bold">{product.name}</span><span className="mt-1 block text-xs text-slate-500">{product.category}</span></td><td className="p-4">${(product.priceCents / 100).toFixed(2)}</td><td className="p-4">{product.stock}</td><td className="p-4"><div className="flex gap-3"><button disabled={busy} onClick={() => { setEditingId(product.id); setDraft(fromProduct(product)); setMessage(''); }} className="text-indigo-600 underline">Editar</button><button disabled={busy} onClick={() => void remove(product)} className="text-rose-600 underline">Eliminar</button></div></td></tr>)}</tbody></table></div>{isPending && <p className="p-5">Cargando productos...</p>}{error && <p role="alert" className="p-5 text-rose-600">{error.message}</p>}{products?.length === 0 && <p className="p-5">Aún no hay productos.</p>}</Card></section>
      <section><h2 className="mb-5 text-2xl font-extrabold">{editingId ? 'Editar producto' : 'Nuevo producto'}</h2><Card><form className="space-y-4" onSubmit={save}>{([{ key: 'name', label: 'Nombre' }, { key: 'slug', label: 'Slug (minúsculas y guiones)' }, { key: 'category', label: 'Categoría' }, { key: 'priceCents', label: 'Precio en centavos de USD' }, { key: 'stock', label: 'Existencias' }, { key: 'imageUrl', label: 'URL de imagen HTTPS (opcional)' }] as const).map(({ key, label }) => <div key={key}><label htmlFor={key} className="mb-1 block text-xs font-bold text-slate-600">{label}</label><input id={key} type={key === 'priceCents' || key === 'stock' ? 'number' : 'text'} min={key === 'priceCents' || key === 'stock' ? 0 : undefined} className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-indigo-500" value={draft[key]} onChange={event => setDraft(state => ({ ...state, [key]: event.target.value }))}/></div>)}<div><label htmlFor="description" className="mb-1 block text-xs font-bold text-slate-600">Descripción</label><textarea id="description" className="min-h-24 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-indigo-500" value={draft.description} onChange={event => setDraft(state => ({ ...state, description: event.target.value }))}/></div>{message && <p role="status" className="rounded-xl bg-slate-100 p-3 text-sm text-slate-700">{message}</p>}<div className="flex flex-wrap gap-3"><Button type="submit" disabled={busy}>{busy ? 'Guardando...' : editingId ? 'Actualizar' : 'Crear producto'}</Button>{editingId && <button type="button" className="text-sm text-slate-500 underline" onClick={() => { setEditingId(null); setDraft(emptyDraft); setMessage(''); }}>Cancelar edición</button>}</div></form></Card><p className="mt-4 text-xs leading-5 text-slate-500">La validación del cliente complementa, pero no sustituye, la validación DTO y el guard de roles de NestJS.</p></section></div>
  </main>;
}
