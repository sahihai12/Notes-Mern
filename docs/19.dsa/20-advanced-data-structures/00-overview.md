---
id: advds-overview
title: Advanced Data Structures — Overview
sidebar_label: 0. Overview
---

# 🏗️ Advanced Data Structures — Overview

> **Advanced data structures** are specialised structures built for narrow, high-performance use cases — range queries, tree-path queries, and integer dictionaries — where general-purpose structures (arrays, hash maps, balanced BSTs) are either too slow or too memory-hungry.

These topics appear almost exclusively in **competitive programming** and systems that handle millions of queries per second (databases, game engines, compilers). You won't reach for them in everyday product code, but knowing they exist tells you *what is possible* when you hit a bottleneck.

---

## Structures in this topic

```mermaid
flowchart TD
    Root["Advanced Data Structures"] --> A["Sqrt Decomposition\n& Mo's Algorithm"]
    Root --> B["Heavy-Light\nDecomposition"]
    Root --> C["Centroid\nDecomposition"]
    Root --> D["Skip List / B-Tree\n/ van Emde Boas"]

    A --> A1["Block range queries O(sqrt n)"]
    A --> A2["Offline Mo queries O((n+q) sqrt n)"]
    B --> B1["Tree path queries O(log^2 n)"]
    C --> C1["Tree path counting O(n log n)"]
    D --> D1["Probabilistic search O(log n)"]
    D --> D2["Disk-based indexing (B-Tree)"]
    D --> D3["Integer ops O(log log U)"]
```

---

## Structures table

| # | Structure | Core idea | Query complexity | Page |
|---|---|---|---|---|
| 1 | **Sqrt Decomposition** | Divide array into `sqrt(n)` blocks | `O(sqrt n)` | [01-sqrt-decomposition](./01-sqrt-decomposition.md) |
| 2 | **Mo's Algorithm** | Offline sort queries by block | `O((n+q) sqrt n)` | [01-sqrt-decomposition](./01-sqrt-decomposition.md) |
| 3 | **Heavy-Light Decomposition** | Flatten tree paths onto an array | `O(log^2 n)` | [02-heavy-light-decomposition](./02-heavy-light-decomposition.md) |
| 4 | **Centroid Decomposition** | Recursively halve tree by centroid | `O(n log n)` build | [03-centroid-decomposition](./03-centroid-decomposition.md) |
| 5 | **Skip List** | Probabilistic multi-level linked list | `O(log n)` expected | [04-probabilistic-and-disk](./04-probabilistic-and-disk.md) |
| 6 | **B-Tree** | Balanced multi-key tree for disk I/O | `O(log n)` disk pages | [04-probabilistic-and-disk](./04-probabilistic-and-disk.md) |
| 7 | **van Emde Boas** | Recursive universe splitting | `O(log log U)` | [04-probabilistic-and-disk](./04-probabilistic-and-disk.md) |

---

## JavaScript notes

> Mostly array-backed for cache efficiency; in JS use typed arrays (`Int32Array`) for the hot paths where it matters. These structures rarely appear in browser JS — you'll meet them in Node.js competitive-programming solutions or when porting algorithms from C++.

---

**Start:** [Sqrt Decomposition →](./01-sqrt-decomposition.md)
