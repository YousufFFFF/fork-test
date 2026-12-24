// Marginal covariance of x in probabilistic PCA: Cov(x) = W W^T + sigma^2 I
export function marginalCovariance(W, sigma2) {
  return W.map((wi, i) =>
    W.map((wj, j) => wi.reduce((s, v, k) => s + v * wj[k], 0) + (i === j ? sigma2 : 0)),
  );
}

// W = (2,1)^T as a 2x1 matrix, sigma^2 = 3
if (import.meta.url === `file://${process.argv[1]}`) {
  console.log(marginalCovariance([[2], [1]], 3));
}
