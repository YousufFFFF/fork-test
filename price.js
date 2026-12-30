export const TAX_RATE = 0.12;

export function total(prices) {
  const subtotal = prices.reduce((sum, p) => sum + p, 0);
  return subtotal * (1 + TAX_RATE);
}

/** Takes a percentage off a price. */
export function discount(price, percent) {
  return price - (price * percent) / 100;
}
