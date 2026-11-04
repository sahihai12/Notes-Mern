---
id: bubble-sort
title: Bubble Sort
sidebar_label: 1. Bubble Sort
---

import SortVisualizer from '@site/src/components/SortVisualizer';

# 🫧 Bubble Sort

> **Definition:** Bubble Sort repeatedly steps through the list, compares **each adjacent pair**, and swaps them if they are in the wrong order. After each full pass, the largest remaining element "bubbles up" to its correct position at the end.

**Real-world analogy:** Bubbles of air in water — the biggest bubble rises to the top first. On every pass, the next-biggest value floats to the right.

---

## 🎬 Watch it sort

<SortVisualizer algorithm="bubble" />

---

## How it works

1. Compare the first two elements. If left > right, swap.
2. Move one step right and repeat for every adjacent pair.
3. After pass 1, the **largest** element is parked at the far right.
4. Repeat for the rest of the array (one fewer element each pass).
5. If a full pass makes **no swaps**, the array is already sorted → stop early.

---

## Visual flow

```mermaid
flowchart TD
    Start([Start pass]) --> Cmp{"arr[j] > arr[j+1] ?"}
    Cmp -->|Yes| Swap[Swap them] --> Next
    Cmp -->|No| Next[Move j → j+1]
    Next --> Done{End of pass?}
    Done -->|No| Cmp
    Done -->|Yes| Check{Any swaps this pass?}
    Check -->|Yes| Start
    Check -->|No| Sorted([Array sorted ✅])
```

---

## Easy JavaScript code

```js
function bubbleSort(arr) {
  const n = arr.length;

  for (let i = 0; i < n - 1; i++) {
    let swapped = false; // optimization: detect an already-sorted array

    // last i elements are already in place, so stop earlier each pass
    for (let j = 0; j < n - 1 - i; j++) {
      if (arr[j] > arr[j + 1]) {
        // swap using destructuring
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swapped = true;
      }
    }

    if (!swapped) break; // no swaps → already sorted, exit early
  }

  return arr;
}

console.log(bubbleSort([5, 1, 4, 2, 8])); // [1, 2, 4, 5, 8]
```

---

## Dry run — `[5, 1, 4, 2, 8]`

| Pass | Array after pass | Bubbled to place |
|---|---|---|
| 1 | `[1, 4, 2, 5, 8]` | **8** |
| 2 | `[1, 2, 4, 5, 8]` | **5** |
| 3 | `[1, 2, 4, 5, 8]` | no swaps → **stop** ✅ |

---

## Complexity

| Case | Time | Why |
|---|---|---|
| Best (already sorted) | **O(n)** | one clean pass, `swapped` stays false |
| Average | O(n²) | nested loops |
| Worst (reverse sorted) | O(n²) | every pair swaps |
| Space | **O(1)** | in-place |

- **Stable:** ✅ Yes (equal elements never jump past each other).
- **In-place:** ✅ Yes.

---

## When to use / avoid

- ✅ Teaching the *idea* of comparison sorting; tiny or almost-sorted arrays.
- ❌ Anything real — it is the slowest practical sort. Prefer Insertion Sort even for small inputs.

**Next:** [Selection Sort →](./02-selection-sort.md)
