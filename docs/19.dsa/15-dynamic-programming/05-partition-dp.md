---
id: dp-partition-dp
title: Partition (Interval) DP
sidebar_label: 5. Partition DP
---

# 🧩 Partition (Interval) DP

> **Definition:** Partition (Interval) DP splits a sequence at every possible position `k` and combines the results of the two halves. The table `dp[i][j]` stores the optimal cost or value for the sub-array (or sub-string) from index `i` to `j`. The final answer lives at `dp[0][n-1]`.

**Real-world analogy:** You have a long assembly line and must cut it into sections. The cost of merging two sections depends on their sizes. Interval DP tries every split point and picks the cheapest order — it's the math behind compiler expression parsing and optimal matrix multiplication ordering.

---

## How it works

1. Handle base cases: intervals of length 1 (`dp[i][i] = 0` often).
2. Loop over increasing **interval lengths** `len = 2, 3, ..., n`.
3. For each starting index `i`, compute `j = i + len - 1`.
4. Try every split point `k` in `[i, j-1]`:  
   `dp[i][j] = min(dp[i][k] + dp[k+1][j] + merge_cost(i, k, j))`.
5. Answer: `dp[0][n-1]`.

---

## Visual flow

```mermaid
flowchart TD
    Base["dp[i][i] = 0 for all i"] --> Len["For len = 2 to n"]
    Len --> IJ["For each i, j = i + len - 1"]
    IJ --> K["For each split k in i..j-1"]
    K --> Cost["dp[i][j] = min(dp[i][j], dp[i][k] + dp[k+1][j] + cost)"]
    Cost --> Answer["Return dp[0][n-1]"]
```

---

## Easy JavaScript code

```js
// ── Matrix Chain Multiplication ────────────────────────────────
// dims[i] x dims[i+1] is the size of matrix i
// dp[i][j] = min scalar multiplications to compute product of matrices i..j
function matrixChain(dims) {
  const n = dims.length - 1; // number of matrices
  // dp[i][j] = min ops to multiply matrices i through j
  const dp = Array.from({ length: n }, () => Array(n).fill(0));

  // len = number of matrices in current interval
  for (let len = 2; len <= n; len++) {
    for (let i = 0; i <= n - len; i++) {
      const j = i + len - 1;
      dp[i][j] = Infinity;

      // try every split: (i..k) x (k+1..j)
      for (let k = i; k < j; k++) {
        const cost =
          dp[i][k] +
          dp[k + 1][j] +
          dims[i] * dims[k + 1] * dims[j + 1]; // merge cost
        dp[i][j] = Math.min(dp[i][j], cost);
      }
    }
  }
  return dp[0][n - 1];
}

console.log(matrixChain([10, 30, 5, 60])); // 4500
// matrices: 10x30, 30x5, 5x60
// best order: (A x B) x C = 10*30*5 + 10*5*60 = 1500 + 3000 = 4500
```

---

## Dry run — `dims = [10, 30, 5, 60]` (3 matrices A, B, C)

| i\j | 0 | 1 | 2 |
|---|---|---|---|
| 0 | 0 | 1500 | **4500** ✅ |
| 1 | — | 0 | 9000 |
| 2 | — | — | 0 |

- `dp[0][1] = 10*30*5 = 1500` (A x B)
- `dp[1][2] = 30*5*60 = 9000` (B x C)
- `dp[0][2]`: split at k=0 → `1500 + 0 + 10*5*60 = 4500`; split at k=1 → `0 + 9000 + 10*30*60 = 27000`. Min = **4500**.

---

## Complexity

| Algorithm | Time | Space | Notes |
|---|---|---|---|
| Matrix Chain Multiplication | `O(n^3)` | `O(n^2)` | classic interval DP |
| Burst Balloons | `O(n^3)` | `O(n^2)` | think "last balloon to burst" |
| Palindrome Partitioning II | `O(n^2)` | `O(n^2)` | precompute palindrome check |
| Min Cost to Merge Stones | `O(n^3)` | `O(n^2)` | merge k piles at a time |
| Optimal BST | `O(n^3)` | `O(n^2)` | Knuth optimisation reduces to `O(n^2)` |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Matrix Chain Multiplication | Classic `dp[i][j]` min split | Hard |
| Burst Balloons | Reframe: last balloon keeps neighbours | Hard |
| Palindrome Partitioning II (min cuts) | `dp[i][j]` palindrome + cut count | Hard |
| Min Cost to Merge Stones | Group-merge with `dp[i][j]` | Hard |
| Strange Printer | Interval DP on print segments | Hard |
| Zuma Game | Remove groups with interval DP | Hard |
| Optimal BST | Keys with access frequencies | Hard |
| Remove Boxes | 3D interval DP | Hard |

---

## When to use / avoid

- Use when the answer to a range `[i, j]` depends on **splitting it** at some middle point and combining both halves.
- Avoid for problems that grow a range from one end — those fit 1D DP better. Also avoid when `n > 500`: `O(n^3)` becomes too slow.

**Next:** [Advanced DP →](./06-advanced-dp.md)
