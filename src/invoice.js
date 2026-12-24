import { cartTotal } from "./cart.js";

/** The invoice a customer gets by email. */
export function invoice(customer, items) {
  const lines = items.map(
    (item) => `${item.quantity} x ${item.name}: $${(item.price * item.quantity).toFixed(2)}`,
  );
  return [`Invoice for ${customer}`, ...lines, `Total: $${cartTotal(items).toFixed(2)}`].join("\n");
}
