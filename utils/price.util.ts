export function parsePrice(priceText: string): number {
  const cleaned = priceText.replace(/[^0-9.]/g, '');
  const value = parseFloat(cleaned);
  if (isNaN(value)) {
    throw new Error(`Unable to parse price from: ${priceText}`);
  }
  return value;
}

export function sumPrices(prices: number[]): number {
  return prices.reduce((total, price) => total + price, 0);
}
