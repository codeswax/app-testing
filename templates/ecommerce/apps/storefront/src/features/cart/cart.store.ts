"use client";
import { create } from 'zustand';
import type { Product } from '@starter/contracts';
import { addToLines, decrementLine, type CartLine } from './cart.logic';
type CartState = { lines: CartLine[]; add: (product: Product) => void; decrement: (id: string) => void; remove: (id: string) => void; clear: () => void };
export const useCartStore = create<CartState>(set => ({
  lines: [], add: product => set(state => ({ lines: addToLines(state.lines, product) })),
  decrement: id => set(state => ({ lines: decrementLine(state.lines, id) })),
  remove: id => set(state => ({ lines: state.lines.filter(line => line.product.id !== id) })),
  clear: () => set({ lines: [] }),
}));
