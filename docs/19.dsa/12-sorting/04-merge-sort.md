---
id: merge-sort
title: Merge Sort
sidebar_label: 4. Merge Sort
---

import SortVisualizer from '@site/src/components/SortVisualizer';

# 🔀 Merge Sort

> **Definition:** Merge Sort is a **divide-and-conquer** algorithm. It splits the array into two halves, recursively sorts each half, and then **merges** the two sorted halves back into one sorted array.

**Real-world analogy:** Merging two already-sorted stacks of exam papers. You compare the top paper of each stack and take the smaller one, over and over, until both stacks are combined in order.

---

## 🎬 Watch it sort

<SortVisualizer algorithm="merge" />

---

## How it works

1. **Divide:** cut the array in half until each piece has 1 element (a size-1 array is sorted by definition).
2. **Conquer:** recursively sort the left and right halves.
3. **Combine (merge):** walk two sorted halves with two pointers, always taking the smaller front element.

---

## Visual flow

```mermaid
flowchart TD
    A["[38, 27, 43, 3, 9, 82, 10]"] --> B["[38, 27, 43, 3]"]
    A --> C["[9, 82, 10]"]
    B --> D["[38, 27]"]
    B --> E["[43, 3]"]
    C --> F["[9, 82]"]
    C --> G["[10]"]
    D --> H["merge → [27, 38]"]
    E --> I["merge → [3, 43]"]
    F --> J["merge → [9, 82]"]
    H --> K["merge → [3, 27, 38, 43]"]
    I --> K
    J --> L["merge → [9, 10, 82]"]
    G --> L
    K --> M["merge → [3, 9, 10, 27, 38, 43, 82] ✅"]
    L --> M
```

---

## Easy JavaScript code

```js
function mergeSort(arr) {
  // base case: 0 or 1 element is already sorted
  if (arr.length <= 1) return arr;

  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));  // sort left half
  const right = mergeSort(arr.slice(mid));    // sort right half

  return merge(left, right);
}

function merge(left, right) {
  const result = [];
  let i = 0, j = 0;

  // pick the smaller front element until one side is empty
  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) {
      result.push(left[i++]); // <= keeps it STABLE
    } else {
      result.push(right[j++]);
    }
  }

  // one side is empty; append whatever remains
  return result.concat(left.slice(i)).concat(right.slice(j));
}

console.log(mergeSort([38, 27, 43, 3, 9, 82, 10]));
// [3, 9, 10, 27, 38, 43, 82]
```

---

## Complexity

| Case | Time | Why |
|---|---|---|
| Best | **O(n log n)** | log n levels of splitting |
| Average | **O(n log n)** | each level does O(n) merging |
| Worst | **O(n log n)** | guaranteed — no bad inputs |
| Space | **O(n)** | needs a temporary array to merge |

- **Stable:** ✅ Yes (thanks to `<=` in merge).
- **In-place:** ❌ No (standard version). The recursion also uses O(log n) stack.

---

## When to use / avoid

- ✅ You need a **guaranteed** O(n log n) and **stability** (e.g. sorting objects by a secondary key).
- ✅ **Linked lists** — merging needs no random access, so it's the natural choice (and becomes O(1) extra space).
- ✅ **External sorting** of data too big for RAM (merge sorted chunks from disk).
- ❌ Memory-tight, array-only workloads — the O(n) buffer hurts; prefer Quick or Heap.

**Next:** [Quick Sort →](./05-quick-sort.md)
