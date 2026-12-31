import { adminProxy } from '@/lib/proxy';
export async function GET(request: Request) { return adminProxy(request, 'products'); }
export async function POST(request: Request) { return adminProxy(request, 'products'); }
