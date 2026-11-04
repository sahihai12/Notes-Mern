---
id: heap-overview
title: Heap / Priority Queue — Overview
sidebar_label: 0. Overview & Cheat Sheet
---

# ⛰️ Heap / Priority Queue — Overview

> **Definition:** A **heap** is a complete binary tree stored as an array, partially ordered so that every parent satisfies the heap property with its children. A **min-heap** keeps the smallest element at the root; a **max-heap** keeps the largest. This gives **O(1) peek** and **O(log n) insert/extract** — making the heap the go-to structure for Top-K and scheduling problems.

A **Priority Queue** is the abstract data type; a **binary heap** is its most common implementation. JavaScript has no built-in `PriorityQueue` — you build one on an array (heapify is O(n)) or use a small helper class.

---

## Patterns in this topic

```mermaid
flowchart TD
    H["Heap / Priority Queue"]
    H --> A["01 Core Heap\n(insert, extract, heapify)"]
    H --> B["02 Top-K Problems\n(K largest, K closest)"]
    H --> C["03 Multi-way Merge\n(K sorted arrays/lists)"]
    H --> D["04 Scheduling\n(task cooldown, meeting rooms)"]
    H --> E["05 Running Statistics\n(median of stream)"]
    H --> F["06 Graph Applications\n(Dijkstra, Prim MST)"]
```

---

## Patterns table

| # | Pattern | Core idea | Key problems |
|---|---|---|---|
| 1 | **Core Heap** | Min/max heap, heapify, heap sort | Implement `MinHeap`, custom comparator |
| 2 | **Top-K** | Keep a size-K heap as you scan | K largest, K closest to origin, top K frequent |
| 3 | **Multi-way Merge** | Heap of `(value, list-index)` pairs | Merge K sorted arrays/lists, smallest range |
| 4 | **Scheduling** | Heap of end-times or cooldowns | Task scheduler, meeting rooms II |
| 5 | **Running Statistics** | Two complementary heaps | Median of data stream, sliding-window median |
| 6 | **Graph Applications** | Heap-based greedy expansion | Dijkstra shortest path, Prim MST |

---

## Complexity quick-reference

| Operation | Binary Heap | Notes |
|---|---|---|
| `peek` (min/max) | **O(1)** | Root is always at index 0 |
| `insert` | **O(log n)** | Bubble up |
| `extractMin/Max` | **O(log n)** | Bubble down |
| `heapify` (build from array) | **O(n)** | Not O(n log n) — provable bound |
| `decreaseKey` | **O(log n)** | Needed for Dijkstra |

---

## JavaScript notes

> JS has no built-in `PriorityQueue` — implement a binary heap on an array (`heapify` is O(n)) or use a small helper class. For interviews, a 30-line `MinHeap` class is usually enough. Always clarify: **min-heap** for smallest-first, **max-heap** for largest-first, or pass a **comparator** for custom ordering.

---

**Start:** [Core Heap →](./01-core.md)
