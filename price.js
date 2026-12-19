export const TAX_RATE = 0.18;

export function total(prices) {
  const subtotal = prices.reduce((sum, p) => sum + p, 0);
  return subtotal * (1 + TAX_RATE);
}
