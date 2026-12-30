/** Shows a price with its currency, such as "$1,234.50". */
export function formatPrice(amount, currency = "USD") {
  return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(amount);
}
