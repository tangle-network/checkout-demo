import { cartTotal } from "./cart.js";

const FREE_SHIPPING_FROM = 50;

/** Orders of $50 or more ship free. */
export function shipsFree(items) {
  return cartTotal(items) >= FREE_SHIPPING_FROM;
}
