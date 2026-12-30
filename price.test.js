import { test } from "node:test";
import assert from "node:assert/strict";
import { total } from "./price.js";

test("total adds tax", () => {
  assert.equal(Math.round(total([100, 100])), 224);
});

test("total of nothing is zero", () => {
  assert.equal(total([]), 0);
});

test("total is rounded to two decimals", () => {
  assert.equal(total([0.99]), 1.11);
});
