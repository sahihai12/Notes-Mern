---
id: dsu-overview
title: Disjoint Set Union — Overview
sidebar_label: 0. Overview
---

# 🔗 Disjoint Set Union (DSU) — Overview

> **Definition:** Disjoint Set Union (DSU), also called Union-Find, is a data structure that tracks a collection of elements partitioned into non-overlapping (disjoint) sets. It supports two core operations — **find** (which set does this element belong to?) and **union** (merge two sets into one) — in near-constant time using **path compression** and **union by rank**.

DSU is the backbone of Kruskal's MST algorithm and nearly every "connected components" or "grouping" problem in competitive programming and system design.

---

## Patterns in this topic

```mermaid
flowchart TD
    DSU["🔗 DSU / Union-Find"]
    DSU --> Core["🧩 Core Operations\n(find + union)"]
    DSU --> Apps["🔌 Applications\n(cycles, components, MST)"]
    DSU --> Offline["⏪ Offline Algorithms\n(LCA, dynamic connectivity)"]
    Core --> PathComp["Path Compression"]
    Core --> UnionRank["Union by Rank / Size"]
    Apps --> Kruskal["Kruskal's MST"]
    Apps --> Accounts["Accounts Merge"]
    Offline --> Tarjan["Tarjan Offline LCA"]
```

---

## Pages in this topic

| # | Topic | Key techniques |
|---|---|---|
| 1 | [Core Operations](./01-core-operations.md) | Find with path compression, union by rank/size |
| 2 | [Applications](./02-applications.md) | Cycle detection, connected components, Kruskal's MST, accounts merge |
| 3 | [Offline Algorithms](./03-offline-algorithms.md) | Tarjan offline LCA, dynamic connectivity |

---

## Complexity at a glance

| Operation | Naive | With path compression + union by rank |
|---|---|---|
| `find(x)` | O(n) | ~O(1) amortized (inverse Ackermann) |
| `union(x, y)` | O(n) | ~O(1) amortized |
| Space | O(n) | O(n) |

> The amortized cost per operation is technically **O(α(n))** where `α` is the inverse Ackermann function — for all practical values of `n`, `α(n) ≤ 4`, so it is effectively constant.

---

## JavaScript notes

> Back DSU with a **`parent` array** (or `Map` for non-integer keys) and a **`rank`/`size` array**. Path compression in `find()` flattens the tree on every lookup, keeping it almost constant-time. Union by rank (or size) prevents the tree from degenerating into a linked list.

---

**Start:** [Core Operations →](./01-core-operations.md)
