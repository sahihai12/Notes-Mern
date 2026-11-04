---
id: heap-core
title: Core Heap
sidebar_label: 1. Core Heap
---

# 🏔️ Core Heap

> **Definition:** A **binary heap** is a complete binary tree represented as an array where every parent satisfies the heap property: in a **min-heap** the parent is always `<=` both children; in a **max-heap** the parent is always `>=` both children. The root is always the global min (or max), giving O(1) peek and O(log n) insert/extract.

**Real-world analogy:** An emergency-room triage queue. The most critical patient (smallest priority number) always sits at the front. When a new patient arrives, they bubble up to their correct urgency slot. When a patient is called, the next-most-critical takes the front.

---

## How it works

1. Store the tree in a flat array. For node at index `i`: left child = `2i+1`, right child = `2i+2`, parent = `Math.floor((i-1)/2)`.
2. **Insert (`push`):** Append the new value at the end, then **bubble up** — swap with parent while the heap property is violated.
3. **Extract-min (`pop`):** Swap root with the last element, remove the last, then **bubble down** — swap with the smaller child while violated.
4. **Peek:** Return `arr[0]` — always O(1).
5. **Heapify (build):** Start from the last non-leaf `(n/2 - 1)` and bubble down each node. Total cost is O(n), not O(n log n).

---

## Visual flow

```mermaid
flowchart TD
    Push["push(v)"] --> Append["Append v at tail"]
    Append --> BU["bubbleUp: swap with parent\nwhile v < parent"]
    BU --> Done1["Heap property restored"]

    Pop["pop()"] --> SwapRoot["Swap root with tail, remove tail"]
    SwapRoot --> BD["bubbleDown: swap with smaller child\nwhile node > child"]
    BD --> Done2["Heap property restored"]
```

---

## Easy JavaScript code

```js
class MinHeap {
  constructor() {
    this.heap = [];
  }

  // index helpers
  _parent(i) { return Math.floor((i - 1) / 2); }
  _left(i)   { return 2 * i + 1; }
  _right(i)  { return 2 * i + 2; }
  _swap(a, b) {
    [this.heap[a], this.heap[b]] = [this.heap[b], this.heap[a]];
  }

  peek() { return this.heap[0]; }  // O(1)
  size() { return this.heap.length; }

  push(val) {
    this.heap.push(val);
    this._bubbleUp(this.heap.length - 1);
  }

  pop() {
    if (this.size() === 1) return this.heap.pop();
    const min = this.heap[0];
    this.heap[0] = this.heap.pop(); // move last to root
    this._bubbleDown(0);
    return min;
  }

  _bubbleUp(i) {
    while (i > 0) {
      const p = this._parent(i);
      if (this.heap[p] <= this.heap[i]) break;
      this._swap(p, i);
      i = p;
    }
  }

  _bubbleDown(i) {
    const n = this.size();
    while (true) {
      let smallest = i;
      const l = this._left(i), r = this._right(i);
      if (l < n && this.heap[l] < this.heap[smallest]) smallest = l;
      if (r < n && this.heap[r] < this.heap[smallest]) smallest = r;
      if (smallest === i) break;
      this._swap(i, smallest);
      i = smallest;
    }
  }
}

// demo
const h = new MinHeap();
[5, 3, 8, 1, 4].forEach(v => h.push(v));
console.log(h.peek());  // 1
console.log(h.pop());   // 1
console.log(h.pop());   // 3
```

---

## Dry run — insert `[5, 3, 8, 1, 4]`

| Step | Action | Heap array | Root |
|---|---|---|---|
| 1 | push 5 | `[5]` | 5 |
| 2 | push 3 → bubbleUp | `[3, 5]` | 3 |
| 3 | push 8 | `[3, 5, 8]` | 3 |
| 4 | push 1 → bubbleUp twice | `[1, 3, 8, 5]` | 1 |
| 5 | push 4 → bubbleUp | `[1, 3, 8, 5, 4]` | 1 |
| 6 | pop() → swap root+tail, bubbleDown | `[3, 4, 8, 5]` | 3 |

---

## Complexity

| Operation | Time | Space |
|---|---|---|
| `peek` | **O(1)** | O(1) |
| `push` | **O(log n)** | O(1) |
| `pop` | **O(log n)** | O(1) |
| Build heap (heapify) | **O(n)** | O(1) |
| Heap sort | **O(n log n)** | O(1) |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Kth Largest Element in an Array (LC 215) | Size-K min-heap over the array | Medium |
| Last Stone Weight (LC 1046) | Max-heap (negate values for JS) | Easy |
| Heap Sort an array in-place | Build max-heap, extract one by one | Medium |
| Design a Max Heap from scratch | Mirror `MinHeap` with reversed comparisons | Easy |
| Find Median from Data Stream (LC 295) | Two complementary heaps | Hard |

---

## When to use / avoid

- Use when you need repeated min/max access with interleaved inserts.
- Use `heapify` (O(n)) instead of N individual pushes when building from a static array.
- Avoid when you need arbitrary random access or sorted iteration — use a sorted array or BST instead.

**Next:** [Top K Problems →](./02-top-k.md)
