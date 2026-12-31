import Link from 'next/link';
import { ProductDetail } from '@/features/products/product-detail';
export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <div className="mx-auto max-w-6xl px-5 py-12"><Link className="mb-8 inline-block text-sm text-indigo-600" href="/productos">← Volver al catálogo</Link><ProductDetail slug={slug}/></div>;
}
