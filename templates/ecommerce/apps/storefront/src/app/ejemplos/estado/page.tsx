"use client";
import Link from 'next/link';
import { Button, SectionHeading } from '@starter/ui';
import { useCartStore } from '@/features/cart/cart.store';
import type { Product } from '@starter/contracts';
const demo: Product = { id: 'lesson', slug: 'producto-practica', name: 'Producto de práctica', description: 'Producto temporal sin acceso a la base de datos', category: 'Ejemplos', priceCents: 1200, stock: 5, imageUrl: null, createdAt: '', updatedAt: '' };
export default function StateLesson() {
  const lines = useCartStore(state => state.lines);
  const add = useCartStore(state => state.add);
  const remove = useCartStore(state => state.remove);
  const current = lines.find(line => line.product.id === demo.id);
  return <section className="mx-auto max-w-4xl px-5 py-12"><SectionHeading eyebrow="Ejemplo 03 · Zustand" title="Estado compartido">Agrega elementos al carrito desde aquí y comprueba cómo cambia también el contador de la cabecera. No hay solicitudes HTTP en este ejemplo.</SectionHeading><div className="rounded-2xl border bg-white p-6"><h2 className="text-lg font-bold">Producto de práctica</h2><p className="mt-2 text-slate-600">Unidades en el store: <strong aria-live="polite">{current?.quantity ?? 0}</strong></p><div className="mt-4 flex gap-3"><Button onClick={() => add(demo)} disabled={(current?.quantity ?? 0) >= demo.stock}>Añadir una unidad</Button><Button className="!bg-slate-700" onClick={() => remove(demo.id)}>Restablecer ejemplo</Button></div></div><pre className="mt-6 overflow-auto rounded-xl bg-slate-900 p-5 text-sm text-indigo-100"><code>{`const quantity = useCartStore(s => s.lines.length);\nconst add = useCartStore(s => s.add);\nadd(product);`}</code></pre><p className="mt-5 text-sm text-slate-500">En una aplicación real las cantidades finales se validan otra vez en el backend al crear un pedido.</p><Link href="/bienvenida" className="mt-6 inline-block text-sm text-indigo-600">← Volver a la guía</Link></section>;
}
