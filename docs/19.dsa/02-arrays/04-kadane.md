---
id: arrays-kadane
title: Kadane's Algorithm
sidebar_label: "4. Kadane's Algorithm"
---

# 📈 Kadane's Algorithm

import ArrayViz from '@site/src/components/dsa-viz/ArrayViz';

> **Definition:** Kadane's algorithm finds the maximum sum contiguous subarray in O(n) time by tracking two values at each index: the best subarray ending exactly here, and the global best seen so far.

**Real-world analogy:** A stock trader who restarts accumulation whenever their running portfolio drops below zero. At each day they decide: "Do I continue holding, or cut losses and start fresh?" The global peak across all those streaks is the answer.

---

## 🎬 Watch it work

<ArrayViz demo="kadane" />

---

## How it works

1. Initialise `currentMax = arr[0]` and `globalMax = arr[0]`.
2. For each element from index 1 onward, decide: extend the previous subarray or start a new one.
   - `currentMax = Math.max(arr[i], currentMax + arr[i])`
3. Update `globalMax = Math.max(globalMax, currentMax)`.
4. Return `globalMax`.

The key insight: if `currentMax` ever goes negative, it can only hurt any future subarray, so discard it and restart at the current element.

---

## Visual flow

```mermaid
flowchart TD
    Init["currentMax = arr[0], globalMax = arr[0]"] --> Loop["For each arr[i] from index 1"]
    Loop --> Decide{"currentMax + arr[i] > arr[i]?"}
    Decide -->|Yes| Extend["currentMax = currentMax + arr[i]"]
    Decide -->|No| Restart["currentMax = arr[i]"]
    Extend --> Update["globalMax = max(globalMax, currentMax)"]
    Restart --> Update
    Update --> More{"More elements?"}
    More -->|Yes| Loop
    More -->|No| End(["Return globalMax"])
```

---

## Easy JavaScript code

```js
function maxSubarraySum(arr) {
  let currentMax = arr[0]; // best sum ending at the current position
  let globalMax = arr[0];  // best sum seen across the whole array

  for (let i = 1; i < arr.length; i++) {
    // Either start fresh at arr[i], or extend the previous subarray
    currentMax = Math.max(arr[i], currentMax + arr[i]);

    // Track the overall best
    globalMax = Math.max(globalMax, currentMax);
  }

  return globalMax;
}

// Bonus: also return the subarray indices
function maxSubarrayWithIndices(arr) {
  let currentMax = arr[0];
  let globalMax = arr[0];
  let start = 0, end = 0, tempStart = 0;

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > currentMax + arr[i]) {
      currentMax = arr[i];
      tempStart = i; // potential new start
    } else {
      currentMax += arr[i];
    }

    if (currentMax > globalMax) {
      globalMax = currentMax;
      start = tempStart;
      end = i;
    }
  }

  return { sum: globalMax, subarray: arr.slice(start, end + 1) };
}

console.log(maxSubarraySum([-2, 1, -3, 4, -1, 2, 1, -5, 4])); // 6
console.log(maxSubarrayWithIndices([-2, 1, -3, 4, -1, 2, 1, -5, 4]));
// { sum: 6, subarray: [4, -1, 2, 1] }
```

---

## Dry run — `[-2, 1, -3, 4, -1, 2, 1, -5, 4]`

| i | arr[i] | currentMax | globalMax |
|---|---|---|---|
| 0 | -2 | -2 | -2 |
| 1 | 1 | 1 | 1 |
| 2 | -3 | -2 | 1 |
| 3 | 4 | **4** | 4 |
| 4 | -1 | 3 | 4 |
| 5 | 2 | 5 | 5 |
| 6 | 1 | **6** | **6** |
| 7 | -5 | 1 | 6 |
| 8 | 4 | 5 | 6 |

---

## Complexity

| Case | Time | Why |
|---|---|---|
| Best | **O(n)** | single linear pass |
| Average | O(n) | same |
| Worst | O(n) | no nested loops |

**Space:** O(1) — only two variables maintained.

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Maximum subarray sum | Classic Kadane — track `currentMax` and `globalMax` in one pass | Easy |
| Maximum subarray product | Track both `currentMax` and `currentMin` (negatives flip sign) | Medium |
| Circular array maximum sum | Run Kadane normally; also try total sum minus the minimum subarray; take the max | Hard |

---

## When to use / avoid

- Use for any "maximum/minimum contiguous subarray" problem — Kadane is the O(n) gold standard.
- Extend to products by tracking both a running max and min (negatives can flip to best).
- Avoid when the subarray does not have to be contiguous — that becomes a different problem (sorting or DP).

**Next:** [Dutch National Flag →](./05-dutch-national-flag.md)
