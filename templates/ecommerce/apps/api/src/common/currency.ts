export function centsToPrice(cents: number): number {
  if (!Number.isInteger(cents) || cents < 0) throw new Error('Importe inválido');
  return cents / 100;
}
