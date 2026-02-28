const CURRENCY_SYMBOLS: Record<string, string> = {
    USD: '$',
    EUR: '€',
    GBP: '£',
};
  
export function formatPrice(price: string | number | undefined | null, currencyCode = ''): string {
    if (price == null) return currencyCode ? `${currencyCode} 0.00` : '0.00';
    const num = typeof price === 'string' ? parseFloat(price) : price;
    if (Number.isNaN(num)) return currencyCode ? `${currencyCode} 0.00` : '0.00';
    const formatted = num.toFixed(2);

    const symbol = CURRENCY_SYMBOLS[currencyCode];
    if (symbol) {
    return `${symbol}${formatted}`;
    }
    return currencyCode ? `${currencyCode} ${formatted}` : formatted;
}