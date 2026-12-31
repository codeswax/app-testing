"use client";
import { useQuery } from '@tanstack/react-query';
import { fetchProduct, fetchProducts } from '@/lib/api';
export const useProducts = (q = '') => useQuery({ queryKey: ['products', q], queryFn: () => fetchProducts(q) });
export const useProduct = (slug: string) => useQuery({ queryKey: ['products', slug], queryFn: () => fetchProduct(slug), enabled: !!slug });
