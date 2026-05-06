import test from "node:test";
import assert from "node:assert/strict";
import { buildOrderSummary } from "../src/orderSummary.js";

test("builds a sorted order summary", () => {
  const summary = buildOrderSummary([
    { name: "Coffee", price: 4, quantity: 2 },
    { name: "Bagel", price: 3, quantity: 1 }
  ]);

  assert.equal(summary.itemCount, 3);
  assert.equal(summary.subtotal, 11);
  assert.deepEqual(
    summary.items.map((item) => item.name),
    ["Bagel", "Coffee"]
  );
});
