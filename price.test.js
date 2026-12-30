import { test } from "node:test";
import assert from "node:assert/strict";
import { discount, total } from "./price.js";

test("total adds tax", () => {
  assert.equal(Math.round(total([100, 100])), 224);
});

test("total of nothing is zero", () => {
  assert.equal(total([]), 0);
});

test("discount takes a percentage off", () => {
  assert.equal(discount(200, 25), 150);
});
