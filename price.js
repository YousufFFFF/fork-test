export const TAX_RATE = 0.12;

export function total(prices) {
  const subtotal = prices.reduce((sum, p) => sum + p, 0);
  return subtotal * (1 + TAX_RATE);
}

/** The average of the prices, without tax. */
export function average(prices) {
  return prices.reduce((sum, p) => sum + p, 0) / prices.length;
}
