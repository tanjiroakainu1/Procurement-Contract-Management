export const DEFAULT_CURRENCY = 'PHP';
export const CURRENCY_SYMBOL = '₱';
export const CURRENCY_NAME = 'Philippine Peso';

const currencyFormatter = new Intl.NumberFormat('en-PH', {
  style: 'currency',
  currency: DEFAULT_CURRENCY,
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

const compactFormatter = new Intl.NumberFormat('en-PH', {
  style: 'currency',
  currency: DEFAULT_CURRENCY,
  notation: 'compact',
  maximumFractionDigits: 1,
});

export function formatCurrency(amount: number): string {
  return currencyFormatter.format(amount);
}

export function formatCurrencyCompact(amount: number): string {
  if (Math.abs(amount) < 1000) return formatCurrency(amount);
  return compactFormatter.format(amount);
}

export const AMOUNT_LABEL = 'Amount (₱)';
export const VALUE_LABEL = 'Value (₱)';
export const THRESHOLD_LABEL = 'Approval Threshold (₱)';
