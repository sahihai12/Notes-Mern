---
id: dc-overview
title: Divide & Conquer — Overview
sidebar_label: 0. Overview
---

# ✂️ Divide & Conquer — Overview

> **Definition:** Divide & Conquer is a recursive algorithm design paradigm that breaks a problem into smaller sub-problems of the same type, solves each independently, then **combines** their results to form the answer. Almost every "fast" algorithm — merge sort, quicksort, FFT, Strassen — is a D&C algorithm at its core.

---

## The three-step blueprint

1. **Divide** — split the input into two (or more) sub-problems, usually at the midpoint or around a pivot.
2. **Conquer** — recurse on each sub-problem until you reach a base case small enough to solve directly (size 0 or 1).
3. **Combine** — merge, compare, or aggregate the sub-results to produce the final answer.

---

## The Master Theorem

For recurrences of the form `T(n) = a·T(n/b) + f(n)`:

| Condition | Result | Example |
|---|---|---|
| `f(n) = O(n^c)` where `c < log_b(a)` | `T(n) = Θ(n^log_b(a))` | Strassen: `Θ(n^2.81)` |
| `f(n) = Θ(n^c)` where `c = log_b(a)` | `T(n) = Θ(n^c · log n)` | Merge Sort: `Θ(n log n)` |
| `f(n) = Ω(n^c)` where `c > log_b(a)` | `T(n) = Θ(f(n))` | Binary Search combine is `O(1)`: `Θ(log n)` |

> The recursion tree defines the cost — reason with the Master Theorem to predict the final complexity.

---

## Patterns in this topic

```mermaid
flowchart TD
    DC["✂️ Divide & Conquer"] --> QS["🎯 Quickselect\n(01)"]
    DC --> CI["🔀 Count Inversions\n(02)"]
    DC --> CP["📍 Closest Pair\n(03)"]
    DC --> MS["🌆 Max Subarray & Skyline\n(04)"]
    QS --> QS1["Kth Largest / Smallest"]
    QS --> QS2["Median of Unsorted Array"]
    CI --> CI1["Count Inversions via Merge Sort"]
    CI --> CI2["Reverse Pairs"]
    CP --> CP1["Closest Pair O(n log n)"]
    CP --> CP2["Strip Combine Step"]
    MS --> MS1["Max Subarray Sum D&C"]
    MS --> MS2["Skyline Merge"]
    MS --> MS3["Strassen Concept"]
```

| # | Page | Core Problems | Key Idea |
|---|---|---|---|
| 01 | [Quickselect](./01-quickselect.md) | Kth largest/smallest, Median | Lomuto partition, average `O(n)` |
| 02 | [Count Inversions](./02-count-inversions.md) | Count inversions, Reverse pairs | Merge sort + count during merge |
| 03 | [Closest Pair](./03-closest-pair.md) | Closest pair of points | Split by x, compare strip `O(n log n)` |
| 04 | [Max Subarray & Skyline](./04-maximum-subarray-and-skyline.md) | Max subarray, Skyline, Strassen | Cross-midpoint combine |

---

## JavaScript notes

> The recursion tree defines the cost — reason with the Master Theorem to predict the final complexity. In JavaScript, divide problems at `Math.floor((lo + hi) / 2)` to avoid integer overflow. Arrow functions keep recursive helpers concise but watch the call-stack depth on very large inputs — Node.js default stack is ~10 000 frames.

---

**Start:** [Quickselect →](./01-quickselect.md)
