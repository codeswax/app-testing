"use client";
import { useState } from 'react';
import Link from 'next/link';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button, SectionHeading } from '@starter/ui';
const schema = z.object({ name: z.string().trim().min(3, 'Escribe al menos 3 caracteres'), email: z.email('Introduce un correo válido'), message: z.string().trim().min(10, 'Escribe al menos 10 caracteres') });
type ContactForm = z.infer<typeof schema>;
export default function FormsLesson() {
  const [submitted, setSubmitted] = useState<ContactForm | null>(null);
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<ContactForm>({ resolver: zodResolver(schema), defaultValues: { name: '', email: '', message: '' } });
  const onSubmit = (data: ContactForm) => { setSubmitted(data); reset(); };
  return <section className="mx-auto max-w-3xl px-5 py-12"><SectionHeading eyebrow="Ejemplo 04 · Validación" title="Formulario de contacto">Prueba un envío con datos incorrectos. React Hook Form muestra los errores definidos en Zod. Los datos no se envían a ningún servidor.</SectionHeading><form className="space-y-5 rounded-2xl border bg-white p-6" onSubmit={handleSubmit(onSubmit)} noValidate>
    <div><label htmlFor="name" className="mb-2 block text-sm font-semibold">Nombre</label><input id="name" {...register('name')} aria-invalid={!!errors.name} className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-indigo-600" placeholder="Tu nombre"/>{errors.name && <p role="alert" className="mt-1 text-sm text-rose-600">{errors.name.message}</p>}</div>
    <div><label htmlFor="email" className="mb-2 block text-sm font-semibold">Correo electrónico</label><input id="email" type="email" {...register('email')} aria-invalid={!!errors.email} className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-indigo-600" placeholder="correo@ejemplo.com"/>{errors.email && <p role="alert" className="mt-1 text-sm text-rose-600">{errors.email.message}</p>}</div>
    <div><label htmlFor="message" className="mb-2 block text-sm font-semibold">Mensaje</label><textarea id="message" {...register('message')} aria-invalid={!!errors.message} className="min-h-32 w-full rounded-xl border border-slate-300 px-4 py-3 outline-indigo-600" placeholder="Escribe un mensaje..."/>{errors.message && <p role="alert" className="mt-1 text-sm text-rose-600">{errors.message.message}</p>}</div>
    <Button type="submit" disabled={isSubmitting}>Validar formulario</Button></form>{submitted && <p role="status" className="mt-5 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800">Validación correcta para {submitted.name}. No se guardó ni envió información.</p>}<Link href="/bienvenida" className="mt-6 inline-block text-sm text-indigo-600">← Volver a la guía</Link></section>;
}
