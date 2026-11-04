---
id: heap-running-statistics
title: Running Statistics
sidebar_label: 5. Running Statistics
---

# 📊 Running Statistics

> **Definition:** Running (or streaming) statistics maintain a summary — typically the **median** — over a sequence of numbers as they arrive one-by-one, without storing the full history. The two-heap trick splits the stream into a **lower half (max-heap)** and an **upper half (min-heap)**, keeping them balanced so the median is always readable at the tops in **O(1)**, with each insertion costing **O(log n)**.

**Real-world analogy:** Two stacks of numbered exam papers — the left stack is sorted descending (highest on top), the right stack ascending (lowest on top). The median always sits at the top of one or both stacks. Whenever a new paper arrives, it goes to the correct stack, and you rebalance if one stack grows more than one paper taller than the other.

---

## How it works

1. Maintain two heaps: `lo` (max-heap of the lower half) and `hi` (min-heap of the upper half).
2. **Add number n:**
   - If `n <= lo.peek()` (or `lo` is empty), push to `lo`; otherwise push to `hi`.
   - **Balance:** if `lo.size() > hi.size() + 1`, move `lo.pop()` to `hi`; if `hi.size() > lo.size()`, move `hi.pop()` to `lo`.
3. **Get median:**
   - If `lo.size() > hi.size()`: median is `lo.peek()`.
   - If sizes are equal: median is `(lo.peek() + hi.peek()) / 2`.

---

## Visual flow

```mermaid
flowchart TD
    Add["addNum(n)"] --> Route{"n <= lo.peek() ?"}
    Route -->|Yes| PushLo["lo.push(n)"]
    Route -->|No| PushHi["hi.push(n)"]
    PushLo --> Bal{"lo.size > hi.size + 1 ?"}
    PushHi --> Bal2{"hi.size > lo.size ?"}
    Bal -->|Yes| MoveLH["hi.push(lo.pop())"]
    Bal2 -->|Yes| MoveHL["lo.push(hi.pop())"]
    MoveLH --> Done["Done"]
    MoveHL --> Done
    Bal -->|No| Done
    Bal2 -->|No| Done
    Done --> Med["findMedian: lo.peek or average"]
```

---

## Easy JavaScript code

```js
// Median of Stream — two-heap approach
// lo = max-heap (lower half), hi = min-heap (upper half)
class MedianFinder {
  constructor() {
    this.lo = new MaxHeap(); // lower half, root = max of lower
    this.hi = new MinHeap(); // upper half, root = min of upper
  }

  addNum(n) {
    // route to correct half
    if (this.lo.size() === 0 || n <= this.lo.peek()) {
      this.lo.push(n);
    } else {
      this.hi.push(n);
    }
    // rebalance: lo can have at most 1 more than hi
    if (this.lo.size() > this.hi.size() + 1) {
      this.hi.push(this.lo.pop());
    } else if (this.hi.size() > this.lo.size()) {
      this.lo.push(this.hi.pop());
    }
  }

  findMedian() {
    if (this.lo.size() > this.hi.size()) return this.lo.peek();
    return (this.lo.peek() + this.hi.peek()) / 2;
  }
}

// MinHeap (same as core — 30-line class)
class MinHeap {
  constructor() { this.h = []; }
  peek() { return this.h[0]; }
  size() { return this.h.length; }
  push(v) {
    this.h.push(v); let i = this.h.length - 1;
    while (i > 0) { const p = Math.floor((i-1)/2); if (this.h[p] <= this.h[i]) break; [this.h[p], this.h[i]] = [this.h[i], this.h[p]]; i = p; }
  }
  pop() {
    if (this.h.length === 1) return this.h.pop();
    const m = this.h[0]; this.h[0] = this.h.pop(); let i = 0;
    while (true) { let s=i,l=2*i+1,r=2*i+2; if(l<this.h.length&&this.h[l]<this.h[s])s=l; if(r<this.h.length&&this.h[r]<this.h[s])s=r; if(s===i)break; [this.h[s],this.h[i]]=[this.h[i],this.h[s]]; i=s; }
    return m;
  }
}

// MaxHeap: negate values to use MinHeap as MaxHeap
class MaxHeap {
  constructor() { this.mh = new MinHeap(); }
  push(v) { this.mh.push(-v); }
  pop()  { return -this.mh.pop(); }
  peek() { return -this.mh.peek(); }
  size() { return this.mh.size(); }
}

// demo
const mf = new MedianFinder();
mf.addNum(1); mf.addNum(2);
console.log(mf.findMedian()); // 1.5
mf.addNum(3);
console.log(mf.findMedian()); // 2
```

---

## Dry run — add `[1, 2, 3]`

| Step | lo (max-heap) | hi (min-heap) | Median |
|---|---|---|---|
| add 1 | `[1]` | `[]` | 1 |
| add 2 | `[1]` | `[2]` | (1+2)/2 = **1.5** |
| add 3 | `[2, 1]` | `[3]` | lo.peek = **2** |

---

## Complexity

| Operation | Time | Space |
|---|---|---|
| `addNum` | **O(log n)** | O(n) total |
| `findMedian` | **O(1)** | — |
| Sliding window median (LC 480) | **O(n log k)** | O(k) |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Find Median from Data Stream (LC 295) | Two complementary heaps | Hard |
| Sliding Window Median (LC 480) | Two heaps + lazy deletion map | Hard |
| IPO (LC 502) | Max-heap of profits after unlocking with capital | Hard |
| Find Right Interval (LC 436) | Min-heap of start times per query | Medium |
| Minimum Cost to Connect Sticks (LC 1167) | Min-heap, always merge two smallest | Medium |
| Reduce Array Size to The Half (LC 1338) | Frequency max-heap | Medium |

---

## When to use / avoid

- Use the two-heap pattern whenever you need the **median** of a growing or sliding dataset in O(1) query time.
- Use **lazy deletion** (a `Map` tracking invalidated nodes) when elements can be removed (sliding window).
- Avoid if a simpler sorted structure (e.g. balanced BST) is available in your language — the two-heap approach is the JS workaround for the missing `TreeSet`.

**Next:** [Graph Applications →](./06-graph-applications.md)
