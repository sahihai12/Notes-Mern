---
id: sorting-overview
title: Sorting — Overview & Cheat Sheet
sidebar_label: 0. Overview & Cheat Sheet
---

import SortVisualizer from '@site/src/components/SortVisualizer';

# 📊 Sorting Algorithms — The Big Picture

> **Sorting** means arranging elements of a collection in a defined order (ascending or descending) so that data becomes easier to search, compare, merge, and reason about. It is the single most-studied problem in computer science because *almost every other algorithm gets faster on sorted data*.

---

## The three families

```mermaid
flowchart LR
    A[Sorting] --> B["Comparison-based<br/>(compare two elements)"]
    A --> C["Non-comparison<br/>(use the value itself)"]
    B --> B1["O(n²): Bubble, Selection, Insertion"]
    B --> B2["O(n log n): Merge, Quick, Heap"]
    C --> C1["O(n+k): Counting, Radix, Bucket"]
    A --> D["Hybrid/Special: Shell, Cycle, Tim"]
```

- **Comparison-based** sorts only ask *"is a < b?"*. They can never beat **O(n log n)** in the worst case — that's a proven mathematical lower bound.
- **Non-comparison** sorts cheat by using the *actual value* (as an array index or digit), reaching **O(n)** — but only for integers / bounded keys.

---

## 🎬 See sorting in action

Every algorithm page has a **live, playable animation** like this one. Press ▶, drag the speed slider, or 🔀 shuffle to watch bars **compare** (amber), **swap** (red), and **settle** into place (green):

<SortVisualizer algorithm="quick" />

---

## Master comparison table

| Algorithm | Best | Average | Worst | Space | Stable? | In-place? | One-line reason to use |
|---|---|---|---|---|---|---|---|
| **Bubble Sort** | O(n) | O(n²) | O(n²) | O(1) | ✅ Yes | ✅ Yes | Teaching / tiny nearly-sorted arrays |
| **Selection Sort** | O(n²) | O(n²) | O(n²) | O(1) | ❌ No | ✅ Yes | Fewest swaps (≤ n swaps) |
| **Insertion Sort** | O(n) | O(n²) | O(n²) | O(1) | ✅ Yes | ✅ Yes | Small or *nearly sorted* data |
| **Merge Sort** | O(n log n) | O(n log n) | O(n log n) | O(n) | ✅ Yes | ❌ No | Guaranteed speed + stable (linked lists) |
| **Quick Sort** | O(n log n) | O(n log n) | O(n²) | O(log n) | ❌ No | ✅ Yes | Fastest in practice, in-memory arrays |
| **Heap Sort** | O(n log n) | O(n log n) | O(n log n) | O(1) | ❌ No | ✅ Yes | Guaranteed O(n log n) with O(1) space |
| **Counting Sort** | O(n+k) | O(n+k) | O(n+k) | O(k) | ✅ Yes | ❌ No | Small integer range |
| **Radix Sort** | O(nk) | O(nk) | O(nk) | O(n+k) | ✅ Yes | ❌ No | Fixed-length integers / strings |
| **Bucket Sort** | O(n+k) | O(n+k) | O(n²) | O(n) | ✅ Yes | ❌ No | Uniformly distributed floats |
| **Shell Sort** | O(n log n) | ~O(n^1.25) | O(n²) | O(1) | ❌ No | ✅ Yes | Better insertion, no extra memory |
| **Cycle Sort** | O(n²) | O(n²) | O(n²) | O(1) | ❌ No | ✅ Yes | Minimum number of writes to memory |
| **Tim Sort** | O(n) | O(n log n) | O(n log n) | O(n) | ✅ Yes | ❌ No | Real-world default (JS/Python/Java) |

> `n` = number of elements, `k` = range of the key (or number of buckets/digits).

---

## Key vocabulary (know these for interviews)

- **Stable** — equal elements keep their original relative order. Critical when sorting records by multiple keys (e.g. sort by name, then by age, and keep names tied-correctly).
- **In-place** — uses only O(1)–O(log n) extra memory; rearranges the input array itself.
- **Adaptive** — runs faster when the input is already partially sorted (Bubble, Insertion, Tim).
- **Comparison sort** — decisions based only on comparing pairs; bounded by Ω(n log n).

---

## Which one should I actually use?

```mermaid
flowchart TD
    Start{What kind of data?} -->|Integers, small range| Counting[Counting Sort]
    Start -->|Fixed-length ints/strings| Radix[Radix Sort]
    Start -->|Uniform floats 0–1| Bucket[Bucket Sort]
    Start -->|General objects| Q{Constraints?}
    Q -->|Need stable order| Merge[Merge Sort]
    Q -->|Need O1 memory + guaranteed speed| Heap[Heap Sort]
    Q -->|Fastest average, memory OK| Quick[Quick Sort]
    Q -->|Nearly sorted / tiny| Insertion[Insertion Sort]
    Q -->|Just use the language default| Tim[Tim Sort — Array.sort]
```

**TL;DR for day-to-day coding:** call the built-in `array.sort((a,b) => a-b)` — V8 uses **Tim Sort** under the hood. Learn the rest to *understand why it's fast* and to answer interviews.

---

**Next:** [Bubble Sort →](./01-bubble-sort.md)
