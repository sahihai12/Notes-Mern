---
id: quick-sort
title: Quick Sort
sidebar_label: 5. Quick Sort
---

import SortVisualizer from '@site/src/components/SortVisualizer';

# ⚡ Quick Sort

> **Definition:** Quick Sort is a **divide-and-conquer** algorithm that picks a **pivot** element and **partitions** the array so that everything smaller than the pivot goes left and everything larger goes right. The pivot is now in its final position; the algorithm then recurses on the left and right partitions.

**Real-world analogy:** Organizing a bookshelf around one "reference" book. You put all shorter books on its left, taller on its right, then repeat within each side.

---

## 🎬 Watch it sort

<SortVisualizer algorithm="quick" />

---

## How it works

1. Choose a **pivot** (first, last, random, or median-of-three).
2. **Partition:** rearrange so `smaller | pivot | larger`.
3. The pivot is now in its correct sorted spot.
4. Recursively quick-sort the left part and the right part.

**Why it's fast:** it sorts **in-place** with excellent cache behavior — usually the fastest general-purpose sort in practice.

---

## Visual flow

```mermaid
flowchart TD
    A["[7, 2, 1, 6, 8, 5, 3, 4]  pivot=4"] --> P["Partition around 4"]
    P --> L["Left: [2, 1, 3]"]
    P --> Piv["4 in final place"]
    P --> R["Right: [7, 6, 8, 5]"]
    L --> L2["recurse → [1, 2, 3]"]
    R --> R2["recurse → [5, 6, 7, 8]"]
    L2 --> Done["[1, 2, 3, 4, 5, 6, 7, 8] ✅"]
    Piv --> Done
    R2 --> Done
```

---

## Easy JavaScript code (Lomuto partition)

```js
function quickSort(arr, low = 0, high = arr.length - 1) {
  if (low < high) {
    // pivotIndex = final resting place of the pivot
    const pivotIndex = partition(arr, low, high);

    quickSort(arr, low, pivotIndex - 1);  // sort left of pivot
    quickSort(arr, pivotIndex + 1, high); // sort right of pivot
  }
  return arr;
}

function partition(arr, low, high) {
  const pivot = arr[high]; // choose last element as pivot
  let i = low - 1;         // boundary of the "smaller" region

  for (let j = low; j < high; j++) {
    if (arr[j] < pivot) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]]; // move smaller element left
    }
  }

  // put pivot right after the smaller region
  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  return i + 1;
}

console.log(quickSort([7, 2, 1, 6, 8, 5, 3, 4]));
// [1, 2, 3, 4, 5, 6, 7, 8]
```

---

## The worst case (and the fix)

If the pivot is always the smallest/largest (e.g. last element on an **already-sorted** array), partitions become size 0 and n−1 → **O(n²)**.

**Fixes:**
- **Randomized pivot** — pick a random index and swap it to the end.
- **Median-of-three** — pivot = median of first, middle, last.

```js
// randomized pivot: makes O(n²) astronomically unlikely
const rand = low + Math.floor(Math.random() * (high - low + 1));
[arr[rand], arr[high]] = [arr[high], arr[rand]];
```

---

## Complexity

| Case | Time | Why |
|---|---|---|
| Best | O(n log n) | balanced partitions |
| Average | **O(n log n)** | expected balanced splits |
| Worst | O(n²) | pathological pivots (mitigated by randomization) |
| Space | **O(log n)** | recursion stack only (in-place) |

- **Stable:** ❌ No (partition swaps jump equal elements).
- **In-place:** ✅ Yes.

---

## When to use / avoid

- ✅ General-purpose, in-memory arrays where **average speed** matters and stability doesn't.
- ✅ Interview favorite — also powers **QuickSelect** (Kth largest in O(n) average).
- ❌ When you need guaranteed O(n log n) (use Heap/Merge) or stability (use Merge).

**Next:** [Heap Sort →](./06-heap-sort.md)
