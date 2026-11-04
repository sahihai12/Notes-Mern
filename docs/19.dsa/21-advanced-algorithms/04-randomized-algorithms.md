---
id: advalgo-randomized-algorithms
title: Randomized Algorithms
sidebar_label: 4. Randomized Algorithms
---

# 🎲 Randomized Algorithms

> **Definition:** Randomized algorithms introduce deliberate randomness into their logic to achieve simplicity, speed, or both. They are either *Las Vegas* algorithms (always correct, random in runtime) or *Monte Carlo* algorithms (fast, but correct only with high probability). The expected complexity is often far better than the deterministic worst case.

**Real-world analogy:** Rather than reading every candidate's resume in a fixed order, a recruiter picks resumes at random. On average they find a good candidate quickly, and no adversary can craft an input that forces worst-case behaviour.

---

## How it works

1. **Reservoir Sampling** — keep a random sample of size `k` from a stream of unknown length `n`. For each new element `i`, replace a random slot in the reservoir with probability `k/i`. Every element ends up with equal probability `k/n` of being in the final sample.
2. **QuickSelect** — find the `k`-th smallest element in `O(n)` expected time by partitioning around a random pivot, then recursing only on the side that contains rank `k`. Worst case `O(n^2)` but expected `O(n)`.
3. **Skip List** — a probabilistic alternative to balanced BSTs. Each node is promoted to higher layers with probability `1/2`. Expected height is `O(log n)`, giving `O(log n)` expected search, insert, and delete.

---

## Visual flow

```mermaid
flowchart TD
    Stream["Stream of elements"] --> Res{"Reservoir size k full?"}
    Res -->|"No"| Fill["Add element directly"]
    Res -->|"Yes — element i"| Roll["Pick random j in 1..i"]
    Roll --> Replace{"j <= k ?"}
    Replace -->|"Yes"| Swap["Replace reservoir[j] with new element"]
    Replace -->|"No"| Discard["Discard element"]
    Fill --> Next["Next element"]
    Swap --> Next
    Discard --> Next
```

---

## Easy JavaScript code

```js
// Reservoir Sampling — pick k random items from a stream of unknown size
// Every item has equal probability k/n of being chosen
function reservoirSample(stream, k) {
  const reservoir = [];

  for (let i = 0; i < stream.length; i++) {
    if (i < k) {
      // fill the reservoir with the first k elements
      reservoir.push(stream[i]);
    } else {
      // pick a random index in [0, i]
      const j = Math.floor(Math.random() * (i + 1));
      if (j < k) {
        // replace reservoir[j] with the current element
        reservoir[j] = stream[i];
      }
    }
  }

  return reservoir;
}

// Demonstration: sample 3 items from 1..10
const stream = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log(reservoirSample(stream, 3)); // e.g. [7, 2, 9] — random each run

// QuickSelect — find k-th smallest (0-indexed) in expected O(n) time
function quickSelect(arr, k) {
  if (arr.length === 1) return arr[0];

  // random pivot avoids adversarial inputs
  const pivotIdx = Math.floor(Math.random() * arr.length);
  const pivot = arr[pivotIdx];

  const less = arr.filter(x => x < pivot);
  const equal = arr.filter(x => x === pivot);
  const greater = arr.filter(x => x > pivot);

  if (k < less.length) return quickSelect(less, k);
  if (k < less.length + equal.length) return pivot;
  return quickSelect(greater, k - less.length - equal.length);
}

console.log(quickSelect([3, 1, 4, 1, 5, 9, 2, 6], 4)); // 4 (5th smallest, 0-indexed)
```

---

## Complexity

| Algorithm | Expected Time | Worst Time | Space | Notes |
|---|---|---|---|---|
| Reservoir Sampling | `O(n)` | `O(n)` | `O(k)` | Single pass; works on infinite streams |
| QuickSelect (random pivot) | `O(n)` | `O(n^2)` | `O(log n)` | Worst case probability is negligible |
| Skip List — search / insert | `O(log n)` | `O(n)` | `O(n log n)` | Worst case with probability `1/n^c` |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Random pick index (LeetCode 398) | Reservoir sampling with k=1 | Medium |
| Shuffle an array (LeetCode 384) | Fisher-Yates (same idea as reservoir) | Medium |
| Kth largest element (LeetCode 215) | QuickSelect with random pivot | Medium |
| Linked list random node (LeetCode 382) | Reservoir sampling on linked list | Medium |
| Random point in non-overlapping rectangles | Weighted reservoir / alias method | Hard |
| Online median from data stream | Two heaps (deterministic but related) | Hard |

---

## When to use / avoid

- Use reservoir sampling whenever you need a uniform random sample from a stream you cannot store in full.
- Use QuickSelect instead of sorting when you only need the `k`-th smallest element, not the full sorted order.
- Use skip lists as a drop-in for balanced BSTs when you want a simpler, lock-friendly concurrent structure.
- Avoid randomized algorithms when you need a *guaranteed* worst-case bound (use deterministic alternatives like median-of-medians for selection, or a red-black tree for ordered sets).
- Avoid Monte Carlo methods when the cost of a wrong answer is high and you cannot validate the result cheaply.
