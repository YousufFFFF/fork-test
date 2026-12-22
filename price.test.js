import { test } from "node:test";
import assert from "node:assert/strict";
import { total } from "./price.js";

test("total adds tax", () => {
  assert.equal(Math.round(total([100, 100])), 224);
});

test("total refuses prices below zero", () => {
  assert.throws(() => total([-5]), RangeError);
  assert.throws(() => total([10, -0.01]), RangeError);
});

test("total accepts a price of zero", () => {
  assert.equal(total([0]), 0);
});

test("total of nothing is zero", () => {
  assert.equal(total([]), 0);
});
