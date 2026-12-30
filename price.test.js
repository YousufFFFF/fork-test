import { test } from "node:test";
import assert from "node:assert/strict";
import { average, total } from "./price.js";

test("total adds tax", () => {
  assert.equal(Math.round(total([100, 100])), 224);
});

test("total of nothing is zero", () => {
  assert.equal(total([]), 0);
});

test("average of two prices", () => {
  assert.equal(average([100, 200]), 150);
});
