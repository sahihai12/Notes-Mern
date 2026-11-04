---
id: cycle-sort
title: Cycle Sort
sidebar_label: 11. Cycle Sort
---

import SortVisualizer from '@site/src/components/SortVisualizer';

# 🔁 Cycle Sort

> **Definition:** Cycle Sort is an in-place, unstable sort that is **optimal in the number of memory writes**. For each element it computes exactly where that element belongs (by counting how many items are smaller) and places it there directly, forming "cycles" of rotations. Every element is written to memory at most once.

**Real-world analogy:** Everyone in a room already has a numbered seat. Instead of shuffling around, each person walks *directly* to their assigned seat, bumping whoever's there to *their* correct seat, forming a chain until the cycle closes.

---

## Why it exists

Most sorts move elements many times. Cycle Sort minimizes **writes** — priceless when writing is expensive or wears out hardware (**EEPROM / flash memory**, where each cell has a limited write lifetime).

---

## 🎬 Watch it sort

<SortVisualizer algorithm="cycle" />

---

## How it works

1. Take the element at the current start position (`cycleStart`).
2. Count how many elements are smaller than it → that count is its correct index `pos`.
3. Write it there, and take whatever was displaced as the new "item".
4. Keep placing displaced items until the cycle returns to `cycleStart`.
5. Advance `cycleStart` and repeat.

---

## Visual flow

```mermaid
flowchart TD
    A["Pick item at cycleStart"] --> B["Count smaller elements → target pos"]
    B --> C{"pos == cycleStart?"}
    C -->|Yes| N["Already placed → next cycle"]
    C -->|No| D["Place item at pos, grab displaced item"]
    D --> E{"Back to cycleStart?"}
    E -->|No| B
    E -->|Yes| N
    N --> F([All cycles done ✅])
```

---

## Easy JavaScript code

```js
function cycleSort(arr) {
  const n = arr.length;

  for (let cycleStart = 0; cycleStart < n - 1; cycleStart++) {
    let item = arr[cycleStart];

    // find where `item` belongs by counting smaller elements
    let pos = cycleStart;
    for (let i = cycleStart + 1; i < n; i++) {
      if (arr[i] < item) pos++;
    }

    // already in the right place → nothing to do
    if (pos === cycleStart) continue;

    // skip over duplicates of item
    while (item === arr[pos]) pos++;
    [arr[pos], item] = [item, arr[pos]]; // place item, pick up displaced

    // rotate the rest of the cycle
    while (pos !== cycleStart) {
      pos = cycleStart;
      for (let i = cycleStart + 1; i < n; i++) {
        if (arr[i] < item) pos++;
      }
      while (item === arr[pos]) pos++;
      [arr[pos], item] = [item, arr[pos]];
    }
  }

  return arr;
}

console.log(cycleSort([20, 40, 50, 10, 30]));
// [10, 20, 30, 40, 50]
```

---

## Complexity

| Case | Time | Why |
|---|---|---|
| All cases | **O(n²)** | counting smaller elements for every item |
| **Writes** | **O(n)** | ⭐ each element written at most once |
| Space | **O(1)** | in-place |

- **Stable:** ❌ No.
- **In-place:** ✅ Yes.

---

## When to use / avoid

- ✅ When **minimizing writes** is the priority — flash memory, EEPROM, or any write-limited medium.
- ✅ Interview trivia: "which sort does the fewest memory writes?" → Cycle Sort.
- ❌ General speed — the O(n²) comparisons make it slow for large data.

**Next:** [Tim Sort →](./12-tim-sort.md)
