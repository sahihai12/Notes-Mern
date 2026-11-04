---
id: trees-sparse-table
title: Sparse Table
sidebar_label: 8. Sparse Table
---

# ⚡ Sparse Table

> **Definition:** A Sparse Table is a static, precomputed 2D table where `st[i][j]` stores the answer for the range `[i, i + 2^j - 1]`. For **idempotent** functions like minimum or maximum it answers range queries in `O(1)` after an `O(n log n)` build — no updates supported.

**Real-world analogy:** A weather almanac precomputed for every starting month and every interval length that is a power of two. To find the coldest month in any range, you look up two pre-computed entries that together cover the range — no arithmetic, just a comparison.

---

## How it works

1. **Build** — fill `st[i][0] = arr[i]` for all `i`. Then for each power `j` from `1` to `log2(n)`, compute `st[i][j] = combine(st[i][j-1], st[i + 2^(j-1)][j-1])`. Time `O(n log n)`.
2. **O(1) RMQ (idempotent)** — for query `[l, r]`, pick `k = floor(log2(r - l + 1))`, answer is `combine(st[l][k], st[r - 2^k + 1][k])`. The two ranges overlap but that is fine for min/max because taking the min of a repeated element is harmless.
3. **Non-idempotent functions (sum)** — use `O(log n)` query instead: sum the disjoint power-of-two blocks that tile `[l, r]`.
4. **LCA via RMQ** — do an Euler tour of the tree (record each node when entering and leaving), reduce LCA to an RMQ on the tour's depth array.

---

## Visual flow

```mermaid
flowchart TD
    arr["arr = [2, 4, 3, 1, 6, 7, 8, 9]"]
    arr --> j0["j=0: each element covers 1"]
    j0 --> j1["j=1: each entry covers 2\nst[i][1] = min(st[i][0], st[i+1][0])"]
    j1 --> j2["j=2: each entry covers 4\nst[i][2] = min(st[i][1], st[i+2][1])"]
    j2 --> Q["RMQ(2,5): k=2, overlap ok\nmin(st[2][2], st[2][2]) = 1"]
```

---

## Easy JavaScript code

```js
function buildSparseTable(arr) {
  const n = arr.length;
  const LOG = Math.floor(Math.log2(n)) + 1;

  // st[i][j] = min of arr[i .. i + 2^j - 1]
  const st = Array.from({ length: n }, () => new Array(LOG).fill(0));

  // Base case: windows of size 1
  for (let i = 0; i < n; i++) st[i][0] = arr[i];

  // Fill increasing window sizes
  for (let j = 1; j < LOG; j++) {
    for (let i = 0; i + (1 << j) <= n; i++) {
      // combine left half and right half
      st[i][j] = Math.min(st[i][j - 1], st[i + (1 << (j - 1))][j - 1]);
    }
  }

  // Precompute log2 for O(1) lookup
  const log2 = new Array(n + 1).fill(0);
  for (let i = 2; i <= n; i++) log2[i] = log2[i >> 1] + 1;

  // O(1) RMQ for min (idempotent)
  function queryMin(l, r) {
    const k = log2[r - l + 1];
    return Math.min(st[l][k], st[r - (1 << k) + 1][k]);
  }

  return { queryMin };
}

const { queryMin } = buildSparseTable([2, 4, 3, 1, 6, 7, 8, 9]);
console.log(queryMin(0, 7)); // 1   (whole array min)
console.log(queryMin(2, 5)); // 1   (min of [3,1,6,7])
console.log(queryMin(4, 7)); // 6   (min of [6,7,8,9])
```

---

## Dry run — `queryMin(2, 5)` on `[2,4,3,1,6,7,8,9]`

| Step | Value |
|---|---|
| `r - l + 1` = 4, `k = log2(4)` | 2 |
| `st[2][2]` covers `[2..5]` = min(3,1,6,7) | 1 |
| `st[5 - 4 + 1][2]` = `st[2][2]` (same — overlap OK) | 1 |
| `min(1, 1)` | **1** |

---

## Complexity

| Operation | Time | Space |
|---|---|---|
| Build | `O(n log n)` | `O(n log n)` |
| RMQ (min/max, idempotent) | `O(1)` | — |
| RMQ (sum, non-idempotent) | `O(log n)` | — |
| Updates | Not supported | — |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Range Minimum Query (static) | Sparse table `O(1)` query | Medium |
| Sliding Window Maximum | Sparse table or monotonic deque | Hard |
| LCA in a Binary Tree (fast) | Euler tour + RMQ on depth array | Hard |
| Longest Subarray with Max-Min `<= K` | Two sparse tables + two pointers | Hard |
| Maximum of All Subarrays of Size K | Sparse table `O(1)` RMQ per window | Medium |

---

## When to use / avoid

- Use Sparse Table when the data is **static** (no updates) and you need **many range min/max queries** — `O(1)` per query beats all other structures.
- Use a Segment Tree when you need updates or non-idempotent aggregates (sum with `O(log n)` query).
- Avoid when memory is tight — the `O(n log n)` table is larger than a Segment Tree's `O(n)` array.
