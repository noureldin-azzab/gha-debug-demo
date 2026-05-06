import test from "node:test";
import assert from "node:assert/strict";
import { getDatabaseTime } from "../src/db.js";

test("reads from the checkout database", async () => {
  const now = await getDatabaseTime();

  assert.ok(now instanceof Date);
});
