---
id: dp-grid-dp
title: 2D DP — Grid
sidebar_label: 4. Grid DP
---

# 🗺️ 2D DP — Grid

> **Definition:** Grid DP problems place a robot or traveller on an `m x n` matrix. The state `dp[r][c]` stores the answer (path count, minimum cost, etc.) to reach cell `(r, c)`. Moves are typically right and down only, which makes the recurrence straightforward.

**Real-world analogy:** A delivery drone flying over a city grid — it can only move right or down. To count all routes to the warehouse, or find the cheapest fuel path, you add up contributions from the cell above and the cell to the left.

---

## How it works

1. Define `dp[r][c]` — e.g. "number of unique paths" or "min cost to reach `(r,c)`".
2. Base case: `dp[0][c] = 1` and `dp[r][0] = 1` for unique paths (only one way to reach any edge cell).
3. Recurrence: `dp[r][c] = dp[r-1][c] + dp[r][c-1]` (count) or `min(dp[r-1][c], dp[r][c-1]) + grid[r][c]` (min cost).
4. Mark blocked cells (`grid[r][c] === 1`) as 0.
5. Answer: `dp[m-1][n-1]`.

---

## Visual flow

```mermaid
flowchart TD
    Init["Fill row 0 and col 0 (base cases)"] --> Loop["For r=1..m-1, c=1..n-1"]
    Loop --> Block{"Cell blocked?"}
    Block -->|Yes| Zero["dp[r][c] = 0"]
    Block -->|No| Rec["dp[r][c] = dp[r-1][c] + dp[r][c-1]"]
    Zero --> Next["Next cell"]
    Rec --> Next
    Next --> Answer["Return dp[m-1][n-1]"]
```

---

## Easy JavaScript code

```js
// ── Unique Paths (no obstacles) ───────────────────────────────
// dp[r][c] = number of paths from (0,0) to (r,c) moving right or down
function uniquePaths(m, n) {
  const dp = Array.from({ length: m }, () => Array(n).fill(1));
  // first row and col already 1 — only one way to traverse edges

  for (let r = 1; r < m; r++) {
    for (let c = 1; c < n; c++) {
      dp[r][c] = dp[r - 1][c] + dp[r][c - 1]; // from above + from left
    }
  }
  return dp[m - 1][n - 1];
}

// ── Min Path Sum ──────────────────────────────────────────────
// dp[r][c] = minimum cost to reach (r,c) from (0,0)
function minPathSum(grid) {
  const m = grid.length, n = grid[0].length;
  const dp = Array.from({ length: m }, (_, r) =>
    Array.from({ length: n }, (_, c) => grid[r][c])
  );

  // fill first column — can only come from above
  for (let r = 1; r < m; r++) dp[r][0] += dp[r - 1][0];
  // fill first row — can only come from the left
  for (let c = 1; c < n; c++) dp[0][c] += dp[0][c - 1];

  for (let r = 1; r < m; r++) {
    for (let c = 1; c < n; c++) {
      dp[r][c] += Math.min(dp[r - 1][c], dp[r][c - 1]); // cheaper neighbour
    }
  }
  return dp[m - 1][n - 1];
}

console.log(uniquePaths(3, 7)); // 28
console.log(minPathSum([[1,3,1],[1,5,1],[4,2,1]])); // 7
```

---

## Dry run — Min Path Sum `[[1,3,1],[1,5,1],[4,2,1]]`

| | c=0 | c=1 | c=2 |
|---|---|---|---|
| r=0 | 1 | 4 | 5 |
| r=1 | 2 | 7 | 6 |
| r=2 | 6 | 8 | **7** ✅ |

Path: `1 → 3 → 1 → 1 → 1` = 7.

---

## Complexity

| Algorithm | Time | Space | Notes |
|---|---|---|---|
| Unique Paths I | `O(m * n)` | `O(m * n)` | or `O(n)` rolling |
| Unique Paths II | `O(m * n)` | `O(m * n)` | blocked cells = 0 |
| Min Path Sum | `O(m * n)` | `O(m * n)` | or in-place `O(1)` extra |
| Triangle | `O(n^2)` | `O(n)` | bottom-up 1D |
| Dungeon Game | `O(m * n)` | `O(m * n)` | fill bottom-right to top-left |
| Cherry Pickup | `O(n^3)` | `O(n^2)` | two simultaneous paths |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Unique Paths I | Simple right+down grid count | Medium |
| Unique Paths II | Same but skip obstacles | Medium |
| Min Path Sum | Accumulate cost from top-left | Medium |
| Triangle (min path) | Bottom-up 1D DP | Medium |
| Dungeon Game | Reverse DP from bottom-right | Hard |
| Max Gold in Grid | DFS with backtracking (no DP) | Medium |
| Cherry Pickup I | Two-robot simultaneous DP `O(n^3)` | Hard |
| Cherry Pickup II | Column-pair DP `O(m * n^2)` | Hard |
| Number of Paths with Max Score | Track count + value together | Hard |

---

## When to use / avoid

- Use when movement on the grid is **directionally constrained** (right + down, or any fixed set of moves).
- Avoid when the robot can revisit cells — memoised DFS or BFS is usually better then.

**Next:** [Partition DP →](./05-partition-dp.md)
