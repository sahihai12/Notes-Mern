---
id: bit-bitmask-subsets
title: Bitmask for Subsets
sidebar_label: 3. Bitmask for Subsets
---

# 🎭 Bitmask for Subsets

> **Definition:** A bitmask represents a subset of `n` elements as an integer from `0` to `2^n - 1`. Bit `i` being 1 means element `i` is included. Iterating all integers from `0` to `(1 << n) - 1` visits every possible subset exactly once.

**Real-world analogy:** Imagine a row of `n` light switches where each switch controls whether a topping is on your pizza. Every combination of toppings is one possible configuration — one bitmask. With 4 toppings you have `2^4 = 16` possible pizzas, numbered `0000` to `1111` in binary.

---

## How it works

1. For an array of `n` items, there are `1 << n` (`2^n`) subsets.
2. Loop `mask` from `0` to `(1 << n) - 1`.
3. For each `mask`, loop bit positions `i` from `0` to `n-1`. If `mask & (1 << i)` is non-zero, element `i` is in this subset.
4. For **Bitmask DP** (e.g., Travelling Salesman / assignment): use `dp[mask][last]` where `mask` encodes which nodes have been visited and `last` is the current node. Transitions: try adding any unvisited node `j` not in `mask`.

---

## Visual flow

```mermaid
flowchart TD
    Start["n elements\narray"] --> Total["Total subsets = 1 << n"]
    Total --> Loop["mask = 0 to (1<<n) - 1"]
    Loop --> Inner["For each bit i in mask\nif mask & (1<<i): include arr[i]"]
    Inner --> Process["Process this subset"]
    Process --> Loop
    Loop -->|"All masks done"| Done["All 2^n subsets visited"]
```

---

## Easy JavaScript code

```js
// ── Enumerate all subsets of an array ───────────────────────────
function enumerateSubsets(arr) {
  const n = arr.length;
  const result = [];

  for (let mask = 0; mask < (1 << n); mask++) {
    const subset = [];
    for (let i = 0; i < n; i++) {
      if (mask & (1 << i)) { // bit i is set → include arr[i]
        subset.push(arr[i]);
      }
    }
    result.push(subset);
  }

  return result;
}

// ── Bitmask DP: minimum cost to visit all nodes (TSP-style) ─────
function tspMinCost(cost) {
  // cost[i][j] = travel cost from city i to city j
  const n = cost.length;
  const FULL = (1 << n) - 1; // all cities visited
  // dp[mask][i] = min cost to reach city i having visited cities in mask
  const INF = Infinity;
  const dp = Array.from({ length: 1 << n }, () => Array(n).fill(INF));
  dp[1][0] = 0; // start at city 0, mask = 0b0001

  for (let mask = 1; mask <= FULL; mask++) {
    for (let u = 0; u < n; u++) {
      if (dp[mask][u] === INF) continue;
      if (!(mask & (1 << u))) continue; // u must be in mask

      for (let v = 0; v < n; v++) {
        if (mask & (1 << v)) continue; // v already visited
        const nextMask = mask | (1 << v);
        if (dp[nextMask][v] > dp[mask][u] + cost[u][v]) {
          dp[nextMask][v] = dp[mask][u] + cost[u][v];
        }
      }
    }
  }

  // return to start: find min over all last cities
  let ans = INF;
  for (let u = 1; u < n; u++) {
    if (dp[FULL][u] + cost[u][0] < ans) {
      ans = dp[FULL][u] + cost[u][0];
    }
  }
  return ans;
}

// Demo
console.log(enumerateSubsets(['a', 'b', 'c']));
// [[], ['a'], ['b'], ['a','b'], ['c'], ['a','c'], ['b','c'], ['a','b','c']]

const costMatrix = [
  [0, 10, 15, 20],
  [10,  0, 35, 25],
  [15, 35,  0, 30],
  [20, 25, 30,  0]
];
console.log(tspMinCost(costMatrix)); // 80
```

---

## Dry run — `enumerateSubsets(['x','y'])` (n = 2)

| `mask` (binary) | Bit 1 set? | Bit 0 set? | Subset |
|---|---|---|---|
| `00` | No | No | `[]` |
| `01` | No | Yes | `['x']` |
| `10` | Yes | No | `['y']` |
| `11` | Yes | Yes | `['x', 'y']` |

All `2^2 = 4` subsets covered.

---

## Complexity

| Algorithm | Time | Space |
|---|---|---|
| Enumerate all subsets | O(2^n · n) | O(2^n · n) for storage |
| Bitmask DP (TSP-style) | O(2^n · n^2) | O(2^n · n) |

> Feasible only for small `n` (typically `n ≤ 20` for enumeration, `n ≤ 20–25` for bitmask DP).

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Subsets (LeetCode 78) | Enumerate all `1 << n` masks | Medium |
| Subsets II (LeetCode 90) | Enumerate + deduplicate | Medium |
| Travelling Salesman (classic) | Bitmask DP over visited sets | Hard |
| Minimum Cost to Connect All Points (LeetCode 1584) | MST — bitmask DP for small n | Medium |
| Shortest Path Visiting All Nodes (LeetCode 847) | BFS with bitmask state | Hard |
| Partition to K Equal Sum Subsets (LeetCode 698) | Bitmask DP or backtracking | Medium |

---

## When to use / avoid

- Use when `n ≤ 20` and you need to reason about every combination of elements.
- Use for DP where the "state" is a set of visited/chosen elements — bitmask replaces a hash set.
- Avoid for `n > 25`; the exponential blowup becomes intractable even with DP.

**Next:** [Bit Math →](./04-bit-math.md)
