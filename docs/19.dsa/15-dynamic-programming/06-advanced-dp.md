---
id: dp-advanced-dp
title: Advanced DP
sidebar_label: 6. Advanced DP
---

# 🚀 Advanced DP

> **Definition:** Advanced DP extends the core idea to richer state spaces: **bitmasks** to represent subsets of items, **tree structures** for hierarchical problems, **digit constraints** for counting integers, **DAG paths**, and geometric speedups like the **Convex Hull Trick** and **Knuth optimisation**.

**Real-world analogy:** A salesman visiting every city exactly once (TSP) — there are too many permutations to brute-force, but if we track "which cities visited so far" as a bitmask, we get `O(2^n * n^2)` instead of `O(n!)`.

---

## How it works

### Bitmask DP
1. State: `dp[mask][i]` = best value when the set of visited nodes is `mask` and we are currently at node `i`.
2. Transition: try adding any unvisited node `j` — `dp[mask | (1 << j)][j]`.
3. Base: `dp[1 << start][start] = 0`.
4. Answer: `min over all i of dp[(1<<n)-1][i] + dist[i][start]`.

### Tree DP
- Run a post-order DFS; each node's value depends on its children's DP values.
- Common pattern: `dp[node][0/1]` = result when node is not-selected / selected.

### Digit DP
- Count integers in `[0, N]` satisfying a digit constraint.
- State: `dp[pos][tight][...extras]`; recurse digit by digit.

---

## Visual flow

```mermaid
flowchart TD
    Type{"DP variant"} --> BM["Bitmask DP\nstate = subset mask"]
    Type --> TR["Tree DP\nstate = node + choice"]
    Type --> DG["Digit DP\nstate = pos + tight flag"]
    Type --> DA["DAG DP\ntopo order + relaxation"]
    Type --> CH["Convex Hull Trick\noptimise linear transitions"]
    BM --> BMA["dp[mask][i] over 2^n * n states"]
    TR --> TRA["DFS post-order combination"]
    DG --> DGA["Count valid numbers digit-by-digit"]
```

---

## Easy JavaScript code

```js
// ── Bitmask DP — Travelling Salesman Problem (TSP) sketch ─────
// n cities, dist[i][j] = road distance between city i and j
// dp[mask][i] = min cost to visit all cities in 'mask', ending at city i
function tsp(dist) {
  const n = dist.length;
  const FULL = (1 << n) - 1;              // all cities visited bitmask
  const INF = Infinity;

  // initialise table with Infinity
  const dp = Array.from({ length: 1 << n }, () => Array(n).fill(INF));
  dp[1][0] = 0;                            // start at city 0

  for (let mask = 1; mask <= FULL; mask++) {
    for (let u = 0; u < n; u++) {
      if (!(mask & (1 << u))) continue;   // u not in current mask, skip
      if (dp[mask][u] === INF) continue;

      for (let v = 0; v < n; v++) {
        if (mask & (1 << v)) continue;    // v already visited, skip
        const nextMask = mask | (1 << v);
        const newCost = dp[mask][u] + dist[u][v];
        if (newCost < dp[nextMask][v]) {
          dp[nextMask][v] = newCost;       // visit v next
        }
      }
    }
  }

  // complete the tour — return to city 0
  let ans = INF;
  for (let u = 1; u < n; u++) {
    if (dp[FULL][u] !== INF) {
      ans = Math.min(ans, dp[FULL][u] + dist[u][0]);
    }
  }
  return ans;
}

const dist = [
  [0, 10, 15, 20],
  [10, 0, 35, 25],
  [15, 35, 0, 30],
  [20, 25, 30, 0],
];
console.log(tsp(dist)); // 80  (0→1→3→2→0)
```

---

## Complexity

| Technique | Time | Space | Typical use |
|---|---|---|---|
| Bitmask DP | `O(2^n * n^2)` | `O(2^n * n)` | TSP, assignment; feasible for n up to ~20 |
| Tree DP | `O(n)` | `O(n)` | diameter, max independent set on tree |
| Digit DP | `O(digits * states)` | `O(digits * states)` | count numbers with property in range |
| DP on DAGs | `O(V + E)` | `O(V)` | longest path, topological order |
| Convex Hull Trick | `O(n)` amortised | `O(n)` | linear recurrence with slope optimisation |
| Knuth Optimisation | `O(n^2)` | `O(n^2)` | reduces interval DP from `O(n^3)` |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Travelling Salesman (TSP) | Bitmask DP `dp[mask][city]` | Hard |
| Shortest Path Visiting All Nodes | BFS + bitmask | Hard |
| Minimum Cost to Connect All Points | MST (not DP) but often paired | Medium |
| House Robber III (tree) | Tree DP `dp[node][rob/skip]` | Medium |
| Binary Tree Maximum Path Sum | Post-order DFS | Hard |
| Count Numbers with Unique Digits | Digit DP / combinatorics | Medium |
| Numbers At Most N Given Digit Set | Digit DP tight-bound | Hard |
| Longest Path in DAG | Topo sort + relax | Medium |
| Divide Chocolate (Convex Hull) | Slope trick / CHT | Hard |

---

## When to use / avoid

- **Bitmask DP:** use only when `n <= 20` — state space doubles with each extra element.
- **Tree DP:** whenever the problem has a tree structure and children's results combine into parents'.
- **Digit DP:** when counting integers up to `N` with a property that can be checked digit by digit.
- Avoid bitmask DP for large `n` — exponential blowup makes it impractical.

**Next:** [DP Techniques →](./07-techniques.md)
