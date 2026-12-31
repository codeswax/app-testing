"use client";
import Link from 'next/link';
import { useCartStore } from '@/features/cart/cart.store';
export function SiteHeader() {
  const count = useCartStore(state => state.lines.reduce((sum, item) => sum + item.quantity, 0));
  return <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/95 backdrop-blur">
    <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-4">
      <Link href="/" className="flex items-center gap-2 text-lg font-black tracking-tight"><span className="grid h-9 w-9 place-items-center rounded-xl bg-indigo-600 text-white">PF</span> Plantillas <span className="text-indigo-600">Futuras</span></Link>
      <nav className="flex items-center gap-4 text-sm font-medium text-slate-600" aria-label="Navegación principal">
        <Link href="/productos" className="hover:text-indigo-600">Catálogo</Link>
        <Link href="/carrito" className="rounded-lg border border-slate-200 px-3 py-2 hover:border-indigo-400 hover:text-indigo-600">Carrito · {count}</Link>
      </nav>
    </div>
  </header>;
}
