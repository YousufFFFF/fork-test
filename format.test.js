import { test } from "node:test";
import assert from "node:assert/strict";
import { formatPrice } from "./format.js";

test("formatPrice shows dollars by default", () => {
  assert.equal(formatPrice(1234.5), "$1,234.50");
});
