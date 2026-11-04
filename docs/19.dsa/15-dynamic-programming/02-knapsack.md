---
id: dp-knapsack
title: 2D DP — Knapsack
sidebar_label: 2. Knapsack
---

# 🎒 2D DP — Knapsack

> **Definition:** Knapsack problems ask: given a set of items each with a **weight** and a **value**, which items to pick to maximise value without exceeding a weight capacity? The 2D DP table `dp[i][w]` stores the best value using the first `i` items with at most `w` capacity.

**Real-world analogy:** Packing a travel bag with a weight limit — you decide for each item: "take it and leave room for fewer others, or skip it and try to fill the space with something else?"

---

## How it works

1. Build a 2D table: rows = items (0 to n), cols = weight (0 to W).
2. Base case: `dp[0][w] = 0` for all `w` — no items, no value.
3. For each item `i` and each capacity `w`:
   - **Skip item i:** `dp[i][w] = dp[i-1][w]`
   - **Take item i** (if `weights[i] <= w`): `dp[i-1][w - weights[i]] + values[i]`
   - Take the max of both choices.
4. Answer is `dp[n][W]`.
5. **Space optimisation:** collapse rows into a single 1D array (iterate `w` right-to-left).

---

## Visual flow

```mermaid
flowchart TD
    Start["dp[0][w] = 0 for all w"] --> Loop["For each item i = 1..n"]
    Loop --> Inner["For each capacity w = 0..W"]
    Inner --> Skip["skip: dp[i-1][w]"]
    Inner --> Take["take: dp[i-1][w-wt[i]] + val[i]"]
    Skip --> Max["dp[i][w] = max(skip, take)"]
    Take --> Max
    Max --> Answer["Return dp[n][W]"]
```

---

## Easy JavaScript code

```js
// ── 0/1 Knapsack — full 2D table ─────────────────────────────
function knapsack01(weights, values, W) {
  const n = weights.length;
  // dp[i][w] = max value with first i items and capacity w
  const dp = Array.from({ length: n + 1 }, () => Array(W + 1).fill(0));

  for (let i = 1; i <= n; i++) {
    const wt = weights[i - 1];
    const val = values[i - 1];
    for (let w = 0; w <= W; w++) {
      dp[i][w] = dp[i - 1][w];                            // skip item i
      if (wt <= w) {
        dp[i][w] = Math.max(dp[i][w], dp[i - 1][w - wt] + val); // take
      }
    }
  }
  return dp[n][W];
}

// ── 0/1 Knapsack — 1D rolling array (space O(W)) ─────────────
function knapsack01Rolling(weights, values, W) {
  const dp = Array(W + 1).fill(0);

  for (let i = 0; i < weights.length; i++) {
    const wt = weights[i];
    const val = values[i];
    // iterate RIGHT-TO-LEFT so each item is used at most once
    for (let w = W; w >= wt; w--) {
      dp[w] = Math.max(dp[w], dp[w - wt] + val);
    }
  }
  return dp[W];
}

const weights = [1, 3, 4, 5];
const values  = [1, 4, 5, 7];
console.log(knapsack01(weights, values, 7));        // 9
console.log(knapsack01Rolling(weights, values, 7)); // 9
```

---

## Dry run — `weights=[1,3,4,5]`, `values=[1,4,5,7]`, `W=7`

| i \ w | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| 0 (none) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 1 (wt=1,v=1) | 0 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| 2 (wt=3,v=4) | 0 | 1 | 1 | 4 | 5 | 5 | 5 | 5 |
| 3 (wt=4,v=5) | 0 | 1 | 1 | 4 | 5 | 6 | 6 | 9 |
| 4 (wt=5,v=7) | 0 | 1 | 1 | 4 | 5 | 7 | 8 | 9 |

Answer: `dp[4][7] = 9` ✅ (items with weight 3+4, value 4+5).

---

## Complexity

| Variant | Time | Space | Notes |
|---|---|---|---|
| 0/1 Knapsack (2D) | `O(n * W)` | `O(n * W)` | full table |
| 0/1 Knapsack (1D) | `O(n * W)` | `O(W)` | right-to-left fill |
| Unbounded Knapsack | `O(n * W)` | `O(W)` | left-to-right fill |
| Fractional Knapsack | `O(n log n)` | `O(1)` | greedy, not DP |
| Multiple Knapsack | `O(n * W * k)` | `O(W)` | k copies of each item |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| 0/1 Knapsack | Classic 2D DP, items used at most once | Medium |
| Partition Equal Subset Sum | Knapsack: can we reach sum = total/2? | Medium |
| Subset Sum | Boolean knapsack variant | Medium |
| Target Sum (assign +/-) | Count subsets with given sum | Medium |
| Unbounded Knapsack | Left-to-right 1D fill | Medium |
| Coin Change (min) | Unbounded knapsack on coins | Medium |
| Coin Change II (ways) | Count unbounded combinations | Medium |
| Last Stone Weight II | Minimise difference — knapsack | Hard |
| Ones and Zeroes | 2D knapsack with two capacities | Medium |

---

## When to use / avoid

- Use whenever you must **select a subset** of items subject to one or more capacity constraints and want to maximise / count / check feasibility.
- Avoid when items are divisible (use greedy fractional knapsack instead) or when `W` is astronomically large (try meet-in-the-middle instead).

**Next:** [2D DP — Subsequence →](./03-subsequence.md)
