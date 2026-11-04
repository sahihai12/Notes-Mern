---
id: intro
title: DSA Roadmap
sidebar_label: 🗺️ Roadmap
---

# 🧩 Data Structures & Algorithms — Full Roadmap

> **DSA** is the toolbox every engineer reaches for to turn a slow, memory-hungry solution into a fast, scalable one. **Data Structures** decide *how you store* data; **Algorithms** decide *how you process* it. Master both and most interview problems collapse into "pick the right tool + the right pattern."

This roadmap is **20 topics across 5 phases**. Every topic is broken into its **patterns**, and every pattern page follows the same layout: **definition → real-world analogy → how it works → Mermaid diagram → commented JS code → dry run → complexity → practice questions → when to use**. Many pages also embed a **live, interactive visualizer**.

---

## How to use this

1. **Go phase by phase.** Phase 1 (linear structures) unlocks everything else.
2. **Learn the pattern, not the problem.** Each page teaches a reusable pattern; the "Practice Questions" list shows where it applies.
3. **Watch the visualizers.** Where a pattern has an animation (▶), play it before reading the code.

```mermaid
flowchart TD
    Start([Start]) --> P1["Phase 1 · Foundations & Linear"]
    P1 --> P2["Phase 2 · Trees & Heaps"]
    P2 --> P3["Phase 3 · Graphs"]
    P3 --> P4["Phase 4 · Core Algorithms"]
    P4 --> P5["Phase 5 · Advanced"]
    P5 --> Done([Interview / CP ready ✅])
```

---

## Phase 1 — Foundations & Linear
*The everyday structures — master these first.*

| Topic | What it teaches |
|---|---|
| [Arrays](./02-arrays/00-overview.md) | Sliding window, two pointers, prefix sum, Kadane, intervals, matrix |
| [Strings](./03-strings/00-overview.md) | Pattern matching (KMP, Z), palindromes, hashing, anagrams |
| [Linked List](./04-linked-list/00-overview.md) | Reversal, fast & slow pointers, merging, LRU/LFU |
| [Stack](./05-stack/00-overview.md) | Monotonic stack, expression evaluation, design |
| [Queue & Deque](./06-queue-deque/00-overview.md) | BFS pattern, monotonic deque, circular queue |
| [Hash Table / HashMap](./07-hash-table/00-overview.md) | Frequency, two-sum variants, grouping |

## Phase 2 — Trees & Heaps
*Non-linear, recursive & range-query structures.*

| Topic | What it teaches |
|---|---|
| [Trees](./08-trees/00-overview.md) | Traversals, BST, AVL, Segment/Fenwick tree, Trie |
| [Heap / Priority Queue](./09-heap/00-overview.md) | Top-K, multi-way merge, scheduling, running median |

## Phase 3 — Graphs
*Vertices, edges & the algorithms over them.*

| Topic | What it teaches |
|---|---|
| [Graph](./10-graph/00-overview.md) | Traversal, shortest path, MST, topo sort, SCC |
| [Disjoint Set Union](./11-dsu/00-overview.md) | Union-find, cycle detection, connectivity |

## Phase 4 — Core Algorithms
*The techniques every problem set draws from.*

| Topic | What it teaches |
|---|---|
| [Sorting](./12-sorting/00-overview.md) ✅ | Comparison & non-comparison sorts, stability |
| [Binary Search](./13-binary-search/00-overview.md) | 1D search, search-on-answer, 2D |
| [Recursion & Backtracking](./14-recursion-backtracking/00-overview.md) | Subsets, permutations, grid solvers |
| [Dynamic Programming](./15-dynamic-programming/00-overview.md) | 1D/2D DP, knapsack, LCS, partition, bitmask |
| [Greedy](./16-greedy/00-overview.md) | Intervals, scheduling, Huffman |
| [Divide & Conquer](./17-divide-conquer/00-overview.md) | Quickselect, closest pair, skyline |

## Phase 5 — Advanced
*Deep-end topics for hard interviews & competitive programming.*

| Topic | What it teaches |
|---|---|
| [Bit Manipulation](./18-bit-manipulation/00-overview.md) | Masks, XOR tricks, bitmask subsets |
| [Math & Number Theory](./19-math-number-theory/00-overview.md) | GCD, primes, modular arithmetic, combinatorics |
| [Advanced Data Structures](./20-advanced-data-structures/00-overview.md) | Sparse table, sqrt decomposition, HLD |
| [Advanced Algorithms](./21-advanced-algorithms/00-overview.md) | Suffix structures, network flow, game theory |

---

## Interview Pattern Map

The fastest way to recognize a problem is to spot its **pattern**. This table maps each pattern to the problems it cracks:

| Pattern | Key Problems |
|---|---|
| Sliding Window | Longest substring, min window substring, max sum subarray |
| Two Pointers | Two sum sorted, container water, trapping rain, 3sum |
| Fast & Slow | Cycle detect, middle of list, happy number |
| Merge Intervals | Merge, insert, non-overlapping, meeting rooms |
| Cyclic Sort | Find missing / duplicate in range [1, n] |
| BFS (Level Order) | Shortest path, rotten oranges, word ladder |
| DFS | Connected components, number of islands, flood fill |
| Backtracking | Subsets, permutations, N-queens, sudoku |
| Binary Search | Rotated array, search range, koko bananas |
| Top K (Heap) | K largest, K closest, merge K lists, running median |
| Monotonic Stack | NGE, histogram, trapping rain, asteroid collision |
| Trie | Word search, longest prefix, maximum XOR |
| Union-Find | Connected components, cycle detect, accounts merge |
| DP 1D | Coin change, LIS, climb stairs, house robber |
| DP 2D | LCS, edit distance, knapsack, unique paths |
| Graph | Dijkstra, topo sort, SCC, bridges |
| Tree | LCA, diameter, serialize, max path sum |

---

**Start here:** [Phase 1 → Arrays](./02-arrays/00-overview.md)
