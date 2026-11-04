---
id: bsearch-1d
title: 1D Binary Search
sidebar_label: 1. 1D Binary Search
---

# 🎯 1D Binary Search

import ArrayViz from '@site/src/components/dsa-viz/ArrayViz';

> **Definition:** Given a **sorted array**, find a target (or the leftmost/rightmost position that satisfies a condition) by repeatedly halving the search window using two pointers `lo` and `hi`.

**Real-world analogy:** Looking up a word in a dictionary — you open to the middle, decide whether the word is in the left or right half, and throw away the other half. Repeat until found.

---

## 🎬 Watch it work

<ArrayViz demo="binarySearch" />

---

## How it works

1. Set `lo = 0`, `hi = arr.length - 1`.
2. While `lo <= hi`, compute `mid = lo + ((hi - lo) >> 1)`.
3. If `arr[mid] === target`, return `mid`.
4. If `arr[mid] < target`, the answer is in the right half — set `lo = mid + 1`.
5. Otherwise the answer is in the left half — set `hi = mid - 1`.
6. If the loop ends without a match, return `-1`.

**Lower bound** (first index where `arr[i] >= target`): keep going left even on a match (`hi = mid - 1`), return `lo`.
**Upper bound** (first index where `arr[i] > target`): keep going right on equality (`lo = mid + 1`), return `lo`.

---

## Visual flow

```mermaid
flowchart TD
    Init["lo=0, hi=n-1"] --> Loop{"lo <= hi ?"}
    Loop -->|No| NotFound["return -1"]
    Loop -->|Yes| Mid["mid = lo + ((hi-lo) >> 1)"]
    Mid --> Cmp{"arr[mid] vs target"}
    Cmp -->|"Equal"| Found["return mid"]
    Cmp -->|"arr[mid] < target"| Right["lo = mid + 1"]
    Cmp -->|"arr[mid] > target"| Left["hi = mid - 1"]
    Right --> Loop
    Left --> Loop
```

---

## Easy JavaScript code

```js
// Classic binary search — returns index or -1
function binarySearch(arr, target) {
  let lo = 0, hi = arr.length - 1;

  while (lo <= hi) {
    const mid = lo + ((hi - lo) >> 1); // safe mid, no overflow

    if (arr[mid] === target) return mid;
    if (arr[mid] < target)  lo = mid + 1; // target is to the right
    else                    hi = mid - 1; // target is to the left
  }

  return -1; // not found
}

// Lower bound — first index where arr[i] >= target
function lowerBound(arr, target) {
  let lo = 0, hi = arr.length; // hi is exclusive

  while (lo < hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (arr[mid] < target) lo = mid + 1;
    else                   hi = mid;     // keep mid as candidate, narrow left
  }

  return lo; // lo === hi at exit
}

// Upper bound — first index where arr[i] > target
function upperBound(arr, target) {
  let lo = 0, hi = arr.length;

  while (lo < hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (arr[mid] <= target) lo = mid + 1; // move past equal elements
    else                    hi = mid;
  }

  return lo;
}

const arr = [1, 2, 4, 4, 5, 7, 9];
console.log(binarySearch(arr, 4));  // 2 (one valid index)
console.log(lowerBound(arr, 4));    // 2 (first 4)
console.log(upperBound(arr, 4));    // 4 (first element > 4, i.e. 5)
```

---

## Dry run — `binarySearch([1, 2, 4, 4, 5, 7, 9], 5)`

| Step | lo | hi | mid | arr[mid] | Decision |
|---|---|---|---|---|---|
| 1 | 0 | 6 | 3 | 4 | 4 < 5 → lo = 4 |
| 2 | 4 | 6 | 5 | 7 | 7 > 5 → hi = 4 |
| 3 | 4 | 4 | 4 | 5 | **Found at index 4** |

---

## Complexity

| Case | Time | Why |
|---|---|---|
| Best | O(1) | target is at mid on first try |
| Average / Worst | **O(log n)** | halve the space each step |
| Space | **O(1)** | two pointers only |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Binary Search (LC 704) | Classic `lo`/`hi` template | Easy |
| First Bad Version (LC 278) | Lower bound on boolean predicate | Easy |
| Find First and Last Position (LC 34) | Lower bound + upper bound - 1 | Medium |
| Search in Rotated Sorted Array (LC 33) | Detect sorted half, pick correct side | Medium |
| Find Peak Element (LC 162) | `arr[mid] < arr[mid+1]` → peak is right | Medium |
| Search in Rotated Array II (LC 81) | Handle duplicates with `lo++` | Medium |
| Find Minimum in Rotated Sorted Array (LC 153) | Lower bound on the rotation pivot | Medium |

---

## When to use / avoid

- Use when the input array is **sorted** (or can be abstracted as a monotonic function).
- Use lower/upper bound templates whenever you need the **first or last** occurrence of a value.
- Avoid when the data is unsorted and you cannot afford to sort it first — use a hash map for O(1) lookup instead.

**Next:** [Binary Search on Answer →](./02-binary-search-on-answer.md)
