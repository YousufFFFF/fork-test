export const TAX_RATE = 0.12;

export function total(prices) {
  if (prices.some((p) => p < 0)) {
    throw new RangeError("Prices must not be below zero");
  }
  const subtotal = prices.reduce((sum, p) => sum + p, 0);
  return subtotal * (1 + TAX_RATE);
}
