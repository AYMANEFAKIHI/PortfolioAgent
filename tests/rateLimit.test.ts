import { test } from "node:test";
import assert from "node:assert/strict";
import { allow } from "../lib/rateLimit";

test("contact form allows 3 messages per 10 minutes and per visitor", () => {
  assert.deepEqual([0, 1, 2, 3].map((t) => allow("a", t)), [true, true, true, false]);
  assert.equal(allow("b", 3), true);
  assert.equal(allow("a", 10 * 60_000 + 1), true);
});
