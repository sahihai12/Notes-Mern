---
id: advds-sqrt-decomposition
title: Sqrt Decomposition & Mo's Algorithm
sidebar_label: 1. Sqrt Decomposition & Mo's
---

# 🧱 Sqrt Decomposition & Mo's Algorithm

> **Definition:** Sqrt Decomposition splits an array into blocks of size `sqrt(n)`, pre-computes a summary for each block, and answers range queries in `O(sqrt n)` by combining whole-block summaries with partial-block scans. Mo's Algorithm extends this idea offline, sorting queries by block to minimize re-computation across queries.

**Real-world analogy:** Imagine a library with books sorted into shelves of 30. To count books between positions 5 and 95 you count individual books on the partial first shelf, whole middle shelves in one glance, and individual books on the partial last shelf — much faster than counting every book one by one.

---

## How it works

### Sqrt Decomposition (range sum with point update)

1. Choose block size `B = Math.floor(Math.sqrt(n))`.
2. Pre-compute `block[i] = sum of arr[i*B .. (i+1)*B - 1]` for all blocks.
3. **Point update** at index `i`: update `arr[i]` and adjust `block[Math.floor(i/B)]`. Cost: `O(1)`.
4. **Range query** `[l, r]`: scan partial left block + sum whole blocks + scan partial right block. Cost: `O(sqrt n)`.

### Mo's Algorithm (offline)

1. Sort all `q` queries by `(Math.floor(l / B), r)` — left block first, then right endpoint.
2. Maintain a sliding window `[curL, curR]` and a running answer.
3. Expand/shrink the window one element at a time as queries change. Because of the sort order, total pointer moves are `O((n + q) * sqrt n)`.

---

## Visual flow

```mermaid
flowchart TD
    A["Array: n elements"] --> B["Split into blocks of size sqrt(n)"]
    B --> C["Pre-compute block sums"]
    C --> D{"Query type?"}
    D -->|"Point update idx, val"| E["Update arr[idx]\nUpdate block[idx / B]"]
    D -->|"Range query l..r"| F["Partial left block\n+ whole middle blocks\n+ partial right block"]
    F --> G["Return combined answer in O(sqrt n)"]
    E --> H["Done in O(1)"]
```

---

## Easy JavaScript code

```js
// Sqrt Decomposition — range sum with point update
// Uses Int32Array for cache-friendly hot path

function buildBlocks(arr) {
  const n = arr.length;
  const B = Math.floor(Math.sqrt(n));          // block size
  const blocks = new Int32Array(Math.ceil(n / B)); // block sums

  for (let i = 0; i < n; i++) {
    blocks[Math.floor(i / B)] += arr[i];
  }

  return { arr: Int32Array.from(arr), blocks, B };
}

function pointUpdate(ds, idx, val) {
  const diff = val - ds.arr[idx];
  ds.arr[idx] = val;
  ds.blocks[Math.floor(idx / ds.B)] += diff;   // O(1)
}

function rangeQuery(ds, l, r) {
  const { arr, blocks, B } = ds;
  let sum = 0;
  let i = l;

  // partial left block
  while (i <= r && i % B !== 0) sum += arr[i++];

  // whole blocks in the middle
  while (i + B - 1 <= r) {
    sum += blocks[Math.floor(i / B)];
    i += B;
  }

  // partial right block
  while (i <= r) sum += arr[i++];

  return sum;
}

// --- demo ---
const ds = buildBlocks([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
console.log(rangeQuery(ds, 1, 7));   // 2+3+4+5+6+7+8 = 35
pointUpdate(ds, 3, 10);              // arr[3]: 4 -> 10
console.log(rangeQuery(ds, 1, 7));   // 2+3+10+5+6+7+8 = 41
```

---

## Complexity

| Operation | Time | Space | Notes |
|---|---|---|---|
| Build | `O(n)` | `O(sqrt n)` | One pass over array |
| Point update | `O(1)` | — | Update value + one block cell |
| Range query | `O(sqrt n)` | — | At most `3 * sqrt n` steps |
| Mo's offline | `O((n+q) sqrt n)` | `O(n + q)` | Requires queries known upfront |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Range sum query with point updates | Sqrt decomposition | Easy |
| Range minimum query (no segment tree) | Block min pre-computation | Easy |
| Count distinct in range (offline) | Mo's algorithm + frequency map | Medium |
| Subarray with K distinct integers | Mo's algorithm sliding window | Medium |
| Range mode query | Mo's + frequency tracking | Hard |
| Range updates + range queries | Sqrt with lazy delta array | Hard |

---

## When to use / avoid

- Use when you need a **quick implementation** for range queries and don't want to code a full segment tree — the constant factor is higher but the code is far shorter.
- Use **Mo's Algorithm** when all queries are known upfront (offline) and the per-element add/remove cost is `O(1)` or `O(log n)`.
- Avoid when online (real-time) queries are required — Mo's is strictly offline.
- Avoid when `n` and `q` are very large (`> 10^6`) — a segment tree or BIT will be faster in practice.

**Next:** [Heavy-Light Decomposition →](./02-heavy-light-decomposition.md)
