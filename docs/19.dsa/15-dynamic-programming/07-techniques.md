---
id: dp-techniques
title: DP Techniques
sidebar_label: 7. DP Techniques
---

# 🛠️ DP Techniques

> **Definition:** DP Techniques are meta-strategies for implementing DP efficiently: **memoization** (top-down, recursive) vs **tabulation** (bottom-up, iterative), **rolling-array space optimisation**, and disciplined **state design** — choosing exactly what information to encode in each dimension.

**Real-world analogy:** Three ways to fill a spreadsheet: (1) calculate each cell on demand, caching results so you never recalculate; (2) fill every cell left-to-right, top-to-bottom from the start; (3) realise you only ever need the last two rows, so you throw away older rows and save memory.

---

## How it works

### Memoization (top-down)
1. Write a plain recursive function with parameters that define the state.
2. Before computing, check a `Map` — return the cached value if it exists.
3. Compute, store in the `Map`, return.

### Tabulation (bottom-up)
1. Allocate a table of size proportional to the state space.
2. Fill base cases.
3. Loop in an order that guarantees dependencies are filled before they are needed.
4. Read the answer from the table.

### Rolling-array optimisation
- If `dp[i]` only depends on `dp[i-1]` (and maybe `dp[i-2]`), replace the full array with two variables.
- If `dp[i][j]` only depends on `dp[i-1][j...]`, keep only two rows.

---

## Visual flow

```mermaid
flowchart LR
    Rec["Recursive solution\nO(exp) time"] --> Memo["Add memo Map\nO(states) time"]
    Memo --> Tab["Convert to loop\ntabulation"]
    Tab --> Roll["Drop old rows\nrolling array"]
    Roll --> Opt["Final: O(states) time\nO(min-dims) space"]
```

---

## Easy JavaScript code

```js
// ── Stage 1: plain recursion (exponential) ────────────────────
function fibRec(n) {
  if (n <= 1) return n;
  return fibRec(n - 1) + fibRec(n - 2); // overlapping calls!
}

// ── Stage 2: memoization — top-down ───────────────────────────
// Memoize with a Map keyed by state (here just a number, but for
// multi-dim state use JSON.stringify(state) as the key)
function fibMemo(n, memo = new Map()) {
  if (n <= 1) return n;
  if (memo.has(n)) return memo.get(n);   // cache hit
  const result = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);
  memo.set(n, result);
  return result;
}

// ── Stage 3: tabulation — bottom-up ───────────────────────────
function fibTab(n) {
  if (n <= 1) return n;
  const dp = Array(n + 1).fill(0);
  dp[1] = 1;
  for (let i = 2; i <= n; i++) {
    dp[i] = dp[i - 1] + dp[i - 2];      // read completed entries
  }
  return dp[n];
}

// ── Stage 4: rolling variables — O(1) space ───────────────────
function fibRolling(n) {
  if (n <= 1) return n;
  let prev2 = 0, prev1 = 1;
  for (let i = 2; i <= n; i++) {
    const curr = prev1 + prev2;
    prev2 = prev1;
    prev1 = curr;
  }
  return prev1;
}

console.log(fibRec(10));     // 55 (slow for large n)
console.log(fibMemo(50));    // 12586269025
console.log(fibTab(50));     // 12586269025
console.log(fibRolling(50)); // 12586269025
```

---

## State design checklist

| Question | Why it matters |
|---|---|
| What information do I need to make the next decision? | Defines your state dimensions |
| Can two different situations look the same from here? | If yes, they must both be in the state |
| Can any dimension be removed because it is derivable? | Fewer dims = smaller table |
| Is the state space small enough? | `O(states * transition)` must fit in time |

---

## Complexity

| Technique | Time | Space | When to use |
|---|---|---|---|
| Plain recursion | `O(2^n)` typical | `O(n)` stack | Never for overlapping subproblems |
| Memoization | `O(states)` | `O(states)` | Easy to write; good for sparse state spaces |
| Tabulation | `O(states)` | `O(states)` | No recursion overhead; better for dense states |
| Rolling array | `O(states)` | `O(1)` or `O(n)` | When only last 1-2 rows/values are needed |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Fibonacci Number | Memo → tab → rolling | Easy |
| Climbing Stairs | Rolling two variables | Easy |
| Longest Common Subsequence | Tabulation; rolling row optimisation | Medium |
| 0/1 Knapsack (1D) | Rolling right-to-left | Medium |
| Unique Paths | Rolling single row | Medium |
| Min Path Sum | In-place grid modification | Medium |
| Coin Change | Bottom-up 1D DP | Medium |
| Word Break | Memo with string key | Medium |
| Regular Expression Matching | State: `(i, j)` in two strings; memoize | Hard |
| Egg Drop Problem | State design challenge | Hard |

---

## When to use / avoid

- **Memoization:** prefer when the recursion tree is sparse (many states unreachable) or the recurrence is hard to order iteratively.
- **Tabulation:** prefer when all states will be visited — avoids call-stack overhead and hash-map lookups.
- **Rolling arrays:** always apply when `dp[i]` only looks back a fixed number of steps — it is a free space win.
- Avoid over-engineering state — start simple and only add dimensions when the simpler version produces wrong answers.
