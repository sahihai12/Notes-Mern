---
id: dc-count-inversions
title: Count Inversions
sidebar_label: 2. Count Inversions
---

# 🔀 Count Inversions

> **Definition:** An **inversion** in an array is a pair `(i, j)` where `i < j` but `arr[i] > arr[j]`. The inversion count measures "how far" an array is from sorted — a fully sorted array has 0 inversions; a reverse-sorted array has the maximum `n*(n-1)/2` inversions.

**Real-world analogy:** In a movie ratings list, an inversion is whenever you ranked a worse movie higher than a better one. Counting inversions tells you how badly your taste diverges from the crowd.

---

## How it works

1. Use merge sort — split the array in half, recurse on each half.
2. During the **merge** step, whenever a right-half element is copied before a left-half element, it is smaller than all remaining left-half elements.
3. Add the count of remaining left elements to the inversion total.
4. The merge step counts cross-inversions; recursive calls count within each half.

---

## Visual flow

```mermaid
flowchart TD
    A["countInv(arr, lo, hi)"] --> B{"lo >= hi?"}
    B -->|Yes| R["return 0"]
    B -->|No| M["mid = floor(lo+hi / 2)"]
    M --> L["left = countInv(arr, lo, mid)"]
    M --> RR["right = countInv(arr, mid+1, hi)"]
    L --> MG["cross = mergeCount(arr, lo, mid, hi)"]
    RR --> MG
    MG --> Total["return left + right + cross"]
```

---

## Easy JavaScript code

```js
function mergeCount(arr, lo, mid, hi) {
  const left  = arr.slice(lo, mid + 1); // copy left half
  const right = arr.slice(mid + 1, hi + 1); // copy right half
  let i = 0, j = 0, k = lo, inversions = 0;

  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) {
      arr[k++] = left[i++]; // left element is smaller — no inversion
    } else {
      // right[j] < left[i], and left[i..end] are all > right[j]
      inversions += left.length - i; // all remaining left elements form inversions
      arr[k++] = right[j++];
    }
  }

  // flush remaining elements
  while (i < left.length)  arr[k++] = left[i++];
  while (j < right.length) arr[k++] = right[j++];

  return inversions;
}

function countInversions(arr, lo = 0, hi = arr.length - 1) {
  if (lo >= hi) return 0; // base case: single element has no inversions

  const mid = Math.floor((lo + hi) / 2);

  const leftCount  = countInversions(arr, lo, mid);       // inversions in left half
  const rightCount = countInversions(arr, mid + 1, hi);   // inversions in right half
  const crossCount = mergeCount(arr, lo, mid, hi);        // inversions across halves

  return leftCount + rightCount + crossCount;
}

const arr = [8, 4, 2, 1];
console.log(countInversions(arr)); // 6  (pairs: (8,4),(8,2),(8,1),(4,2),(4,1),(2,1))
console.log(countInversions([1, 2, 3, 4])); // 0 — already sorted
```

---

## Dry run — `[3, 1, 2]`

| Merge step | Left | Right | Inversions counted | Reason |
|---|---|---|---|---|
| Merge `[3]` and `[1]` | `[3]` | `[1]` | +1 | `1 < 3`, 1 left elem remaining |
| Merge `[1,3]` and `[2]` | `[1,3]` | `[2]` | +1 | `2 < 3`, 1 left elem remaining |
| Total | — | — | **2** | Pairs: `(3,1)` and `(3,2)` |

---

## Complexity

| Case | Time | Why |
|---|---|---|
| All cases | `O(n log n)` | Same as merge sort; counting is `O(1)` per element |
| Space | `O(n)` | Temporary left/right arrays during merge |

**Master Theorem note:** Recurrence is `T(n) = 2·T(n/2) + O(n)`. Here `a=2`, `b=2`, `f(n)=O(n)` — this is case 2 (`c = log_b(a) = 1`), giving `Θ(n log n)`. Adding the counter does not change the recurrence.

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Count of Inversions (GFG classic) | Direct merge-sort counter | Medium |
| Reverse Pairs (LC 493) | Modified merge count: `left[i] > 2*right[j]` | Hard |
| Count of Smaller Numbers After Self (LC 315) | Merge sort with index tracking | Hard |
| Sort an Array (LC 912) | Clean merge sort baseline | Medium |
| Global and Local Inversions (LC 775) | Math insight + merge sort verify | Medium |
| Number of Inversions (Codeforces 977E) | Merge sort on permutation | Medium |

---

## When to use / avoid

- ✅ Count how "unsorted" an array is in `O(n log n)` instead of brute-force `O(n²)`.
- ✅ Problems that mention "pairs where left is greater than right" — think merge sort.
- ❌ If you only need one specific pair, a linear scan suffices.
- ❌ Very small arrays — the overhead of merge sort makes `O(n²)` faster below ~16 elements.

**Next:** [Closest Pair of Points →](./03-closest-pair.md)
