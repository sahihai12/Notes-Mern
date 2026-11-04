---
id: tim-sort
title: Tim Sort (The Real-World Default)
sidebar_label: 12. Tim Sort
---

import SortVisualizer from '@site/src/components/SortVisualizer';

# 🏆 Tim Sort

> **Definition:** Tim Sort is a **hybrid, stable** sorting algorithm that combines **Insertion Sort** (fast on small/nearly-sorted chunks) with **Merge Sort** (guaranteed O(n log n)). It splits the array into small blocks called **runs**, sorts each run with insertion sort, then merges the runs together. It is the default sort in **JavaScript (V8), Python, Java, Swift, Rust, and Android**.

**Real-world analogy:** A pit crew. Small jobs are handled instantly by hand (insertion sort on tiny runs), while the big assembly is done by an efficient conveyor (merge). It also *notices* work that's already done — existing sorted streaks are reused instead of re-sorted.

---

## 🎬 Watch it sort

<SortVisualizer algorithm="tim" />

---

## Why it wins in the real world

Real data is rarely random — it has **already-sorted stretches** (timestamps, IDs, appended logs). Tim Sort detects these natural runs and does almost no work on them, hitting **O(n)** on nearly-sorted input while never exceeding O(n log n).

```mermaid
flowchart TD
    A["Full array"] --> B["Split into RUNS (~32–64 elements)"]
    B --> C["Insertion-sort each run<br/>(fast on tiny/sorted blocks)"]
    C --> D["Merge runs pairwise<br/>(stable merge, like Merge Sort)"]
    D --> E{More than one run left?}
    E -->|Yes| D
    E -->|No| F([Sorted ✅])
```

---

## The real deal: just use the built-in

In JavaScript you already have Tim Sort — `Array.prototype.sort` uses it in V8. **Always pass a comparator** for numbers (the default sort is lexicographic!):

```js
const nums = [40, 100, 1, 5, 25, 10];

// ❌ WRONG — default sort compares as strings: [1, 10, 100, 25, 40, 5]
console.log([...nums].sort());

// ✅ RIGHT — numeric ascending
console.log([...nums].sort((a, b) => a - b)); // [1, 5, 10, 25, 40, 100]

// descending
console.log([...nums].sort((a, b) => b - a)); // [100, 40, 25, 10, 5, 1]

// sort objects by a key (STABLE — ties keep input order)
const users = [
  { name: "Amy", age: 30 },
  { name: "Bob", age: 25 },
  { name: "Cara", age: 30 },
];
users.sort((a, b) => a.age - b.age);
// [{Bob,25}, {Amy,30}, {Cara,30}]  ← Amy stays before Cara (stable)
```

---

## A minimal Tim-Sort-style implementation

```js
const RUN = 32;

function insertionSort(arr, left, right) {
  for (let i = left + 1; i <= right; i++) {
    const key = arr[i];
    let j = i - 1;
    while (j >= left && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;
  }
}

function merge(arr, l, m, r) {
  const left = arr.slice(l, m + 1);
  const right = arr.slice(m + 1, r + 1);
  let i = 0, j = 0, k = l;
  while (i < left.length && j < right.length) {
    arr[k++] = left[i] <= right[j] ? left[i++] : right[j++]; // <= = stable
  }
  while (i < left.length) arr[k++] = left[i++];
  while (j < right.length) arr[k++] = right[j++];
}

function timSort(arr) {
  const n = arr.length;

  // 1) sort small runs with insertion sort
  for (let start = 0; start < n; start += RUN) {
    insertionSort(arr, start, Math.min(start + RUN - 1, n - 1));
  }

  // 2) merge runs, doubling the size each round
  for (let size = RUN; size < n; size *= 2) {
    for (let left = 0; left < n; left += 2 * size) {
      const mid = Math.min(left + size - 1, n - 1);
      const right = Math.min(left + 2 * size - 1, n - 1);
      if (mid < right) merge(arr, left, mid, right);
    }
  }

  return arr;
}

console.log(timSort([5, 21, 7, 23, 19, 1, 2, 40, 3, 8]));
// [1, 2, 3, 5, 7, 8, 19, 21, 23, 40]
```

---

## Complexity

| Case | Time | Why |
|---|---|---|
| Best (nearly sorted) | **O(n)** | natural runs need almost no work |
| Average | **O(n log n)** | merge phase |
| Worst | **O(n log n)** | guaranteed |
| Space | **O(n)** | merge buffers |

- **Stable:** ✅ Yes.
- **In-place:** ❌ No.

---

## When to use / avoid

- ✅ **Almost always** — it's the sensible default for general-purpose sorting, especially real-world data with partial order. In JS, reach for `array.sort((a,b) => a-b)`.
- ❌ Only skip it when you need strict **O(1)** memory (use Heap Sort) or you're sorting integers in a small range (Counting/Radix can be faster).

---

🎉 **That's every major sorting algorithm.** Head back to the [Overview cheat sheet](./00-overview.md) to compare them all at a glance.
