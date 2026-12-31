"use client";
import { useState } from 'react';
import { SectionHeading } from '@starter/ui';
import { ProductCard } from './product-card';
import { useProducts } from './use-products';
export function ProductGrid() {
  const [query, setQuery] = useState('');
  const { data, isPending, error, refetch, isFetching } = useProducts(query);
  return <section className="mx-auto max-w-6xl px-5 py-12"><SectionHeading eyebrow="Catálogo" title="Productos de demostración">Datos reales de PostgreSQL obtenidos mediante NestJS; el catálogo usa TanStack Query y valida la respuesta con Zod.</SectionHeading>
    <div className="mb-6 flex flex-wrap items-center gap-3"><label htmlFor="buscar" className="sr-only">Buscar productos</label><input id="buscar" className="w-full max-w-sm rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-indigo-600" placeholder="Buscar por nombre o categoría..." value={query} onChange={e => setQuery(e.target.value)} /><span className="text-xs text-slate-500" aria-live="polite">{isFetching ? 'Consultando...' : `${data?.length ?? 0} resultados`}</span></div>
    {isPending ? <p role="status" className="rounded-xl bg-white p-6">Cargando productos...</p> : error ? <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-6 text-rose-800"><p>{error.message}</p><button onClick={() => void refetch()} className="mt-2 underline">Reintentar</button></div> : !data?.length ? <p className="rounded-xl bg-white p-6">No se encontraron productos.</p> : <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{data.map(product => <ProductCard key={product.id} product={product}/>)}</div>}
  </section>;
}
