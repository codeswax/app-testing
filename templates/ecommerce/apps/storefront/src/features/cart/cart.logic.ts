import type { Product } from '@starter/contracts';
export type CartLine = { product: Product; quantity: number };
export function addToLines(lines: CartLine[], product: Product): CartLine[] {
  if (product.stock <= 0) return lines;
  const line = lines.find(x => x.product.id === product.id);
  if (!line) return [...lines, { product, quantity: 1 }];
  return lines.map(x => x.product.id === product.id ? { ...x, quantity: Math.min(x.quantity + 1, x.product.stock) } : x);
}
export function decrementLine(lines: CartLine[], id: string): CartLine[] {
  return lines.flatMap(x => x.product.id !== id ? [x] : x.quantity <= 1 ? [] : [{ ...x, quantity: x.quantity - 1 }]);
}
export const cartTotal = (lines: CartLine[]) => lines.reduce((total, line) => total + line.product.priceCents * line.quantity, 0);
