---
id: dc-quickselect
title: Quickselect
sidebar_label: 1. Quickselect
---

# 🎯 Quickselect

> **Definition:** Quickselect finds the **k-th smallest** element in an unsorted array in `O(n)` average time by using the partition step of Quicksort — but recursing into only one side, not both.

**Real-world analogy:** Imagine finding the 3rd cheapest item in a messy pile. You grab a random price tag as a "pivot", split the pile into "cheaper" and "more expensive" groups, then only dig into whichever group must contain your answer.

---

## How it works

1. Choose a pivot (last element with Lomuto scheme).
2. Partition the array so all elements `<= pivot` land left, all `> pivot` land right.
3. The pivot is now at its final sorted index `p`.
4. If `p === k`, return `arr[p]` — done.
5. If `k < p`, recurse left half; otherwise recurse right half.
6. Base case: subarray of length 1.

---

## Visual flow

```mermaid
flowchart TD
    A["quickselect(arr, lo, hi, k)"] --> B{"hi === lo?"}
    B -->|Yes| R["return arr[lo]"]
    B -->|No| P["partition — pivot lands at index p"]
    P --> C{"p === k?"}
    C -->|Yes| R2["return arr[p]"]
    C -->|"k < p"| L["recurse left: quickselect(arr, lo, p-1, k)"]
    C -->|"k > p"| RR["recurse right: quickselect(arr, p+1, hi, k)"]
```

---

## Easy JavaScript code

```js
// Lomuto partition: pivot = arr[hi]
function partition(arr, lo, hi) {
  const pivot = arr[hi];
  let i = lo; // i tracks the boundary of "smaller" elements

  for (let j = lo; j < hi; j++) {
    if (arr[j] <= pivot) {
      [arr[i], arr[j]] = [arr[j], arr[i]]; // swap smaller element into left zone
      i++;
    }
  }

  [arr[i], arr[hi]] = [arr[hi], arr[i]]; // place pivot at its correct spot
  return i; // pivot's final index
}

// Find the k-th smallest element (0-indexed k)
function quickselect(arr, lo, hi, k) {
  if (lo === hi) return arr[lo]; // base case: one element

  const p = partition(arr, lo, hi); // partition and get pivot index

  if (p === k) return arr[p];         // pivot IS the answer
  if (k < p)  return quickselect(arr, lo, p - 1, k); // answer is left
  return quickselect(arr, p + 1, hi, k);              // answer is right
}

// Helper: kth largest (1-indexed)
function kthLargest(nums, k) {
  const target = nums.length - k; // kth largest = (n-k)th smallest
  return quickselect(nums, 0, nums.length - 1, target);
}

console.log(kthLargest([3, 2, 1, 5, 6, 4], 2)); // 5
console.log(kthLargest([3, 2, 3, 1, 2, 4, 5, 5, 6], 4)); // 4
```

---

## Dry run — `[3, 2, 1, 5, 6, 4]`, find 2nd largest (k=4 in 0-indexed)

| Step | Subarray | Pivot | Pivot index | Next |
|---|---|---|---|---|
| 1 | `[3,2,1,5,6,4]` | 4 | 3 | k=4 > 3, go right |
| 2 | `[5,6,4]` → reindex | 4 | 3 | k=4 === 4, done |
| Result | — | — | — | `arr[4] = 5` ✅ |

---

## Complexity

| Case | Time | Why |
|---|---|---|
| Best / Average | `O(n)` | Each partition shrinks the search space by ~half on average |
| Worst (sorted / all equal) | `O(n²)` | Always picks the smallest pivot; use random pivot to avoid |
| Space | `O(log n)` avg | Recursion stack depth |

**Master Theorem note:** Quickselect's average recurrence is `T(n) = T(n/2) + O(n)` — case 3 of the Master Theorem gives `Θ(n)`. Worst case is `T(n) = T(n-1) + O(n)` → `Θ(n²)`.

> Tip: randomise the pivot with `swap(arr, lo + Math.floor(Math.random()*(hi-lo+1)), hi)` before partitioning to reduce the chance of worst-case behaviour.

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Kth Largest Element in an Array (LC 215) | Direct quickselect, target = `n - k` | Medium |
| Kth Smallest Element in a Sorted Matrix (LC 378) | Binary search on value range | Medium |
| Find Median from Data Stream (LC 295) | Two heaps; quickselect for static array | Hard |
| Kth Largest Element in a Stream (LC 703) | Min-heap of size k | Easy |
| Wiggle Sort II (LC 324) | Quickselect median + re-arrange | Hard |
| Top K Frequent Elements (LC 347) | Quickselect on frequency counts | Medium |

---

## When to use / avoid

- ✅ Find Kth largest/smallest in an unsorted array — `O(n)` average beats sorting.
- ✅ Approximate median in linear time.
- ❌ Need a guaranteed `O(n)` worst case — use Median-of-Medians instead (complex).
- ❌ Need to retrieve the top-K set repeatedly (streaming) — use a heap.

**Next:** [Count Inversions →](./02-count-inversions.md)
