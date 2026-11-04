---
id: heap-multi-way-merge
title: Multi-way Merge
sidebar_label: 3. Multi-way Merge
---

# 🔀 Multi-way Merge

> **Definition:** **Multi-way merge** combines K sorted sequences into a single sorted output. A min-heap tracks the current minimum across all K "heads," so each extraction is O(log K) instead of O(K). Total cost for N elements across K lists is **O(N log K)**.

**Real-world analogy:** A merge of K sorted stacks of exam papers. Rather than comparing all K top papers at once (O(K)), one referee holds the K top papers in a tray sorted by grade — always handing you the lowest grade in O(1) and refilling the tray in O(log K).

---

## How it works

1. Create a min-heap. Seed it with the first element from each of the K lists, storing `(value, listIndex, elementIndex)`.
2. **Extract** the min triple `(v, li, ei)` — this value goes into the output.
3. If list `li` has a next element at index `ei+1`, push `(arr[li][ei+1], li, ei+1)` into the heap.
4. Repeat until the heap is empty.
5. For **Merge K sorted linked lists**: use the node pointer instead of an index.

---

## Visual flow

```mermaid
flowchart TD
    Seed["Seed heap with head of each list"] --> Extract["Extract min triple from heap"]
    Extract --> Output["Append value to result"]
    Output --> HasNext{"List has more elements?"}
    HasNext -->|Yes| PushNext["Push next element from same list"]
    HasNext -->|No| Check{"Heap empty?"}
    PushNext --> Check
    Check -->|No| Extract
    Check -->|Yes| Done["Result is fully merged"]
```

---

## Easy JavaScript code

```js
// Merge K sorted arrays — O(N log K) where N = total elements
class MinHeap {
  constructor(cmp) {
    this.h = [];
    this.cmp = cmp || ((a, b) => a[0] - b[0]); // compare by first element
  }
  push(v) {
    this.h.push(v);
    let i = this.h.length - 1;
    while (i > 0) {
      const p = Math.floor((i - 1) / 2);
      if (this.cmp(this.h[p], this.h[i]) <= 0) break;
      [this.h[p], this.h[i]] = [this.h[i], this.h[p]]; i = p;
    }
  }
  pop() {
    if (this.h.length === 1) return this.h.pop();
    const top = this.h[0];
    this.h[0] = this.h.pop();
    let i = 0;
    while (true) {
      let s = i, l = 2*i+1, r = 2*i+2;
      if (l < this.h.length && this.cmp(this.h[l], this.h[s]) < 0) s = l;
      if (r < this.h.length && this.cmp(this.h[r], this.h[s]) < 0) s = r;
      if (s === i) break;
      [this.h[s], this.h[i]] = [this.h[i], this.h[s]]; i = s;
    }
    return top;
  }
  size() { return this.h.length; }
}

function mergeKSorted(arrays) {
  const heap = new MinHeap();
  const result = [];

  // [value, listIndex, elementIndex]
  for (let li = 0; li < arrays.length; li++) {
    if (arrays[li].length > 0) heap.push([arrays[li][0], li, 0]);
  }

  while (heap.size() > 0) {
    const [val, li, ei] = heap.pop();
    result.push(val);
    if (ei + 1 < arrays[li].length) {
      heap.push([arrays[li][ei + 1], li, ei + 1]);
    }
  }

  return result;
}

const lists = [[1, 4, 7], [2, 5, 8], [3, 6, 9]];
console.log(mergeKSorted(lists)); // [1, 2, 3, 4, 5, 6, 7, 8, 9]
```

---

## Dry run — 3 sorted arrays

Input: `[[1,4,7], [2,5,8], [3,6,9]]`

| Step | Heap (top) | Output so far | Action |
|---|---|---|---|
| seed | `(1,0,0)` min | `[]` | push heads of all 3 lists |
| 1 | pop `(1,0,0)` | `[1]` | push `(4,0,1)` |
| 2 | pop `(2,1,0)` | `[1,2]` | push `(5,1,1)` |
| 3 | pop `(3,2,0)` | `[1,2,3]` | push `(6,2,1)` |
| ... | ... | ... | continues to `[1..9]` |

---

## Complexity

| Operation | Time | Space |
|---|---|---|
| Merge K sorted arrays/lists | **O(N log K)** | O(K) heap + O(N) output |
| Naive K-way merge (no heap) | O(N * K) | O(1) extra |
| Smallest range covering K lists | **O(N log K)** | O(K) |

N = total number of elements, K = number of lists.

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Merge K Sorted Lists (LC 23) | Heap of `(node.val, listIndex, node)` | Hard |
| Merge K Sorted Arrays | Heap of `(val, listIdx, elemIdx)` | Medium |
| Smallest Range Covering Elements from K Lists (LC 632) | Heap + track current max | Hard |
| Kth Smallest Element in a Sorted Matrix (LC 378) | Multi-way merge on matrix rows | Medium |
| Find K Pairs with Smallest Sums (LC 373) | Heap of index pairs | Medium |
| Ugly Number II (LC 264) | Multi-way merge of 3 virtual sequences | Medium |

---

## When to use / avoid

- Use whenever you must merge or select from K sorted data sources without loading all data at once (streaming / external sort).
- Use a **comparator heap** to handle `(value, metadata)` tuples naturally.
- Avoid when K is very large and N is tiny — the heap overhead outweighs the gain.

**Next:** [Scheduling →](./04-scheduling.md)
