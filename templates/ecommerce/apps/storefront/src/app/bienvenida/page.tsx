import Link from 'next/link';
import { Card, SectionHeading } from '@starter/ui';
const lessons = [
  { number: '01', title: 'Rutas y navegación', href: '/ejemplos/rutas', desc: 'Rutas estáticas, dinámicas y Link sin recargar toda la aplicación.', files: 'app/ejemplos/rutas/*' },
  { number: '02', title: 'Consultas de datos', href: '/ejemplos/consultas', desc: 'Lectura de API con TanStack Query, validación Zod y estados de error.', files: 'features/products/use-products.ts' },
  { number: '03', title: 'Estado global', href: '/ejemplos/estado', desc: 'Zustand para estado compartido, sin duplicar información remota.', files: 'features/cart/cart.store.ts' },
  { number: '04', title: 'Formularios', href: '/ejemplos/formularios', desc: 'React Hook Form + Zod, validación y errores visibles.', files: 'app/ejemplos/formularios/*' },
  { number: '05', title: 'Autenticación', href: '/ejemplos/auth', desc: 'Cookie HttpOnly en BFF, guard ADMIN y permisos del backend.', files: 'apps/admin/src/app/api/auth/*' },
];
export default function WelcomePage() {
  return <div className="mx-auto max-w-6xl px-5 py-12"><SectionHeading eyebrow="Centro de aprendizaje" title="Bienvenido al Starter Kit">Cada tarjeta contiene un ejemplo ejecutable y referencias a los archivos que puedes abrir en tu editor. Empieza por las rutas y después avanza por datos, estado y formularios.</SectionHeading>
    <div className="mb-8 rounded-2xl border border-indigo-200 bg-indigo-50 p-6"><p className="font-semibold text-indigo-950">Verificación rápida</p><p className="mt-2 text-sm leading-6 text-indigo-900">Inicia <code className="rounded bg-white px-1">pnpm dev</code>. Abre el catálogo y verifica que se muestran productos. Si la API todavía no responde, ejecuta <code className="rounded bg-white px-1">pnpm db:up</code>, <code className="rounded bg-white px-1">pnpm db:push</code> y <code className="rounded bg-white px-1">pnpm db:seed</code>.</p></div>
    <div className="grid gap-4 md:grid-cols-2">{lessons.map(lesson => <Card key={lesson.number}><div className="mb-3 flex items-center justify-between"><span className="text-xs font-bold tracking-widest text-indigo-600">MÓDULO {lesson.number}</span><span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">Ejemplo</span></div><h2 className="text-xl font-bold">{lesson.title}</h2><p className="mt-2 text-sm leading-6 text-slate-600">{lesson.desc}</p><p className="mt-4 break-words rounded-lg bg-slate-50 px-3 py-2 font-mono text-xs text-slate-500">{lesson.files}</p><Link href={lesson.href} className="mt-5 inline-block text-sm font-bold text-indigo-600 hover:underline">Abrir ejemplo →</Link></Card>)}</div>
    <div className="mt-8 rounded-2xl bg-slate-900 p-6 text-white"><h2 className="text-lg font-bold">Regla central</h2><p className="mt-2 text-sm leading-6 text-slate-300">Servidor = fuentes de verdad, autorizaciones y validación. TanStack Query = consultas y caché remoto. Zustand = estado compartido local. React Hook Form = entrada de formularios. Zod = contratos del frontend.</p></div>
  </div>;
}
