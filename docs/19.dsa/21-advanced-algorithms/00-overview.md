---
id: advalgo-overview
title: Advanced Algorithms — Overview
sidebar_label: 0. Overview
---

# 🧠 Advanced Algorithms — Overview

> **Advanced algorithms** tackle problems that basic data structures alone cannot solve efficiently: pattern matching across millions of strings, routing maximum traffic through a network, deciding who wins a combinatorial game, or picking a random sample from an infinite stream — all while meeting tight time and memory budgets.

String automata, network flow, game theory and randomization — the deep end for the hardest interviews.

---

## Patterns in this topic

```mermaid
flowchart TD
    A["Advanced Algorithms"] --> B["String Algorithms"]
    A --> C["Network Flow"]
    A --> D["Game Theory"]
    A --> E["Randomized Algorithms"]
    B --> B1["Suffix Array / LCP"]
    B --> B2["Suffix Automaton"]
    B --> B3["Aho-Corasick"]
    B --> B4["Manacher's Algorithm"]
    C --> C1["Ford-Fulkerson / Edmonds-Karp"]
    C --> C2["Dinic's Algorithm"]
    C --> C3["Min-Cost Max-Flow"]
    C --> C4["Bipartite Matching"]
    D --> D1["Sprague-Grundy Theorem"]
    D --> D2["Nim Game"]
    D --> D3["Winning / Losing Positions"]
    E --> E1["Reservoir Sampling"]
    E --> E2["QuickSelect"]
    E --> E3["Skip List"]
```

---

## Patterns at a glance

| # | Pattern | Key idea | Typical complexity |
|---|---|---|---|
| 1 | [String Algorithms](./01-string-algorithms.md) | Automata and suffix structures for fast pattern matching | `O(n log n)` to `O(n+m+z)` |
| 2 | [Network Flow](./02-network-flow.md) | Push flow through a directed graph to saturation | `O(VE^2)` to `O(V^2 E)` |
| 3 | [Game Theory](./03-game-theory.md) | XOR of Grundy values decides every combinatorial game | `O(n)` per position |
| 4 | [Randomized Algorithms](./04-randomized-algorithms.md) | Probabilistic choices yield simple, fast expected results | `O(n)` expected |

---

## JavaScript notes

> **Heavy algorithms — focus on the invariant and the complexity; a clean, correct implementation beats a clever one.**
> JavaScript integers are 64-bit floats, so bitwise XOR (used in Nim) works correctly up to 31 bits. For very large graphs, prefer `Map` over sparse object keys to avoid prototype-chain overhead.

---

**Start:** [String Algorithms →](./01-string-algorithms.md)
