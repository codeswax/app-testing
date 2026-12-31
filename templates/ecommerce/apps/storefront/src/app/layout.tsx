import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { QueryProvider } from '@/components/query-provider';
import { SiteHeader } from '@/components/site-header';
import './globals.css';
export const metadata: Metadata = { title: { default: 'Plantillas Futuras | Starter', template: '%s | Plantillas Futuras' }, description: 'Starter original de comercio electrónico para aprender y reutilizar.' };
export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="es"><body><QueryProvider><SiteHeader/><main className="min-h-[75vh]">{children}</main><footer className="mt-16 border-t border-slate-200 bg-white py-8 text-center text-xs text-slate-500">Starter para desarrollo · Sin pagos reales · © Plantillas Futuras</footer></QueryProvider></body></html>;
}
