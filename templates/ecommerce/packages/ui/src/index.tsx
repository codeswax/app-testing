import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react';

export function Button({ className = '', ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button {...props} className={`inline-flex cursor-pointer items-center justify-center rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50 ${className}`} />;
}
export function Card({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div {...props} className={`rounded-2xl border border-slate-200 bg-white p-5 shadow-sm ${className}`} />;
}
export function SectionHeading({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return <div className="mb-6"><p className="mb-2 text-xs font-bold uppercase tracking-widest text-indigo-600">{eyebrow}</p><h1 className="text-3xl font-extrabold tracking-tight text-slate-950">{title}</h1>{children && <p className="mt-2 max-w-2xl text-slate-600">{children}</p>}</div>;
}
