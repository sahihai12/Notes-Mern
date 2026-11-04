---
id: bsearch-advanced
title: Advanced Search
sidebar_label: 4. Advanced Search
---

# 🚀 Advanced Search

> **Definition:** Beyond classic binary search lie techniques for *unimodal* functions (ternary search), *unbounded* arrays (exponential search), and multi-array queries in sub-linear time (fractional cascading). Each exploits a different structural property to cut search cost.

**Real-world analogy:** Finding the highest point on a hill — you can't just check the midpoint and discard half like a sorted list. Instead, compare two interior points and discard the third that must be lower. That is ternary search in one sentence.

---

## How it works

### Ternary search — unimodal functions

1. A function is **unimodal** if it strictly increases then strictly decreases (or vice versa) — it has exactly one peak (or valley).
2. Split `[lo, hi]` into thirds: `m1 = lo + (hi - lo) / 3`, `m2 = hi - (hi - lo) / 3`.
3. If `f(m1) < f(m2)`, the peak is in `[m1, hi]` — discard left third.
4. Else the peak is in `[lo, m2]` — discard right third.
5. Repeat until the window is small enough.

### Exponential search — unbounded arrays

1. Start with `bound = 1`. Double it until `arr[bound] >= target`.
2. Run binary search in `[bound / 2, bound]`.
3. Useful when the array length is unknown or very large but the target is near the start.

### Fractional cascading — concept only

A technique to query multiple sorted lists for the same value in **O(log n + k)** total instead of **O(k log n)**. It pre-links the lists so a single binary search cascades through all of them. Used in computational geometry and database engines.

---

## Visual flow

```mermaid
flowchart TD
    Init["lo, hi define the unimodal range"] --> Loop{"hi - lo > epsilon ?"}
    Loop -->|No| Peak["return (lo+hi)/2"]
    Loop -->|Yes| Split["m1 = lo+(hi-lo)/3\nm2 = hi-(hi-lo)/3"]
    Split --> Cmp{"f(m1) < f(m2) ?"}
    Cmp -->|Yes| Right["lo = m1"]
    Cmp -->|No| Left["hi = m2"]
    Right --> Loop
    Left --> Loop
```

---

## Easy JavaScript code

```js
// Ternary search — find x that maximises f(x) on [lo, hi]
function ternarySearch(f, lo, hi, iterations = 200) {
  for (let i = 0; i < iterations; i++) {
    const m1 = lo + (hi - lo) / 3; // one-third mark
    const m2 = hi - (hi - lo) / 3; // two-thirds mark

    if (f(m1) < f(m2)) {
      lo = m1; // peak is in right two-thirds
    } else {
      hi = m2; // peak is in left two-thirds
    }
  }

  return (lo + hi) / 2; // converged peak location
}

// Example unimodal function: f(x) = -(x-3)^2 + 9, peak at x=3
const peak = ternarySearch(x => -(x - 3) ** 2 + 9, 0, 10);
console.log(peak.toFixed(4));      // 3.0000
console.log((-(peak - 3) ** 2 + 9).toFixed(4)); // 9.0000 (peak value)

// Exponential search — find target in sorted array of unknown/large size
function exponentialSearch(arr, target) {
  if (arr[0] === target) return 0;

  let bound = 1;
  // double bound until we exceed target or end of array
  while (bound < arr.length && arr[bound] <= target) {
    bound *= 2;
  }

  // binary search in [bound/2, min(bound, arr.length-1)]
  let lo = bound >> 1;
  let hi = Math.min(bound, arr.length - 1);

  while (lo <= hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target)   lo = mid + 1;
    else                     hi = mid - 1;
  }

  return -1;
}

const arr = [1, 3, 5, 7, 9, 11, 13, 15, 17, 19];
console.log(exponentialSearch(arr, 7));  // 3
console.log(exponentialSearch(arr, 6));  // -1
```

---

## Dry run — ternary search on `f(x) = -(x-3)^2 + 9`, `lo=0, hi=10`

| Iter | lo | hi | m1 | m2 | f(m1) | f(m2) | Action |
|---|---|---|---|---|---|---|---|
| 1 | 0 | 10 | 3.33 | 6.67 | 8.89 | 0.89 | f(m1)>f(m2) → hi=6.67 |
| 2 | 0 | 6.67 | 2.22 | 4.44 | 7.58 | 7.58 | ~equal → hi=4.44 |
| 3 | 0 | 4.44 | 1.48 | 2.96 | 5.28 | 9.00 | `f(m1) < f(m2)` → lo=1.48 |
| ... | converges → **3.000** | | | | | | |

---

## Complexity

| Technique | Time | Space | When |
|---|---|---|---|
| Ternary search | O(log₁.₅ n) ≈ O(log n) | O(1) | Unimodal function, find peak/valley |
| Exponential search | O(log i) where i = target index | O(1) | Unbounded or very large sorted array |
| Fractional cascading | O(log n + k) | O(n total) | k sorted lists, repeated same-value queries |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Find Peak Element (LC 162) | Binary search — move toward larger neighbour | Medium |
| Peak Index in Mountain Array (LC 852) | Ternary or binary on unimodal integer array | Easy |
| Find in Mountain Array (LC 1095) | Ternary to find peak, then binary on each half | Hard |
| Sqrt(x) (LC 69) | Binary search on answer in `[0, x]` | Easy |
| Kth Smallest in Sorted Matrix (LC 378) | Exponential + binary search on answer | Hard |
| Search in Infinite Sorted Array (GFG) | Exponential search — double bound then binary | Medium |

---

## When to use / avoid

- Use **ternary search** when the function is provably unimodal (single peak or valley) and you need the optimum, not a specific value.
- Use **exponential search** when the array is sorted but its length is unknown or the target is expected near the beginning.
- Avoid ternary search on non-unimodal functions — it will silently return a wrong answer.
- Fractional cascading is a theoretical tool; implement it only if profiling shows repeated binary-search overhead across many sorted lists.
