export function money(cents: number) { return new Intl.NumberFormat('es-EC', { style: 'currency', currency: 'USD' }).format(cents / 100); }
