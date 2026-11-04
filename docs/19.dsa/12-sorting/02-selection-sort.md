---
id: selection-sort
title: Selection Sort
sidebar_label: 2. Selection Sort
---

import SortVisualizer from '@site/src/components/SortVisualizer';

# 🎯 Selection Sort

> **Definition:** Selection Sort divides the array into a **sorted part** (left) and an **unsorted part** (right). On every pass it *selects* the minimum element from the unsorted part and swaps it into the next sorted position.

**Real-world analogy:** Picking players for a team by height — you scan everyone, pick the shortest, place them first, then scan the rest for the next shortest, and so on.

---

## 🎬 Watch it sort

<SortVisualizer algorithm="selection" />

---

## How it works

1. Start with the whole array as "unsorted".
2. Find the **index of the minimum** value in the unsorted region.
3. Swap that minimum with the first unsorted element.
4. The sorted region grows by one; repeat for the rest.

Key property: it performs **at most n − 1 swaps** — the fewest of any simple sort.

---

## Visual flow

```mermaid
flowchart TD
    Start([i = 0]) --> Min[min = i]
    Min --> Scan{"Scan j from i+1..n-1"}
    Scan -->|"arr[j] < arr[min]"| Update[min = j] --> Scan
    Scan -->|scan done| Swap["Swap arr[i] ↔ arr[min]"]
    Swap --> Adv{i < n-1 ?}
    Adv -->|Yes| Start
    Adv -->|No| Done([Sorted ✅])
```

---

## Easy JavaScript code

```js
function selectionSort(arr) {
  const n = arr.length;

  for (let i = 0; i < n - 1; i++) {
    let minIndex = i; // assume current position holds the minimum

    // find the smallest element in the unsorted part
    for (let j = i + 1; j < n; j++) {
      if (arr[j] < arr[minIndex]) {
        minIndex = j;
      }
    }

    // put the smallest found element at position i
    if (minIndex !== i) {
      [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
    }
  }

  return arr;
}

console.log(selectionSort([64, 25, 12, 22, 11])); // [11, 12, 22, 25, 64]
```

---

## Dry run — `[64, 25, 12, 22, 11]`

| Pass | Min found | Array after swap |
|---|---|---|
| 1 | 11 | `[11, 25, 12, 22, 64]` |
| 2 | 12 | `[11, 12, 25, 22, 64]` |
| 3 | 22 | `[11, 12, 22, 25, 64]` |
| 4 | 25 | `[11, 12, 22, 25, 64]` ✅ |

---

## Complexity

| Case | Time | Why |
|---|---|---|
| Best | O(n²) | it *always* scans the full unsorted region |
| Average | O(n²) | nested loops |
| Worst | O(n²) | same — not adaptive |
| Space | **O(1)** | in-place |

- **Stable:** ❌ No — a long-distance swap can jump an equal element past another. (A linked-list variant can be made stable.)
- **In-place:** ✅ Yes.

---

## When to use / avoid

- ✅ When **writes are expensive** (e.g. flash memory) — it does the fewest swaps.
- ❌ When you need speed or stability — Insertion Sort is usually better and stable.

**Next:** [Insertion Sort →](./03-insertion-sort.md)
