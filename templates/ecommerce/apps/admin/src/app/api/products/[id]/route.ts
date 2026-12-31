import { adminProxy } from '@/lib/proxy';
export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return adminProxy(request, `products/${encodeURIComponent(id)}`);
}
export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return adminProxy(request, `products/${encodeURIComponent(id)}`);
}
