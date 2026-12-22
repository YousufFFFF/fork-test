export const TAX_RATE = 0.12;

// Returns the sum of the prices with tax applied (0 for an empty list).
export function total(prices) {
  const subtotal = prices.reduce((sum, p) => sum + p, 0);
  return subtotal * (1 + TAX_RATE);
}
