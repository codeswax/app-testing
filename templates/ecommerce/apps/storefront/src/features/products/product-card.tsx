"use client";
import Link from 'next/link';
import type { Product } from '@starter/contracts';
import { Button, Card } from '@starter/ui';
import { useCartStore } from '@/features/cart/cart.store';
import { money } from '@/lib/money';
export function ProductCard({ product }: { product: Product }) {
  const add = useCartStore(state => state.add);
  return <Card className="group flex h-full flex-col overflow-hidden !p-0"><Link href={`/productos/${product.slug}`} className="relative grid h-48 place-items-center bg-gradient-to-br from-indigo-100 via-slate-100 to-violet-200 text-6xl font-black text-indigo-400"><span aria-hidden="true">{product.name.charAt(0)}</span><span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-600">{product.category}</span></Link><div className="flex flex-1 flex-col p-5"><h2 className="text-lg font-bold text-slate-900"><Link href={`/productos/${product.slug}`} className="hover:text-indigo-600">{product.name}</Link></h2><p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-500">{product.description}</p><div className="mt-auto flex items-center justify-between gap-2 pt-5"><div><p className="text-xl font-extrabold text-slate-950">{money(product.priceCents)}</p><p className="text-xs text-slate-500">{product.stock > 0 ? `${product.stock} disponibles` : 'Agotado'}</p></div><Button disabled={!product.stock} onClick={() => add(product)}>Añadir</Button></div></div></Card>;
}
