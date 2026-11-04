---
id: heap-top-k
title: Top K Problems
sidebar_label: 2. Top K Problems
---

# 🔝 Top K Problems

> **Definition:** "Top-K" problems ask for the K largest, K smallest, K most frequent, or K closest elements from a collection. A heap of exactly size K scans the input in **O(n log K)** — far better than sorting the whole array at O(n log n) when K is small.

**Real-world analogy:** A talent show with millions of audition videos but only 10 finalist slots. Instead of ranking every video, keep a list of the 10 best seen so far. Each new video bumps out the weakest finalist only if it's better — the list stays size 10 the whole time.

---

## How it works

1. **K largest elements:** Maintain a **min-heap** of size K. For each element, push it; if size exceeds K, pop the minimum. The heap always holds the K largest seen so far.
2. **K smallest elements:** Maintain a **max-heap** of size K (negate values to simulate in JS). Pop when size exceeds K. Heap holds K smallest.
3. **K closest points to origin:** Compute `x*x + y*y` as the priority. Use a max-heap of size K; pop when the new distance is smaller than the farthest kept.
4. **Top K frequent:** Count frequencies with a `Map`, then apply a min-heap of size K on `(frequency, word)` pairs.

---

## Visual flow

```mermaid
flowchart TD
    Start["Stream of n elements"] --> Each["For each element e"]
    Each --> Push["Push e into min-heap"]
    Push --> Over{"heap.size > K ?"}
    Over -->|Yes| PopMin["heap.pop() — remove smallest"]
    Over -->|No| Next["Next element"]
    PopMin --> Next
    Next --> End{"All elements done?"}
    End -->|No| Each
    End -->|Yes| Result["Heap contains K largest"]
```

---

## Easy JavaScript code

```js
// K Largest Elements using a size-K min-heap
class MinHeap {
  constructor() { this.h = []; }
  push(v) {
    this.h.push(v);
    let i = this.h.length - 1;
    while (i > 0) {
      const p = Math.floor((i - 1) / 2);
      if (this.h[p] <= this.h[i]) break;
      [this.h[p], this.h[i]] = [this.h[i], this.h[p]];
      i = p;
    }
  }
  pop() {
    if (this.h.length === 1) return this.h.pop();
    const min = this.h[0];
    this.h[0] = this.h.pop();
    let i = 0;
    while (true) {
      let s = i, l = 2*i+1, r = 2*i+2;
      if (l < this.h.length && this.h[l] < this.h[s]) s = l;
      if (r < this.h.length && this.h[r] < this.h[s]) s = r;
      if (s === i) break;
      [this.h[s], this.h[i]] = [this.h[i], this.h[s]];
      i = s;
    }
    return min;
  }
  peek() { return this.h[0]; }
  size() { return this.h.length; }
}

function kLargest(nums, k) {
  const heap = new MinHeap();
  for (const n of nums) {
    heap.push(n);
    if (heap.size() > k) heap.pop(); // evict the smallest
  }
  return heap.h; // the K largest remain
}

console.log(kLargest([3, 1, 5, 12, 2, 11], 3)); // [5, 11, 12] (order varies)
```

---

## Dry run — `kLargest([3,1,5,12,2,11], k=3)`

| Step | Element | Heap (min-heap) | Action |
|---|---|---|---|
| 1 | 3 | `[3]` | push |
| 2 | 1 | `[1, 3]` | push |
| 3 | 5 | `[1, 3, 5]` | push, size = K |
| 4 | 12 | push → `[1,3,5,12]` → pop 1 | `[3, 12, 5]` |
| 5 | 2 | 2 < peek(3) → skip push | `[3, 12, 5]` |
| 6 | 11 | push → pop 3 | `[5, 12, 11]` |

Result: `[5, 12, 11]` — the three largest.

---

## Complexity

| Variant | Time | Space |
|---|---|---|
| K largest / smallest | **O(n log K)** | O(K) |
| K closest to origin | **O(n log K)** | O(K) |
| Top K frequent | **O(n log K)** | O(n + K) |
| Sorting whole array | O(n log n) | O(1)–O(n) |

K `<<` n makes the heap approach significantly faster.

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Kth Largest Element in an Array (LC 215) | Size-K min-heap | Medium |
| K Closest Points to Origin (LC 973) | Max-heap on distance, size K | Medium |
| Top K Frequent Elements (LC 347) | Frequency map + min-heap size K | Medium |
| Top K Frequent Words (LC 692) | Heap with `(freq, word)` pair, lexicographic tie-break | Medium |
| Kth Smallest Element in a Sorted Matrix (LC 378) | Min-heap over matrix rows | Medium |
| Find K Pairs with Smallest Sums (LC 373) | Min-heap of index pairs | Medium |

---

## When to use / avoid

- Use when K is much smaller than n and you need repeated queries or a streaming input.
- Use a **min-heap** to track K largest; use a **max-heap** to track K smallest.
- Avoid if K approaches n — sorting the full array becomes simpler.

**Next:** [Multi-way Merge →](./03-multi-way-merge.md)
