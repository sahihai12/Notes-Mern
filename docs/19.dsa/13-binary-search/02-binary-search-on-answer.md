---
id: bsearch-on-answer
title: Binary Search on Answer
sidebar_label: 2. Binary Search on Answer
---

# ⚖️ Binary Search on Answer

> **Definition:** Instead of searching for a value *in* an array, binary search over a range of possible **answers**. A `feasible(mid)` function checks whether a candidate answer is achievable; the search finds the minimum (or maximum) value for which that check passes.

**Real-world analogy:** You are tuning a water tap — instead of checking every position, you go halfway, feel the temperature, and move left or right. The "array" is the dial range; the "target" is the ideal temperature you are minimising or maximising.

---

## How it works

1. Define the answer range: `lo = minimum possible answer`, `hi = maximum possible answer`.
2. Write a `feasible(mid)` function that returns `true` when `mid` satisfies the constraint.
3. Binary search over `[lo, hi]`: if `feasible(mid)`, record `mid` as a candidate and try smaller (or larger); else move the other way.
4. Return the best recorded candidate.

The key insight: the feasibility function is **monotonic** — once it becomes true, it stays true (or vice versa). That monotonicity is what makes binary search valid.

---

## Visual flow

```mermaid
flowchart TD
    Init["lo = minAnswer, hi = maxAnswer, ans = -1"] --> Loop{"lo <= hi ?"}
    Loop -->|No| Return["return ans"]
    Loop -->|Yes| Mid["mid = lo + ((hi-lo) >> 1)"]
    Mid --> Check{"feasible(mid) ?"}
    Check -->|Yes| Record["ans = mid, hi = mid - 1"]
    Check -->|No| Shrink["lo = mid + 1"]
    Record --> Loop
    Shrink --> Loop
```

---

## Easy JavaScript code

```js
// Problem: Koko eating bananas (LC 875)
// Koko can eat at speed k bananas/hour. Find minimum k to finish all piles in h hours.

function minEatingSpeed(piles, h) {
  // feasibility: can Koko finish all piles at speed k within h hours?
  function feasible(k) {
    let hours = 0;
    for (const pile of piles) {
      hours += Math.ceil(pile / k); // hours needed for this pile
    }
    return hours <= h;
  }

  let lo = 1;                     // slowest possible speed
  let hi = Math.max(...piles);    // fastest needed (eat biggest pile in 1 hour)
  let ans = hi;

  while (lo <= hi) {
    const mid = lo + ((hi - lo) >> 1); // candidate speed

    if (feasible(mid)) {
      ans = mid;       // mid works, try to go slower
      hi = mid - 1;
    } else {
      lo = mid + 1;   // too slow, go faster
    }
  }

  return ans;
}

console.log(minEatingSpeed([3, 6, 7, 11], 8)); // 4
console.log(minEatingSpeed([30, 11, 23, 4, 20], 5)); // 30
```

---

## Dry run — `piles = [3, 6, 7, 11], h = 8`

| lo | hi | mid (speed) | feasible? | ans |
|---|---|---|---|---|
| 1 | 11 | 6 | true (3h total) | 6 |
| 1 | 5 | 3 | false (needs 9h) | 6 |
| 4 | 5 | 4 | true (8h exactly) | 4 |
| 4 | 3 | — | loop ends | **4** |

---

## Complexity

| Case | Time | Why |
|---|---|---|
| Search phase | O(log(maxAns)) | binary search over answer range |
| Each feasibility check | O(n) | scan all piles / packages |
| **Overall** | **O(n log(maxAns))** | combined |
| Space | O(1) | no extra structure |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Koko Eating Bananas (LC 875) | Min speed; feasible = sum of `ceil(pile/k) <= h` | Medium |
| Capacity to Ship Packages (LC 1011) | Min capacity; feasible = simulate days needed | Medium |
| Aggressive Cows (GFG) | Max min-distance; feasible = can place k cows | Hard |
| Book Allocation (GFG) | Min max-pages; feasible = can split into k students | Hard |
| Minimum in Rotated Sorted Array (LC 153) | Binary search on rotation index | Medium |
| Split Array Largest Sum (LC 410) | Min max-subarray sum; same template as book allocation | Hard |
| Find the Smallest Divisor (LC 1283) | Min divisor; feasible = sum of `ceil(num/d) <= threshold` | Medium |

---

## When to use / avoid

- Use when asked for "minimum X such that Y is possible" or "maximum X such that Z holds."
- The answer range must be bounded and the feasibility function must be **monotonic**.
- Avoid when the feasibility function is not monotonic — results will be wrong and hard to debug.

**Next:** [2D Binary Search →](./03-2d-binary-search.md)
