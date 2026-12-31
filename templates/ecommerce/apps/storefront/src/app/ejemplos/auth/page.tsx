import Link from 'next/link';
import { Card, SectionHeading } from '@starter/ui';
export default function AuthenticationLesson() {
  return <section className="mx-auto max-w-4xl px-5 py-12"><SectionHeading eyebrow="Ejemplo 05 · Seguridad" title="¿Cómo se protege el administrador?">El frontend nunca debe ser la única barrera de seguridad. Esta plantilla incorpora un BFF para la sesión y un guard de ADMIN en NestJS.</SectionHeading><div className="grid gap-4 md:grid-cols-3">{[
    { t: '1. Inicio de sesión', d: 'Next.js envía credenciales al backend; NestJS verifica el hash del usuario.' },
    { t: '2. Cookie HttpOnly', d: 'Next.js almacena el JWT en una cookie que no se expone a JavaScript.' },
    { t: '3. Autorización en API', d: 'NestJS verifica firma, vigencia, audiencia, emisor y rol ADMIN al modificar productos.' },
  ].map(step => <Card key={step.t}><h2 className="font-bold">{step.t}</h2><p className="mt-2 text-sm leading-6 text-slate-600">{step.d}</p></Card>)}</div><pre className="mt-7 overflow-auto rounded-xl bg-slate-900 p-5 text-xs leading-6 text-indigo-100"><code>{`admin /api/auth/login → NestJS /api/auth/login\n  ↓                                  ↓\ncookie HttpOnly                  JWT firmado\n  ↓                                  ↓\nadmin /api/products  →  NestJS /api/products\n                       AdminGuard (solo ADMIN)`}</code></pre><p className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">Antes de poner el sistema en producción hay que añadir control de intentos de login, recuperación de cuentas, auditoría y endurecimiento del despliegue. Revisa docs/SECURITY.md.</p><Link href="/bienvenida" className="mt-6 inline-block text-sm text-indigo-600">← Volver a la guía</Link></section>;
}
