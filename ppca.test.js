import { test } from 'node:test';
import assert from 'node:assert';
import { marginalCovariance } from './ppca.js';

test('marginal covariance for W=(2,1)^T, sigma^2=3', () => {
  assert.deepStrictEqual(marginalCovariance([[2], [1]], 3), [[7, 2], [2, 4]]);
});
