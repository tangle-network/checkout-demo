/** Add up a cart. Prices and the total are in cents, so sums are exact. */
export function cartTotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}
