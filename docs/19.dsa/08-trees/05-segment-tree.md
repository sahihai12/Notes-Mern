---
id: trees-segment-tree
title: Segment Tree
sidebar_label: 5. Segment Tree
---

# 📊 Segment Tree

> **Definition:** A Segment Tree is a binary tree built on an array where each node stores an **aggregate** (sum, min, max) for a contiguous subarray. It answers range queries and handles point updates in `O(log n)` after an `O(n)` build.

**Real-world analogy:** A corporate org chart for numbers — every manager knows the total headcount of their whole division. To query any department range, you combine just the right managers instead of counting every employee individually.

---

## How it works

1. **Build** — recursively split `[l, r]` into `[l, mid]` and `[mid+1, r]`; leaf nodes hold array values; internal nodes hold the aggregate of their children. `O(n)` time, `O(2n)` space (array representation with `4n` safe size).
2. **Point update** — walk the path from the root to the target leaf, updating each ancestor. `O(log n)`.
3. **Range query** — at each node, if the query range fully covers the segment return the stored value; if no overlap return identity (`0` for sum); otherwise combine left and right child answers. `O(log n)`.
4. **Lazy propagation** — defer range updates by storing a "pending" value at nodes; push the pending value down only when the node is split. Enables range update + range query in `O(log n)`.

---

## Visual flow

```mermaid
flowchart TD
    N0["[0..3] sum=10"]
    N0 --> N1["[0..1] sum=3"]
    N0 --> N2["[2..3] sum=7"]
    N1 --> N3["[0] val=1"]
    N1 --> N4["[1] val=2"]
    N2 --> N5["[2] val=3"]
    N2 --> N6["[3] val=4"]
```

---

## Easy JavaScript code

```js
// Range-sum Segment Tree (1-indexed tree array, 0-indexed input)
function buildSegTree(arr) {
  const n = arr.length;
  const tree = new Array(4 * n).fill(0);

  function build(node, start, end) {
    if (start === end) {
      tree[node] = arr[start]; // leaf: store value
      return;
    }
    const mid = (start + end) >> 1;
    build(2 * node,     start, mid);   // build left child
    build(2 * node + 1, mid + 1, end); // build right child
    tree[node] = tree[2 * node] + tree[2 * node + 1]; // aggregate
  }

  // Point update: set arr[idx] = val
  function update(node, start, end, idx, val) {
    if (start === end) { tree[node] = val; return; }
    const mid = (start + end) >> 1;
    if (idx <= mid) update(2 * node,     start, mid,   idx, val);
    else            update(2 * node + 1, mid + 1, end, idx, val);
    tree[node] = tree[2 * node] + tree[2 * node + 1];
  }

  // Range sum query [l, r]
  function query(node, start, end, l, r) {
    if (r < start || end < l) return 0;              // no overlap
    if (l <= start && end <= r) return tree[node];   // full overlap
    const mid = (start + end) >> 1;
    return query(2 * node,     start, mid,   l, r)
         + query(2 * node + 1, mid + 1, end, l, r); // partial overlap
  }

  build(1, 0, n - 1);
  return {
    update: (idx, val) => update(1, 0, n - 1, idx, val),
    query:  (l, r)     => query(1, 0, n - 1, l, r),
  };
}

const seg = buildSegTree([1, 2, 3, 4]);
console.log(seg.query(0, 3));  // 10  (sum of whole array)
console.log(seg.query(1, 2));  // 5   (sum of arr[1..2])
seg.update(1, 10);             // set arr[1] = 10
console.log(seg.query(0, 3));  // 18
```

---

## Dry run — `query(1, 2)` on `[1,2,3,4]`

| Node | Segment | Action |
|---|---|---|
| 1 | `[0..3]` | partial overlap → recurse |
| 2 | `[0..1]` | partial overlap → recurse |
| 3 | `[0]` | `0 < 1` → no overlap, return 0 |
| 4 | `[1]` | full overlap → return 2 |
| 5 | `[2..3]` | partial overlap → recurse |
| 6 | `[2]` | full overlap → return 3 |
| 7 | `[3]` | `3 > 2` → no overlap, return 0 |

Result: `0 + 2 + 3 + 0 = 5`.

---

## Complexity

| Operation | Time | Space |
|---|---|---|
| Build | `O(n)` | `O(n)` |
| Point update | `O(log n)` | `O(log n)` stack |
| Range query | `O(log n)` | `O(log n)` stack |
| Range update (lazy) | `O(log n)` | `O(n)` |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Range Sum Query — Mutable | Classic segment tree build + update + query | Medium |
| Range Minimum Query | Change aggregate to `Math.min` | Medium |
| Count of Range Sum | Segment tree with coordinate compression | Hard |
| My Calendar III | Segment tree with lazy propagation (booking) | Hard |
| Falling Squares | Range max segment tree | Hard |
| Longest Increasing Subsequence (optimised) | Segment tree on values, `O(n log n)` | Hard |
| Number of Longest Increasing Subsequences | Segment tree storing `(max length, count)` | Hard |

---

## When to use / avoid

- Use Segment Tree when you need **both updates and range queries** on an array — it beats recomputing from scratch (`O(n)` per query).
- Use **lazy propagation** when range updates (add 5 to all elements in `[l, r]`) are also needed.
- Avoid if queries are always prefix sums with only point updates — a Fenwick Tree is simpler.

**Next:** [Fenwick Tree (BIT) →](./06-fenwick-tree.md)
