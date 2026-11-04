---
id: bucket-sort
title: Bucket Sort
sidebar_label: 9. Bucket Sort
---

import SortVisualizer from '@site/src/components/SortVisualizer';

# 🪣 Bucket Sort

> **Definition:** Bucket Sort distributes elements into a number of **buckets** (sub-ranges), sorts each bucket individually (often with Insertion Sort), and then concatenates the buckets in order. It shines when the input is **uniformly distributed** over a known range.

**Real-world analogy:** Sorting coins by dropping them into labeled trays — pennies, nickels, dimes — then arranging each tray internally and stacking the trays in order.

---

## 🎬 Watch it sort

<SortVisualizer algorithm="bucket" />

---

## How it works

1. Create `k` empty buckets covering equal sub-ranges of the data.
2. **Scatter:** put each element into the bucket for its range.
3. **Sort** each bucket individually (Insertion Sort is common — buckets are small).
4. **Gather:** walk the buckets in order and concatenate.

---

## Visual flow

```mermaid
flowchart TD
    A["Input: [0.42, 0.32, 0.75, 0.12, 0.78, 0.35]"] --> B{Scatter into buckets}
    B --> B0["Bucket 0.0–0.2: [0.12]"]
    B --> B1["Bucket 0.3–0.4: [0.32, 0.35]"]
    B --> B2["Bucket 0.4–0.5: [0.42]"]
    B --> B3["Bucket 0.7–0.8: [0.75, 0.78]"]
    B0 --> C["Sort each bucket"]
    B1 --> C
    B2 --> C
    B3 --> C
    C --> D["Gather → [0.12, 0.32, 0.35, 0.42, 0.75, 0.78] ✅"]
```

---

## Easy JavaScript code (for floats in [0, 1))

```js
function bucketSort(arr, bucketCount = 5) {
  if (arr.length === 0) return arr;

  // 1) create empty buckets
  const buckets = Array.from({ length: bucketCount }, () => []);

  // 2) scatter: index = value * bucketCount
  for (const num of arr) {
    const idx = Math.min(Math.floor(num * bucketCount), bucketCount - 1);
    buckets[idx].push(num);
  }

  // 3) sort each bucket (tiny → any sort works; using built-in here)
  for (const bucket of buckets) {
    bucket.sort((a, b) => a - b);
  }

  // 4) gather: flatten buckets in order
  return [].concat(...buckets);
}

console.log(bucketSort([0.42, 0.32, 0.75, 0.12, 0.78, 0.35]));
// [0.12, 0.32, 0.35, 0.42, 0.75, 0.78]
```

---

## Complexity

| Case | Time | Why |
|---|---|---|
| Best / Average | **O(n + k)** | elements spread evenly, tiny buckets |
| Worst | O(n²) | everything lands in one bucket |
| Space | **O(n + k)** | the buckets |

- **Stable:** ✅ Yes (if the per-bucket sort is stable).
- **In-place:** ❌ No.

---

## When to use / avoid

- ✅ Data **uniformly distributed** over a known range (sensor readings, normalized floats, percentages).
- ❌ Skewed / clustered data — one giant bucket degrades it to O(n²). Choosing a good bucket count and distribution is the whole game.

**Next:** [Shell Sort →](./10-shell-sort.md)
