import { describe, expect, it } from 'vitest';
import type { Product } from '@starter/contracts';
import { addToLines, cartTotal, decrementLine } from './cart.logic';
const p: Product = { id: 'p', slug: 'demo', name: 'Producto', description: 'Demo de producto', category: 'Demo', priceCents: 2500, stock: 2, imageUrl: null, createdAt: '', updatedAt: '' };
describe('carrito', () => {
  it('agrega y limita unidades según inventario', () => {
    let lines = addToLines([], p);
    lines = addToLines(lines, p);
    lines = addToLines(lines, p);
    expect(lines).toHaveLength(1);
    expect(lines[0].quantity).toBe(2);
    expect(cartTotal(lines)).toBe(5000);
  });
  it('elimina un producto cuando la cantidad llega a cero', () => expect(decrementLine(addToLines([], p), p.id)).toEqual([]));
});
