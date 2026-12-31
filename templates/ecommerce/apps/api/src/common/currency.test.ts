import { describe, expect, it } from 'vitest';
import { centsToPrice } from './currency';
describe('importes', () => {
  it('convierte centavos', () => expect(centsToPrice(1234)).toBe(12.34));
  it('rechaza decimales y valores negativos', () => {
    expect(() => centsToPrice(1.5)).toThrow();
    expect(() => centsToPrice(-2)).toThrow();
  });
});
