import assert from "node:assert/strict";
import { test } from "node:test";
import { invoice } from "../src/invoice.js";

test("shows the total in dollars", () => {
  const items = [{ name: "Mug", price: 1250, quantity: 2 }];
  assert.match(invoice("Ada", items), /Total: \$25\.00$/);
});
