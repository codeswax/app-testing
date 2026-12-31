import Link from 'next/link';
export default async function DynamicRoutingLesson({ params }: { params: Promise<{ codigo: string }> }) {
  const { codigo } = await params;
  return <section className="mx-auto max-w-3xl px-5 py-16"><p className="text-xs font-bold uppercase tracking-wider text-indigo-600">Ejemplo 01 · Ruta dinámica</p><h1 className="mt-3 text-3xl font-black">Has abierto una ruta dinámica</h1><p className="mt-5 text-slate-600">El segmento recibido en <code>params</code> es:</p><p className="mt-4 break-all rounded-xl bg-white p-5 font-mono text-xl font-bold">{codigo}</p><p className="mt-4 text-sm text-slate-500">En Next.js 16, los parámetros dinámicos se reciben como una promesa en el Server Component y se consultan mediante <code>await params</code>.</p><Link className="mt-7 inline-block text-indigo-600 underline" href="/ejemplos/rutas">← Volver al ejemplo</Link></section>;
}
