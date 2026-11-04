---
id: dp-overview
title: Dynamic Programming — Overview
sidebar_label: 0. Overview
---

# 🧮 Dynamic Programming — Overview

> **Definition:** Dynamic Programming (DP) is an algorithmic technique that solves complex problems by breaking them into **overlapping subproblems**, solving each subproblem **once**, and storing the results so they are never recomputed.

A problem is suitable for DP if it has **two key properties**:

- **Overlapping subproblems** — the same smaller problem is solved repeatedly in a naive recursive solution (e.g. `fib(3)` is computed many times when computing `fib(5)`).
- **Optimal substructure** — the optimal solution to the whole problem can be built from the optimal solutions of its subproblems (e.g. the shortest path from A to C via B is `shortest(A,B) + shortest(B,C)`).

If both properties hold, replace redundant recursion with a **memo table** (top-down) or build a **DP table** bottom-up to get polynomial time.

---

## Patterns in this topic

```mermaid
flowchart TD
    DP["🧮 Dynamic Programming"] --> A["1️⃣ 1D DP\n(linear state)"]
    DP --> B["🎒 Knapsack\n(weight + value)"]
    DP --> C["🧬 Subsequence\n(two sequences)"]
    DP --> D["🗺️ Grid DP\n(2D grid paths)"]
    DP --> E["🧩 Partition DP\n(interval / split)"]
    DP --> F["🚀 Advanced DP\n(bitmask / tree / digit)"]
    DP --> G["🛠️ Techniques\n(memo vs tab / rolling)"]
```

---

## Topics at a glance

| # | Topic | Key problems | File |
|---|---|---|---|
| 1 | **1D DP** | Fibonacci, coin change, house robber, LIS | [01-1d-dp.md](./01-1d-dp.md) |
| 2 | **2D DP — Knapsack** | 0/1 knapsack, unbounded knapsack | [02-knapsack.md](./02-knapsack.md) |
| 3 | **2D DP — Subsequence** | LCS, edit distance, wildcard matching | [03-subsequence.md](./03-subsequence.md) |
| 4 | **2D DP — Grid** | Unique paths, min path sum, dungeon game | [04-grid-dp.md](./04-grid-dp.md) |
| 5 | **Partition DP** | Matrix chain, burst balloons, palindrome cuts | [05-partition-dp.md](./05-partition-dp.md) |
| 6 | **Advanced DP** | Bitmask TSP, tree DP, digit DP | [06-advanced-dp.md](./06-advanced-dp.md) |
| 7 | **DP Techniques** | Memo vs tabulation, rolling arrays, state design | [07-techniques.md](./07-techniques.md) |

---

## JavaScript notes

> **Memoize with a Map keyed by a serialized state string; then convert top-down to bottom-up to drop recursion overhead.**
>
> ```js
> // Top-down: memo map keyed by state
> const memo = new Map();
> function dp(state) {
>   const key = JSON.stringify(state);
>   if (memo.has(key)) return memo.get(key);
>   const result = /* recurrence */;
>   memo.set(key, result);
>   return result;
> }
>
> // Bottom-up: fill a table iteratively — no call-stack risk
> const table = Array(n + 1).fill(0);
> for (let i = 1; i <= n; i++) table[i] = /* recurrence using table[i-1] */;
> ```

---

**Start:** [1D DP →](./01-1d-dp.md)
