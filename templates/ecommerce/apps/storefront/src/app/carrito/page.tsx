"use client";
import Link from 'next/link';
import { useCartStore } from '@/features/cart/cart.store';
import { cartTotal } from '@/features/cart/cart.logic';
import { money } from '@/lib/money';
import { Button, SectionHeading } from '@starter/ui';
export default function CartPage() {
  const { lines, add, decrement, remove, clear } = useCartStore();
  return <div className="mx-auto max-w-4xl px-5 py-12"><SectionHeading eyebrow="Estado local" title="Tu carrito">Ejemplo de Zustand: los cambios son locales y no constituyen pedidos confirmados.</SectionHeading>
    {!lines.length ? <div className="rounded-2xl border bg-white p-10 text-center"><p className="text-slate-600">Tu carrito está vacío.</p><Link className="mt-4 inline-block text-indigo-600 underline" href="/productos">Explorar productos</Link></div> : <><div className="space-y-3">{lines.map(line => <div key={line.product.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-white p-5"><div><h2 className="font-semibold">{line.product.name}</h2><p className="text-sm text-slate-500">{money(line.product.priceCents)} por unidad</p></div><div className="flex items-center gap-3"><button aria-label={`Reducir ${line.product.name}`} className="rounded-lg border px-3 py-1" onClick={() => decrement(line.product.id)}>−</button><span aria-live="polite">{line.quantity}</span><button aria-label={`Aumentar ${line.product.name}`} className="rounded-lg border px-3 py-1" onClick={() => add(line.product)}>+</button><button className="text-sm text-rose-600 underline" onClick={() => remove(line.product.id)}>Quitar</button></div></div>)}</div><div className="mt-6 rounded-2xl bg-slate-900 p-6 text-white"><p className="text-sm text-slate-300">Total ilustrativo, sin cobro</p><p className="mt-2 text-3xl font-black">{money(cartTotal(lines))}</p><p className="mt-3 text-sm text-slate-300">Para cobrar se requiere un checkout en servidor, validación de precios y pasarela certificada. Este starter no crea pedidos ni recibe pagos.</p><Button className="mt-5 !bg-white !text-slate-900" onClick={clear}>Vaciar carrito</Button></div></>}
  </div>;
}
