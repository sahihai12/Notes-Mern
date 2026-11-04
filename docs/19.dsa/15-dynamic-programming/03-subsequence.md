---
id: dp-subsequence
title: 2D DP — Subsequence
sidebar_label: 3. Subsequence
---

# 🧬 2D DP — Subsequence

import DPGridViz from '@site/src/components/dsa-viz/DPGridViz';

> **Definition:** Subsequence DP problems operate on **two strings** (or one string with itself). The table `dp[i][j]` encodes the answer for the first `i` characters of string `s` and the first `j` characters of string `t`. Matching characters shrink both indices; mismatches explore two sub-cases.

**Real-world analogy:** Diff tools (like `git diff`) find the Longest Common Subsequence of two file versions and highlight insertions and deletions — the classic LCS algorithm is the engine behind every diff viewer.

---

## 🎬 Watch it work

<DPGridViz demo="lcs" />

---

## How it works

1. Create a 2D table of size `(m+1) x (n+1)` initialised to 0.
2. If `s[i-1] === t[j-1]` — characters match: `dp[i][j] = dp[i-1][j-1] + 1`.
3. If they don't match: `dp[i][j] = max(dp[i-1][j], dp[i][j-1])` (drop one char from either string).
4. For **edit distance** replace "max" with "min + cost".
5. Read the answer from `dp[m][n]`.

---

## Visual flow

```mermaid
flowchart TD
    Init["dp[0][j] = 0, dp[i][0] = 0"] --> Loop["For i=1..m, j=1..n"]
    Loop --> Match{"s[i-1] === t[j-1]?"}
    Match -->|Yes| Diag["dp[i][j] = dp[i-1][j-1] + 1"]
    Match -->|No| Skip["dp[i][j] = max(dp[i-1][j], dp[i][j-1])"]
    Diag --> Answer["Return dp[m][n]"]
    Skip --> Answer
```

---

## Easy JavaScript code

```js
// ── Longest Common Subsequence ────────────────────────────────
// dp[i][j] = LCS length of s[0..i-1] and t[0..j-1]
function lcs(s, t) {
  const m = s.length, n = t.length;
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (s[i - 1] === t[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1;           // characters match
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]); // skip one char
      }
    }
  }
  return dp[m][n];
}

// ── Edit Distance (Levenshtein) ───────────────────────────────
// dp[i][j] = min operations to convert s[0..i-1] to t[0..j-1]
// operations: insert, delete, replace (each costs 1)
function editDistance(s, t) {
  const m = s.length, n = t.length;
  const dp = Array.from({ length: m + 1 }, (_, i) =>
    Array.from({ length: n + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0))
  );

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (s[i - 1] === t[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];                // no operation needed
      } else {
        dp[i][j] = 1 + Math.min(
          dp[i - 1][j],     // delete from s
          dp[i][j - 1],     // insert into s
          dp[i - 1][j - 1]  // replace
        );
      }
    }
  }
  return dp[m][n];
}

console.log(lcs("abcde", "ace"));          // 3  ("ace")
console.log(editDistance("horse", "ros")); // 3
```

---

## Dry run — LCS `"abcde"` vs `"ace"`

| | "" | a | c | e |
|---|---|---|---|---|
| **""** | 0 | 0 | 0 | 0 |
| **a** | 0 | 1 | 1 | 1 |
| **b** | 0 | 1 | 1 | 1 |
| **c** | 0 | 1 | 2 | 2 |
| **d** | 0 | 1 | 2 | 2 |
| **e** | 0 | 1 | 2 | **3** ✅ |

---

## Complexity

| Algorithm | Time | Space | Notes |
|---|---|---|---|
| LCS | `O(m * n)` | `O(m * n)` | or `O(min(m,n))` rolling |
| Shortest Common Supersequence | `O(m * n)` | `O(m * n)` | `m + n - LCS` |
| Edit Distance | `O(m * n)` | `O(m * n)` | or `O(n)` rolling |
| Distinct Subsequences | `O(m * n)` | `O(m * n)` | count paths |
| Wildcard Matching | `O(m * n)` | `O(m * n)` | `*` matches any sequence |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Longest Common Subsequence | Classic 2D DP | Medium |
| Longest Common Substring | Reset on mismatch (no max branch) | Medium |
| Shortest Common Supersequence | `m + n - LCS(s, t)` | Hard |
| Edit Distance | Insert / delete / replace min cost | Hard |
| Delete Operation for Two Strings | `m + n - 2 * LCS` | Medium |
| Distinct Subsequences | Count ways to embed `t` into `s` | Hard |
| Wildcard Matching | `*` = any sequence, `?` = any char | Hard |
| Regular Expression Matching | `.` and `*` with backtrack / DP | Hard |
| Interleaving String | Check if `s3 = interleave(s1, s2)` | Hard |
| Uncrossed Lines | Equivalent to LCS of two arrays | Medium |

---

## When to use / avoid

- Use when the problem compares or transforms **two sequences** character by character.
- Avoid for single-string problems without a natural "second string" — those usually fit 1D DP better.

**Next:** [2D DP — Grid →](./04-grid-dp.md)
