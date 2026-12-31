import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { QueryProvider } from '@/components/query-provider';
import './globals.css';
export const metadata: Metadata = { title: 'Administración | Starter', robots: { index: false, follow: false } };
export default function Layout({ children }: { children: ReactNode }) { return <html lang="es"><body><QueryProvider>{children}</QueryProvider></body></html>; }
