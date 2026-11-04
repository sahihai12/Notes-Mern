---
id: arrays-dutch-national-flag
title: Dutch National Flag
sidebar_label: "5. Dutch National Flag"
---

# 🇳🇱 Dutch National Flag

import ArrayViz from '@site/src/components/dsa-viz/ArrayViz';

> **Definition:** The Dutch National Flag algorithm (Dijkstra) partitions an array into three groups — less than, equal to, and greater than a pivot — in a single O(n) pass using three pointers and O(1) space.

**Real-world analogy:** Sorting a pile of red, white, and blue cards by hand — you use three zones on the table (low, mid, high) and slide each card into place one at a time without making a second pass through the pile.

---

## 🎬 Watch it work

<ArrayViz demo="dutchFlag" />

---

## How it works

1. Set three pointers: `low = 0` (left boundary), `mid = 0` (current element), `high = n-1` (right boundary).
2. While `mid <= high`:
   - If `arr[mid] == 0`: swap `arr[low]` with `arr[mid]`, advance both `low` and `mid`.
   - If `arr[mid] == 1`: it is already in the middle zone, just advance `mid`.
   - If `arr[mid] == 2`: swap `arr[mid]` with `arr[high]`, decrement `high` (do **not** advance `mid` — the swapped-in element has not been inspected yet).

---

## Visual flow

```mermaid
flowchart TD
    Init["low=0, mid=0, high=n-1"] --> Check{"mid <= high?"}
    Check -->|No| End(["Done — array partitioned"])
    Check -->|Yes| Val{"arr[mid] value?"}
    Val -->|0| SwapLow["Swap arr[low] and arr[mid], low++, mid++"]
    Val -->|1| KeepMid["mid++ only"]
    Val -->|2| SwapHigh["Swap arr[mid] and arr[high], high--"]
    SwapLow --> Check
    KeepMid --> Check
    SwapHigh --> Check
```

---

## Easy JavaScript code

```js
function sortColors(arr) {
  let low = 0;             // everything before low is 0
  let mid = 0;             // everything before mid is processed
  let high = arr.length - 1; // everything after high is 2

  while (mid <= high) {
    if (arr[mid] === 0) {
      // 0 belongs at the front — swap with low region
      [arr[low], arr[mid]] = [arr[mid], arr[low]];
      low++;
      mid++; // arr[low] was already vetted (it was 0 or 1)
    } else if (arr[mid] === 1) {
      // 1 is already in the correct middle zone
      mid++;
    } else {
      // 2 belongs at the back — swap with high region
      [arr[mid], arr[high]] = [arr[high], arr[mid]];
      high--; // do NOT mid++ — swapped element needs inspection
    }
  }

  return arr;
}

console.log(sortColors([2, 0, 2, 1, 1, 0])); // [0, 0, 1, 1, 2, 2]
console.log(sortColors([2, 0, 1]));           // [0, 1, 2]
```

---

## Dry run — `[2, 0, 2, 1, 1, 0]`

| Step | low | mid | high | arr |
|---|---|---|---|---|
| Start | 0 | 0 | 5 | `[2,0,2,1,1,0]` |
| arr[0]=2 → swap(0,5), high-- | 0 | 0 | 4 | `[0,0,2,1,1,2]` |
| arr[0]=0 → swap(0,0), low++, mid++ | 1 | 1 | 4 | `[0,0,2,1,1,2]` |
| arr[1]=0 → swap(1,1), low++, mid++ | 2 | 2 | 4 | `[0,0,2,1,1,2]` |
| arr[2]=2 → swap(2,4), high-- | 2 | 2 | 3 | `[0,0,1,1,2,2]` |
| arr[2]=1 → mid++ | 2 | 3 | 3 | `[0,0,1,1,2,2]` |
| arr[3]=1 → mid++ | 2 | 4 | 3 | `[0,0,1,1,2,2]` |
| mid > high — done | - | - | - | `[0,0,1,1,2,2]` ✅ |

---

## Complexity

| Case | Time | Why |
|---|---|---|
| Best | **O(n)** | single pass, three pointers |
| Average | O(n) | same |
| Worst | O(n) | `mid` only advances or `high` decreases — at most n steps |

**Space:** O(1) — purely in-place, no auxiliary structure.

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Sort 0s, 1s, 2s (3-way partition) | Classic Dutch flag — low/mid/high pointers, single pass | Easy |
| Quicksort partition logic | Same 3-pointer idea with a chosen pivot value instead of fixed 0/1/2 | Medium |

---

## When to use / avoid

- Use whenever you need to partition an array into exactly three groups in O(n) without counting sort.
- Use as the partition step inside a 3-way Quicksort for inputs with many duplicates.
- Avoid when there are more than three groups — generalise to a counting sort or multi-pass approach instead.

**Next:** [Merge Intervals →](./06-merge-intervals.md)
