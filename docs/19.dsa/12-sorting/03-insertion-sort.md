---
id: insertion-sort
title: Insertion Sort
sidebar_label: 3. Insertion Sort
---

import SortVisualizer from '@site/src/components/SortVisualizer';

# 🃏 Insertion Sort

> **Definition:** Insertion Sort builds the sorted array **one element at a time**. It takes the next element (the "key") and inserts it into its correct spot among the already-sorted elements on its left, shifting larger elements one step right.

**Real-world analogy:** Sorting playing cards in your hand. You pick up cards one by one and slide each new card into the right position among the cards you already hold.

---

## 🎬 Watch it sort

<SortVisualizer algorithm="insertion" />

---

## How it works

1. The first element is trivially "sorted".
2. Take the next element as the **key**.
3. Compare it leftward; shift every larger element one slot right.
4. Drop the key into the gap that opens up.
5. Repeat until the whole array is consumed.

**Invariant:** everything to the left of the current index is always sorted.

---

## Visual flow

```mermaid
flowchart TD
    Start(["i = 1"]) --> Key["key = arr[i], j = i-1"]
    Key --> Cmp{"j >= 0 AND arr[j] > key ?"}
    Cmp -->|Yes| Shift["arr[j+1] = arr[j]; j--"] --> Cmp
    Cmp -->|No| Place["arr[j+1] = key"]
    Place --> Adv{"i < n-1 ?"}
    Adv -->|Yes| Start
    Adv -->|No| Done([Sorted ✅])
```

---

## Easy JavaScript code

```js
function insertionSort(arr) {
  const n = arr.length;

  for (let i = 1; i < n; i++) {
    const key = arr[i]; // the element we want to insert
    let j = i - 1;

    // shift everything bigger than key one step to the right
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }

    // drop key into the freed slot
    arr[j + 1] = key;
  }

  return arr;
}

console.log(insertionSort([9, 5, 1, 4, 3])); // [1, 3, 4, 5, 9]
```

---

## Dry run — `[9, 5, 1, 4, 3]`

| Insert | Array state |
|---|---|
| key = 5 | `[5, 9, 1, 4, 3]` |
| key = 1 | `[1, 5, 9, 4, 3]` |
| key = 4 | `[1, 4, 5, 9, 3]` |
| key = 3 | `[1, 3, 4, 5, 9]` ✅ |

---

## Complexity

| Case | Time | Why |
|---|---|---|
| Best (nearly sorted) | **O(n)** | the while-loop barely runs |
| Average | O(n²) | shifts scale with disorder |
| Worst (reverse) | O(n²) | every key shifts all the way left |
| Space | **O(1)** | in-place |

- **Stable:** ✅ Yes (`>` not `>=` keeps equal elements in order).
- **In-place:** ✅ Yes. **Adaptive:** ✅ Yes.

---

## When to use / avoid

- ✅ **Small** arrays and **nearly-sorted** data — genuinely fast here. It's the sort Tim Sort uses on small chunks.
- ✅ Online sorting: works as data streams in.
- ❌ Large, randomly-ordered arrays — the O(n²) shifting dominates.

**Next:** [Merge Sort →](./04-merge-sort.md)
