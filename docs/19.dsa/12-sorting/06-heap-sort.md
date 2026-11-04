---
id: heap-sort
title: Heap Sort
sidebar_label: 6. Heap Sort
---

import SortVisualizer from '@site/src/components/SortVisualizer';

# ⛰️ Heap Sort

> **Definition:** Heap Sort turns the array into a **binary max-heap** (a complete tree where every parent ≥ its children), then repeatedly swaps the root (the maximum) to the end, shrinks the heap by one, and re-heapifies. The array fills up sorted from right to left.

**Real-world analogy:** A tournament bracket. The strongest player bubbles to the top; you crown them, remove them, and re-run the bracket for the next-strongest.

---

## 🎬 Watch it sort

<SortVisualizer algorithm="heap" />

---

## Heap basics (array as a tree)

For an element at index `i` in a 0-based array:
- **left child** = `2i + 1`
- **right child** = `2i + 2`
- **parent** = `⌊(i − 1) / 2⌋`

```mermaid
flowchart TD
    A["index 0"] --> B["index 1"]
    A --> C["index 2"]
    B --> D["index 3"]
    B --> E["index 4"]
    C --> F["index 5"]
    C --> G["index 6"]
```

---

## How it works

1. **Build a max-heap** from the array (heapify from the last parent up to the root).
2. **Swap** the root (largest) with the last element of the heap.
3. **Reduce** the heap size by 1 (the largest is now in its final place).
4. **Sift down** the new root to restore the heap property.
5. Repeat until the heap has one element.

---

## Easy JavaScript code

```js
function heapSort(arr) {
  const n = arr.length;

  // 1) Build max-heap: start from last parent, sift each down
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(arr, n, i);
  }

  // 2) Extract max one by one
  for (let end = n - 1; end > 0; end--) {
    [arr[0], arr[end]] = [arr[end], arr[0]]; // move current max to the end
    heapify(arr, end, 0);                    // restore heap on the shrunk range
  }

  return arr;
}

// sift arr[i] down within a heap of size `size`
function heapify(arr, size, i) {
  let largest = i;
  const left = 2 * i + 1;
  const right = 2 * i + 2;

  if (left < size && arr[left] > arr[largest]) largest = left;
  if (right < size && arr[right] > arr[largest]) largest = right;

  if (largest !== i) {
    [arr[i], arr[largest]] = [arr[largest], arr[i]];
    heapify(arr, size, largest); // keep sifting down
  }
}

console.log(heapSort([4, 10, 3, 5, 1])); // [1, 3, 4, 5, 10]
```

---

## Complexity

| Case | Time | Why |
|---|---|---|
| Best | **O(n log n)** | build O(n) + n extractions × O(log n) |
| Average | **O(n log n)** | same structure regardless of input |
| Worst | **O(n log n)** | guaranteed — no bad inputs |
| Space | **O(1)** | fully in-place |

- **Stable:** ❌ No (heap operations reorder equal elements).
- **In-place:** ✅ Yes.

---

## When to use / avoid

- ✅ You need **guaranteed O(n log n)** *and* **O(1) memory** — the only common sort that gives both.
- ✅ Great when worst-case latency matters (real-time systems can't risk Quick Sort's O(n²)).
- ❌ When you need stability, or raw average speed (Quick Sort has better constants / cache behavior).

**Next:** [Counting Sort →](./07-counting-sort.md)
