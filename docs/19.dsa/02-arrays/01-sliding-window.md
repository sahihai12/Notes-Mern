---
id: arrays-sliding-window
title: Sliding Window
sidebar_label: "1. Sliding Window"
---

# 🪟 Sliding Window

import ArrayViz from '@site/src/components/dsa-viz/ArrayViz';

> **Definition:** The sliding window technique maintains a contiguous subarray (or substring) between two pointers and slides it forward, reusing computation from the previous step instead of restarting from scratch each time.

**Real-world analogy:** Looking through a train window — as the train moves, part of the view disappears on the left and new scenery appears on the right. You don't close your eyes and reopen them each second; you update what changed.

---

## 🎬 Watch it work

<ArrayViz demo="slidingWindow" />

---

## How it works

1. Set a left pointer `l = 0` and a right pointer `r = 0`.
2. Expand the window by moving `r` to the right, adding `arr[r]` to your running state.
3. If the window violates a constraint, shrink from the left by moving `l` right and removing `arr[l]` from state.
4. At each valid position, record the answer (max length, max sum, etc.).
5. Repeat until `r` reaches the end of the array.

---

## Visual flow

```mermaid
flowchart TD
    Init["l = 0, r = 0, state = empty"] --> Expand["Add arr[r] to state"]
    Expand --> Valid{"Window valid?"}
    Valid -->|Yes| Record["Update answer"]
    Record --> MoveR["r++"]
    MoveR --> Done{"r < n?"}
    Done -->|Yes| Expand
    Done -->|No| End(["Return answer"])
    Valid -->|No| Shrink["Remove arr[l] from state, l++"]
    Shrink --> Valid
```

---

## Easy JavaScript code

```js
// Fixed-size window: maximum sum subarray of size k
function maxSumWindow(arr, k) {
  let windowSum = 0;
  let maxSum = 0;

  // Build the first window of size k
  for (let i = 0; i < k; i++) {
    windowSum += arr[i];
  }
  maxSum = windowSum;

  // Slide: drop the leftmost, add the new rightmost
  for (let r = k; r < arr.length; r++) {
    windowSum += arr[r] - arr[r - k]; // add right, remove left
    maxSum = Math.max(maxSum, windowSum);
  }

  return maxSum;
}

// Variable-size window: longest subarray with sum <= target
function longestSubarraySum(arr, target) {
  let l = 0;
  let windowSum = 0;
  let maxLen = 0;

  for (let r = 0; r < arr.length; r++) {
    windowSum += arr[r]; // expand right

    // shrink from left until the window is valid again
    while (windowSum > target) {
      windowSum -= arr[l];
      l++;
    }

    maxLen = Math.max(maxLen, r - l + 1); // valid window size
  }

  return maxLen;
}

console.log(maxSumWindow([2, 1, 5, 1, 3, 2], 3)); // 9  (5+1+3)
console.log(longestSubarraySum([4, 2, 2, 7, 8, 1, 2, 8, 1, 0], 14)); // 5
```

---

## Dry run — `maxSumWindow([2,1,5,1,3,2], k=3)`

| r | Window | windowSum | maxSum |
|---|---|---|---|
| - | `[2,1,5]` (initial) | 8 | 8 |
| 3 | `[1,5,1]` | 7 | 8 |
| 4 | `[5,1,3]` | 9 | **9** |
| 5 | `[1,3,2]` | 6 | 9 |

---

## Complexity

| Case | Time | Why |
|---|---|---|
| Fixed window | **O(n)** | single pass, O(1) update each step |
| Variable window | **O(n)** | each element enters and leaves at most once |
| Worst | O(n) | both pointers traverse the array once together |

**Space:** O(1) for sum-based windows; O(k) if you store a HashMap for character/element counts.

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Max sum subarray of size k | Fixed window — track running sum, slide by `+arr[r] - arr[r-k]` | Easy |
| Longest subarray with a condition | Variable window — expand right, shrink left when invalid | Medium |
| Longest substring without repeating characters | Sliding window + HashMap — store last-seen index, jump `l` past the duplicate | Medium |

---

## When to use / avoid

- Use when the problem asks for a contiguous subarray/substring satisfying some constraint.
- Use when a brute-force nested loop gives O(n²) and the window state can be updated incrementally.
- Avoid when elements are non-contiguous or order does not matter (consider sorting + two-pointers instead).

**Next:** [Two Pointers →](./02-two-pointers.md)
