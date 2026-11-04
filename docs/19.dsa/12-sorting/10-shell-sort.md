---
id: shell-sort
title: Shell Sort
sidebar_label: 10. Shell Sort
---

import SortVisualizer from '@site/src/components/SortVisualizer';

# 🐚 Shell Sort

> **Definition:** Shell Sort is a generalization of Insertion Sort that first sorts elements far apart (using a **gap**), then progressively reduces the gap until it becomes 1 (a final ordinary insertion sort). Comparing distant elements early moves items closer to their final place in big jumps, so the final pass has very little work to do.

**Real-world analogy:** Tidying a long bookshelf. Instead of nudging each book one slot at a time, you first swap books that are 4 shelves apart, then 2 apart, then 1 apart — big messes get fixed in a few large moves before the fine-tuning.

---

## 🎬 Watch it sort

<SortVisualizer algorithm="shell" />

---

## How it works

1. Pick a **gap sequence** (classic: `n/2, n/4, …, 1`).
2. For the current gap, do an **insertion sort** but comparing elements `gap` apart instead of adjacent.
3. Halve the gap and repeat.
4. When gap = 1, it's a normal insertion sort — but the array is already almost sorted, so it's fast.

---

## Visual flow

```mermaid
flowchart TD
    A["Array of n elements"] --> G1["gap = n/2 → gap-insertion sort"]
    G1 --> G2["gap = n/4 → gap-insertion sort"]
    G2 --> G3["... halve the gap ..."]
    G3 --> G4["gap = 1 → final insertion sort"]
    G4 --> D["Sorted ✅ (final pass barely moves anything)"]
```

---

## Easy JavaScript code

```js
function shellSort(arr) {
  const n = arr.length;

  // start with a big gap, then shrink it
  for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {

    // do a gapped insertion sort for this gap size
    for (let i = gap; i < n; i++) {
      const temp = arr[i];
      let j = i;

      // shift earlier gap-sorted elements up until the spot for temp is found
      while (j >= gap && arr[j - gap] > temp) {
        arr[j] = arr[j - gap];
        j -= gap;
      }

      arr[j] = temp;
    }
  }

  return arr;
}

console.log(shellSort([23, 12, 1, 8, 34, 54, 2, 3]));
// [1, 2, 3, 8, 12, 23, 34, 54]
```

---

## Complexity

| Case | Time | Note |
|---|---|---|
| Best | O(n log n) | already-ordered-ish input |
| Average | ~O(n^1.25) | depends heavily on gap sequence |
| Worst | O(n²) | with the simple n/2 sequence |
| Space | **O(1)** | in-place |

> Better gap sequences (Hibbard, Sedgewick, Knuth `3k+1`) improve the worst case to about **O(n^1.3–n^1.5)**.

- **Stable:** ❌ No (distant swaps break stability).
- **In-place:** ✅ Yes.

---

## When to use / avoid

- ✅ Medium-sized arrays where you want **better-than-insertion** speed with **zero extra memory** and simple code (embedded systems, no-recursion environments).
- ❌ When you need stability or guaranteed O(n log n).

**Next:** [Cycle Sort →](./11-cycle-sort.md)
