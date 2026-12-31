"use client";
import Link from 'next/link';
import { Button } from '@starter/ui';
import { useProduct } from './use-products';
import { useCartStore } from '@/features/cart/cart.store';
import { money } from '@/lib/money';
export function ProductDetail({ slug }: { slug: string }) {
  const { data, error, isPending } = useProduct(slug);
  const add = useCartStore(state => state.add);
  if (isPending) return <p role="status">Cargando detalle...</p>;
  if (error || !data) return <p role="alert" className="text-rose-700">{error?.message ?? 'Producto no encontrado'}</p>;
  return <div className="grid gap-8 md:grid-cols-2"><div className="grid min-h-80 place-items-center rounded-3xl bg-gradient-to-br from-indigo-100 to-violet-200 text-8xl font-black text-indigo-500" aria-label={`Imagen de demostración de ${data.name}`}>{data.name[0]}</div><div><p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">{data.category}</p><h1 className="mt-3 text-4xl font-black">{data.name}</h1><p className="mt-5 leading-7 text-slate-600">{data.description}</p><p className="mt-6 text-3xl font-bold">{money(data.priceCents)}</p><p className="mt-2 text-sm text-slate-500">{data.stock} unidades disponibles</p><div className="mt-6 flex gap-3"><Button onClick={() => add(data)} disabled={!data.stock}>Añadir al carrito</Button><Link href="/carrito" className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold">Ir al carrito</Link></div></div></div>;
}
