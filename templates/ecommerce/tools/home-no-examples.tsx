import Link from 'next/link';
export default function HomePage() {
  return <main className="mx-auto flex min-h-[75vh] max-w-6xl flex-col justify-center px-5 py-20"><p className="text-xs font-bold uppercase tracking-widest text-indigo-600">Starter de comercio electrónico</p><h1 className="mt-5 max-w-3xl text-5xl font-black tracking-tight">Una tienda lista para adaptarse a tu marca.</h1><p className="mt-5 max-w-2xl text-lg text-slate-600">Explora el catálogo de demostración, revisa el carrito y personaliza los módulos desde tu editor.</p><div className="mt-7"><Link href="/productos" className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white">Ver productos</Link></div></main>;
}
