import { z } from 'zod';

export const productSchema = z.object({
  id: z.string(), slug: z.string(), name: z.string(),
  description: z.string(), category: z.string(),
  priceCents: z.number().int().nonnegative(),
  stock: z.number().int().nonnegative(),
  imageUrl: z.string().nullable(),
  createdAt: z.string(), updatedAt: z.string(),
});
export const productsSchema = z.array(productSchema);
export type Product = z.infer<typeof productSchema>;

export const productInputSchema = z.object({
  name: z.string().trim().min(3, 'El nombre debe tener al menos 3 caracteres').max(120),
  slug: z.string().trim().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Usa un slug con minúsculas y guiones'),
  description: z.string().trim().min(10).max(2000),
  category: z.string().trim().min(2).max(60),
  priceCents: z.coerce.number().int().min(0),
  stock: z.coerce.number().int().min(0),
  imageUrl: z.union([z.url().refine(url => url.startsWith('https://'), 'La imagen debe usar HTTPS'), z.literal('')]).optional(),
});
export type ProductInput = z.infer<typeof productInputSchema>;
