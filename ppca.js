// Marginal covariance of x in probabilistic PCA: Cov(x) = W W^T + sigma^2 I
export function marginalCovariance(W, sigma2) {
  const result = [];
  for (let i = 0; i < W.length; i++) {
    const row = [];
    for (let j = 0; j < W.length; j++) {
      let sum = 0;
      for (let k = 0; k < W[i].length; k++) {
        sum += W[i][k] * W[j][k];
      }
      if (i === j) {
        sum += sigma2;
      }
      row.push(sum);
    }
    result.push(row);
  }
  return result;
}

// W = (2,1)^T as a 2x1 matrix, sigma^2 = 3
if (import.meta.url === `file://${process.argv[1]}`) {
  console.log(marginalCovariance([[2], [1]], 3));
}
