import type { Metadata } from 'next';
import { ProductGrid } from '@/features/products/product-grid';
export const metadata: Metadata = { title: 'Catálogo de productos' };
export default function ProductsPage() { return <ProductGrid/>; }
