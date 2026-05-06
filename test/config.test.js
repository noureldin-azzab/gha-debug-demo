import test from "node:test";
import assert from "node:assert/strict";
import { getRequiredConfig } from "../src/config.js";

test("loads required application configuration", () => {
  const config = getRequiredConfig();

  assert.equal(config.nodeEnv, "test");
  assert.equal(config.appRegion, "us-east-1");
  assert.match(config.paymentApiKey, /^sk_test_/);
  assert.match(config.databaseUrl, /^postgres:\/\//);
});
