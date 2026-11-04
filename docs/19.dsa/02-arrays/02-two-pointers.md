---
id: arrays-two-pointers
title: Two Pointers
sidebar_label: "2. Two Pointers"
---

# 👉 Two Pointers

import ArrayViz from '@site/src/components/dsa-viz/ArrayViz';

> **Definition:** Two Pointers uses two index variables that move through the array — either toward each other from opposite ends, or in the same direction at different speeds — to find pairs or partitions in a single O(n) pass.

**Real-world analogy:** Two people walking a hallway from opposite ends looking for a matching pair of shoes. They keep adjusting who steps forward based on what they see, meeting somewhere in the middle far faster than one person shuffling alone.

---

## 🎬 Watch it work

<ArrayViz demo="twoPointers" />

---

## How it works

**Opposite-ends variant:**
1. Place `l` at index 0, `r` at the last index.
2. Check the pair `(arr[l], arr[r])`. If the condition is met, record and move both inward.
3. If the pair falls short of the target, move `l` right (increase value on a sorted array).
4. If the pair exceeds the target, move `r` left.
5. Stop when `l >= r`.

**Same-direction variant:**
1. Use a slow pointer `s` and a fast pointer `f` starting at 0.
2. `f` scans every element. `s` only advances when a "keep" condition is met.
3. Result: elements up to `s` are the filtered array in-place.

---

## Visual flow

```mermaid
flowchart TD
    Init["l = 0, r = n-1"] --> Check{"arr[l] + arr[r] == target?"}
    Check -->|Equal| Found["Record pair, l++, r--"]
    Check -->|"Sum too small"| MoveL["l++"]
    Check -->|"Sum too large"| MoveR["r--"]
    Found --> Again{"l < r?"}
    MoveL --> Again
    MoveR --> Again
    Again -->|Yes| Check
    Again -->|No| End(["Done"])
```

---

## Easy JavaScript code

```js
// Opposite ends: two sum on a sorted array
function twoSumSorted(arr, target) {
  let l = 0;
  let r = arr.length - 1;

  while (l < r) {
    const sum = arr[l] + arr[r];

    if (sum === target) return [l, r];   // found the pair
    else if (sum < target) l++;          // need a bigger number
    else r--;                            // need a smaller number
  }

  return [];
}

// Same direction: remove duplicates from a sorted array in-place
function removeDuplicates(arr) {
  if (arr.length === 0) return 0;

  let slow = 0; // slow pointer marks the last unique position

  for (let fast = 1; fast < arr.length; fast++) {
    if (arr[fast] !== arr[slow]) {
      slow++;              // advance the boundary
      arr[slow] = arr[fast]; // write the new unique value
    }
    // if arr[fast] is a duplicate, fast just moves on
  }

  return slow + 1; // count of unique elements
}

console.log(twoSumSorted([2, 7, 11, 15], 9)); // [0, 1]
console.log(removeDuplicates([1, 1, 2, 3, 3])); // 3  (arr becomes [1,2,3,...])
```

---

## Dry run — `removeDuplicates([1,1,2,3,3])`

| fast | arr[fast] | arr[slow] | Action | slow |
|---|---|---|---|---|
| 1 | 1 | 1 | duplicate — skip | 0 |
| 2 | 2 | 1 | unique — write | 1 |
| 3 | 3 | 2 | unique — write | 2 |
| 4 | 3 | 3 | duplicate — skip | 2 |

Result: 3 unique elements.

---

## Complexity

| Case | Time | Why |
|---|---|---|
| Best | **O(n)** | single pass with two pointers |
| Average | O(n) | both pointers traverse the array once |
| Worst | O(n) | same — no nested loop |

**Space:** O(1) — pointers only, no extra array needed.

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Two Sum (sorted input) | Opposite ends — move `l` or `r` based on sum vs target | Easy |
| Container with most water | Opposite ends — always move the shorter wall inward | Medium |
| Remove duplicates in-place | Same direction — slow pointer marks last unique, fast scans ahead | Easy |
| Move zeros to end | Same direction — slow marks next non-zero slot, fast finds non-zeros | Easy |
| 3Sum | Fix one element, run two-pointer on the rest; skip duplicates carefully | Medium |

---

## When to use / avoid

- Use on **sorted** arrays when searching for pairs or triplets that sum to a target.
- Use for in-place filtering where you want to compact an array without extra space.
- Avoid when the array is unsorted and sorting would break required indices (use a HashMap instead).

**Next:** [Prefix / Suffix Sum →](./03-prefix-suffix-sum.md)
