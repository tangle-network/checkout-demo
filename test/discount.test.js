import assert from "node:assert/strict";
import { test } from "node:test";
import { applyDiscount } from "../src/discount.js";

test("takes a percentage off", () => {
  assert.equal(applyDiscount(80, 25), 60);
  assert.equal(applyDiscount(9.99, 0), 9.99);
  assert.equal(applyDiscount(10, 100), 0);
});

test("refuses a percentage outside 0 to 100", () => {
  assert.throws(() => applyDiscount(10, 101), RangeError);
  assert.throws(() => applyDiscount(10, Number.NaN), RangeError);
});
