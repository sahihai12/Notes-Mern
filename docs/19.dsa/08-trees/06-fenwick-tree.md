---
id: trees-fenwick-tree
title: Fenwick Tree (BIT)
sidebar_label: 6. Fenwick Tree (BIT)
---

# 🌿 Fenwick Tree (BIT)

> **Definition:** A Fenwick Tree (also called Binary Indexed Tree or BIT) is a compact array-based structure that answers **prefix sum queries** and supports **point updates** in `O(log n)` time using a clever bit-manipulation trick on indices.

**Real-world analogy:** A cashier's register with drawers where each drawer is responsible for a range of bills. Adding a bill updates only a few drawers (not all), and totalling any range means opening only a few drawers — not every one.

---

## How it works

1. **Index trick** — node `i` is responsible for the range `[i - lowbit(i) + 1, i]` where `lowbit(i) = i & (-i)` (isolates the lowest set bit).
2. **Point update** — add `delta` to index `i`, then jump to `i + lowbit(i)`, repeat until `i > n`. Touches at most `O(log n)` nodes.
3. **Prefix sum query** — sum from `1` to `i`: accumulate `tree[i]`, then jump to `i - lowbit(i)`, repeat until `i === 0`. Touches at most `O(log n)` nodes.
4. **Range sum `[l, r]`** — `prefixSum(r) - prefixSum(l - 1)`.
5. **Count inversions** — process elements right-to-left; for each element `x` query prefix sum up to `x - 1` to count smaller elements to the right.
6. **2D BIT** — nest two BITs for 2D prefix sums.

---

## Visual flow

```mermaid
flowchart LR
    I1["BIT[1]\ncovers [1]"] --> I2["BIT[2]\ncovers [1..2]"]
    I2 --> I4["BIT[4]\ncovers [1..4]"]
    I3["BIT[3]\ncovers [3]"] --> I4
    I4 --> I8["BIT[8]\ncovers [1..8]"]
    I5["BIT[5]\ncovers [5]"] --> I6["BIT[6]\ncovers [5..6]"]
    I6 --> I8
    I7["BIT[7]\ncovers [7]"] --> I8
```

---

## Easy JavaScript code

```js
class BIT {
  constructor(n) {
    this.n = n;
    this.tree = new Array(n + 1).fill(0); // 1-indexed
  }

  // Add delta to position i (1-indexed)
  update(i, delta) {
    for (; i <= this.n; i += i & (-i)) { // jump to parent
      this.tree[i] += delta;
    }
  }

  // Prefix sum [1..i]
  query(i) {
    let sum = 0;
    for (; i > 0; i -= i & (-i)) {  // strip lowest bit to move to predecessor
      sum += this.tree[i];
    }
    return sum;
  }

  // Range sum [l..r]
  rangeQuery(l, r) {
    return this.query(r) - this.query(l - 1);
  }
}

const bit = new BIT(8);
[1, 2, 3, 4, 5, 6, 7, 8].forEach((v, i) => bit.update(i + 1, v));

console.log(bit.query(4));        // 10  (1+2+3+4)
console.log(bit.rangeQuery(3, 6)); // 18  (3+4+5+6)
bit.update(3, 10);                // arr[3] += 10  → new arr[3] = 13
console.log(bit.query(4));        // 20  (1+2+13+4)
```

---

## Dry run — `query(6)` on `[1,2,3,4,5,6,7,8]`

| Step | `i` | `lowbit(i)` | `tree[i]` covers | Accumulated sum |
|---|---|---|---|---|
| 1 | 6 | 2 | `[5..6]` → 11 | 11 |
| 2 | 4 | 4 | `[1..4]` → 10 | 21 |
| 3 | 0 | — | stop | **21** |

Correct: `1+2+3+4+5+6 = 21`.

---

## Complexity

| Operation | Time | Space |
|---|---|---|
| Build (n updates) | `O(n log n)` | `O(n)` |
| Build (direct) | `O(n)` | `O(n)` |
| Point update | `O(log n)` | `O(1)` |
| Prefix query | `O(log n)` | `O(1)` |
| Range query | `O(log n)` | `O(1)` |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Range Sum Query — Mutable | BIT update + prefix query | Medium |
| Count of Smaller Numbers After Self | BIT + coordinate compression, process right-to-left | Hard |
| Count Inversions in Array | BIT count inversions (merge-sort also works) | Hard |
| Number of Longest Increasing Subsequences | BIT over value domain | Hard |
| 2D Range Sum Query | 2D BIT nested update/query | Hard |
| Queue Reconstruction by Height | BIT to find k-th free position | Hard |

---

## When to use / avoid

- Use Fenwick Tree over Segment Tree when you only need **prefix sums / point updates** — the code is half the length and the constant factor is smaller.
- Prefer Segment Tree when you need **range updates** (lazy propagation), custom aggregates (min/max/GCD), or lazy persistence.
- Avoid if the problem involves non-prefix range queries — Fenwick Trees do not support arbitrary `[l, r]` min/max efficiently.

**Next:** [Trie (Prefix Tree) →](./07-trie.md)
