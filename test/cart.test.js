import assert from "node:assert/strict";
import { test } from "node:test";
import { cartTotal } from "../src/cart.js";

test("adds up a cart in cents", () => {
  assert.equal(cartTotal([{ price: 400, quantity: 2 }, { price: 150, quantity: 1 }]), 950);
});

test("sums that dollars got wrong are exact", () => {
  assert.equal(cartTotal([{ price: 10, quantity: 1 }, { price: 20, quantity: 1 }]), 30);
});
