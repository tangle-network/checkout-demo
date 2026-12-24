import assert from "node:assert/strict";
import { test } from "node:test";
import { cartTotal } from "../src/cart.js";

test("adds up a cart", () => {
  assert.equal(cartTotal([{ price: 4, quantity: 2 }, { price: 1.5, quantity: 1 }]), 9.5);
});
