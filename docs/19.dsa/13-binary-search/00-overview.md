---
id: bsearch-overview
title: Binary Search — Overview
sidebar_label: 0. Overview
---

# 🔍 Binary Search — Overview

> **Binary Search** halves the search space on every step. Given a sorted structure (or a monotonic function), it eliminates half the remaining candidates at each comparison — reaching the answer in **O(log n)** instead of O(n).

The idea is deceptively simple: if the middle element is too big, discard the right half; if too small, discard the left half. The power grows when you realize *the thing being searched* does not have to be an array — it can be an abstract "answer space" (e.g., a minimum speed, a capacity, a distance).

---

## Patterns in this topic

```mermaid
flowchart TD
    BS["Binary Search"]
    BS --> P1["1D Binary Search\n(sorted arrays)"]
    BS --> P2["Binary Search on Answer\n(feasibility function)"]
    BS --> P3["2D Binary Search\n(sorted matrix)"]
    BS --> P4["Advanced Search\n(ternary / exponential)"]
    P1 --> P1a["Classic search"]
    P1 --> P1b["First / last occurrence"]
    P1 --> P1c["Rotated array / peak"]
    P2 --> P2a["Koko eating bananas"]
    P2 --> P2b["Capacity to ship packages"]
    P2 --> P2c["Aggressive cows"]
    P3 --> P3a["Fully sorted matrix"]
    P3 --> P3b["Row-wise sorted matrix"]
    P4 --> P4a["Ternary search"]
    P4 --> P4b["Exponential search"]
```

---

## Patterns at a glance

| # | Pattern | Core idea | Typical time |
|---|---|---|---|
| 1 | [1D Binary Search](./01-1d-binary-search.md) | Classic `lo`/`hi` on sorted array; lower/upper bound templates | O(log n) |
| 2 | [Binary Search on Answer](./02-binary-search-on-answer.md) | Binary search over a range of *answers*; use a feasibility check | O(n log n) |
| 3 | [2D Binary Search](./03-2d-binary-search.md) | Flatten a sorted matrix or walk from top-right corner | O(log(m·n)) |
| 4 | [Advanced Search](./04-advanced.md) | Ternary search, exponential search, fractional cascading | varies |

---

## JavaScript notes

> Use `mid = lo + ((hi - lo) >> 1)` instead of `(lo + hi) / 2` to avoid integer overflow.
> Template first/last occurrence as **lower bound** / **upper bound** to avoid off-by-one bugs.
> In JavaScript all numbers are 64-bit floats, so overflow is rare in practice — but the bit-shift form is idiomatic and shows intent.

---

**Start:** [1D Binary Search →](./01-1d-binary-search.md)
