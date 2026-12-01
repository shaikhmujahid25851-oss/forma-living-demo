/** Indian digit grouping without relying on runtime ICU (avoids hydration mismatch). */
export function formatNumberIN(n: number): string {
  const s = Math.round(n).toString();
  if (s.length <= 3) return s;
  const last3 = s.slice(-3);
  const rest = s.slice(0, -3);
  return rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + "," + last3;
}

export function formatINR(n: number): string {
  return `₹${formatNumberIN(n)}`;
}

export function discountPercent(price: number, original?: number): number {
  if (!original || original <= price) return 0;
  return Math.round(((original - price) / original) * 100);
}

export const img = (id: number | string) => `/images/${id}.jpg`;
