/** Average weeks per month (52 / 12). */
export const WEEKS_PER_MONTH = 4.33;
export const DEFAULT_SAVE_PERCENT = 30;

/** Monthly savings potential: hours/week × rate × weeks/month × share saved. */
export function monthlySavings(hoursPerWeek: number, rate: number, savePercent: number): number {
  return Math.round(hoursPerWeek * rate * WEEKS_PER_MONTH * (savePercent / 100));
}

export const formatEuro = (v: number) =>
  new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(v);
