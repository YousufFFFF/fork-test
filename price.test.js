import { test } from "node:test";
import assert from "node:assert/strict";
import { total } from "./price.js";

test("total adds tax", () => {
  assert.equal(Math.round(total([100, 100])), 236);
});

test("total of nothing is zero", () => {
  assert.equal(total([]), 0);
});

test("total of a single item adds tax", () => {
  assert.equal(Math.round(total([50])), 59);
});
