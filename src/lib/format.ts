export function formatKr(value: number): string {
  const rounded = Math.round(value);
  const formatted = rounded
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0");
  return `${formatted} kr`;
}

export function formatPercent(value: number): string {
  return `${value.toFixed(2)}%`;
}

export function parseNumber(value: string): number {
  const cleaned = value.replace(/[\s\u00A0]/g, "").replace(",", ".");
  const num = parseFloat(cleaned);
  return isNaN(num) ? 0 : num;
}
