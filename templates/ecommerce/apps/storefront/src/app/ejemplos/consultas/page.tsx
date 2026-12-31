"use client";
import { useState } from 'react';
import Link from 'next/link';
import { SectionHeading } from '@starter/ui';
import { useProducts } from '@/features/products/use-products';
export default function QueriesLesson() {
  const [filter, setFilter] = useState('');
  const query = useProducts(filter);
  return <section className="mx-auto max-w-4xl px-5 py-12"><SectionHeading eyebrow="Ejemplo 02 · API y caché" title="Consulta de productos">Este ejemplo usa <code>fetchProducts</code>, <code>useQuery</code> y un contrato Zod. Cambia el filtro y observa el estado de la solicitud.</SectionHeading><label className="block text-sm font-medium" htmlFor="filtro">Buscar por nombre/categoría</label><input id="filtro" className="mt-2 w-full rounded-xl border bg-white p-3 outline-indigo-500" value={filter} onChange={e => setFilter(e.target.value)} placeholder="Ej. hogar" />
    <div className="my-5 flex gap-2 text-sm"><span className="rounded-full bg-slate-200 px-3 py-1">{query.isPending ? 'Cargando' : query.isError ? 'Error' : 'Consulta correcta'}</span><span className="rounded-full bg-indigo-100 px-3 py-1 text-indigo-800">{query.isFetching ? 'Solicitando datos' : 'Sin solicitud activa'}</span></div>
    {query.isError ? <p role="alert" className="rounded-xl bg-rose-50 p-4 text-rose-700">{query.error.message}</p> : query.isPending ? <p role="status">Cargando datos...</p> : <div className="space-y-2">{query.data.map(p => <div key={p.id} className="flex justify-between rounded-xl border bg-white p-4"><span>{p.name}</span><span className="text-slate-500">{p.category}</span></div>)}{query.data.length === 0 && <p>No hay coincidencias.</p>}</div>}
    <pre className="mt-7 overflow-x-auto rounded-xl bg-slate-900 p-5 text-sm text-indigo-100"><code>{`useQuery({\n  queryKey: ['products', filter],\n  queryFn: () => fetchProducts(filter)\n});`}</code></pre><Link href="/bienvenida" className="mt-6 inline-block text-sm text-indigo-600">← Volver a la guía</Link>
  </section>;
}
