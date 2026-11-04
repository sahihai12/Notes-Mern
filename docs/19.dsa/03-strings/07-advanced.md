---
id: strings-advanced
title: Advanced Strings
sidebar_label: 7. Advanced Strings
---

# 🧠 Advanced Strings

> **Definition:** Advanced string problems combine DP, automata, or suffix data structures to solve tasks that simpler patterns cannot handle in polynomial time — edit distance, multi-pattern search, optimal string decomposition, and more.

**Real-world analogy:** A spell-checker does not just ask "does this word exist?" — it finds the closest real word by computing how many single-character edits (insert, delete, replace) separate your typo from every dictionary entry. That is edit distance.

---

## How it works — edit distance (DP)

1. Build a 2-D table `dp[i][j]` = minimum edits to convert `word1[0..i-1]` into `word2[0..j-1]`.
2. Base cases: `dp[i][0] = i` (delete all), `dp[0][j] = j` (insert all).
3. Recurrence: if characters match, `dp[i][j] = dp[i-1][j-1]`; otherwise `dp[i][j] = 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])` for delete, insert, replace.
4. Answer is `dp[m][n]`.

---

## Visual flow

```mermaid
flowchart TD
    Init["Fill dp[i][0] = i and dp[0][j] = j"] --> Fill["Fill dp row by row"]
    Fill --> Char{"word1[i-1] == word2[j-1]?"}
    Char -->|Yes| Diag["dp[i][j] = dp[i-1][j-1]"]
    Char -->|No| MinOp["dp[i][j] = 1 + min of delete, insert, replace"]
    Diag --> Next["Move to next cell"]
    MinOp --> Next
    Next --> Done{"All cells filled?"}
    Done -->|No| Fill
    Done -->|Yes| Return(["Return dp[m][n]"])
```

---

## Easy JavaScript code

```js
// Edit Distance (Levenshtein) — minimum insert, delete, replace operations
function minDistance(word1, word2) {
  const m = word1.length;
  const n = word2.length;

  // dp[i][j] = min edits to turn word1[0..i-1] into word2[0..j-1]
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));

  // base cases: convert to/from empty string
  for (let i = 0; i <= m; i++) dp[i][0] = i; // delete all of word1
  for (let j = 0; j <= n; j++) dp[0][j] = j; // insert all of word2

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (word1[i - 1] === word2[j - 1]) {
        // characters match — no new operation needed
        dp[i][j] = dp[i - 1][j - 1];
      } else {
        dp[i][j] =
          1 +
          Math.min(
            dp[i - 1][j],     // delete from word1
            dp[i][j - 1],     // insert into word1
            dp[i - 1][j - 1]  // replace
          );
      }
    }
  }

  return dp[m][n]; // bottom-right cell is the final answer
}

console.log(minDistance("horse", "ros"));    // 3
console.log(minDistance("intention", "execution")); // 5
console.log(minDistance("", "abc"));         // 3
```

---

## Dry run — `"horse"` → `"ros"`

|  | `""` | r | o | s |
|---|---|---|---|---|
| `""` | 0 | 1 | 2 | 3 |
| h | 1 | 1 | 2 | 3 |
| o | 2 | 2 | 1 | 2 |
| r | 3 | 2 | 2 | 2 |
| s | 4 | 3 | 3 | 2 |
| e | 5 | 4 | 4 | 3 |

Answer: `dp[5][3] = 3`.

---

## Complexity

| Case | Time | Why |
|---|---|---|
| Edit distance | O(m · n) | fill every cell in the m × n table |
| Suffix array build | O(n log n) | prefix-doubling sort |
| Aho-Corasick build | O(sum of pattern lengths) | trie + BFS failure links |
| Aho-Corasick search | O(n + matches) | single pass over text |

- **Space:** O(m · n) for edit distance; optimise to O(min(m,n)) with rolling rows.

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Edit distance | 2-D DP — delete, insert, replace recurrence | Medium |
| Wildcard matching (`?` and `*`) | 2-D DP similar to edit distance | Hard |
| Regex matching (`.` and `*`) | 2-D DP with star look-back | Hard |
| Decode string (e.g. `"3[a2[bc]]"`) | Stack — push counts and partial results | Medium |
| Suffix array + LCP | Prefix-doubling sort + Kasai's LCP algorithm | Hard |

---

## 💡 Full Solutions

### Edit distance

**Problem.** Given two strings `word1` and `word2`, return the minimum number of single-character operations (insert, delete, replace) needed to convert `word1` into `word2`.

**Approach.**
- Build a table `dp[i][j]` = minimum edits to turn the first `i` chars of `word1` into the first `j` chars of `word2`.
- Base cases: `dp[i][0] = i` (delete all), `dp[0][j] = j` (insert all).
- If the current characters match, carry the diagonal `dp[i-1][j-1]`; otherwise take `1 + min(delete, insert, replace)`.

```js
// Edit distance (Levenshtein) via bottom-up DP
function minDistance(word1, word2) {
  const m = word1.length, n = word2.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));

  for (let i = 0; i <= m; i++) dp[i][0] = i; // delete all of word1
  for (let j = 0; j <= n; j++) dp[0][j] = j; // insert all of word2

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (word1[i - 1] === word2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1]; // match — no cost
      } else {
        dp[i][j] = 1 + Math.min(
          dp[i - 1][j],     // delete
          dp[i][j - 1],     // insert
          dp[i - 1][j - 1]  // replace
        );
      }
    }
  }
  return dp[m][n];
}

console.log(minDistance("horse", "ros")); // expected: 3
```

**Complexity.** Time `O(m * n)`, Space `O(m * n)` (reducible to `O(min(m, n))` with rolling rows).

---

### Wildcard matching (`?` and `*`)

**Problem.** Given an input string `s` and a pattern `p` where `?` matches any single character and `*` matches any sequence (including empty), return whether `p` matches the entire `s`.

**Approach.**
- `dp[i][j]` = does `p[0..j-1]` match `s[0..i-1]`.
- `dp[0][0] = true`; a leading run of `*` can match the empty string, so `dp[0][j] = dp[0][j-1]` when `p[j-1]` is `*`.
- On `*`: either it matches empty (`dp[i][j-1]`) or absorbs one more char of `s` (`dp[i-1][j]`).
- On `?` or an exact character match: inherit the diagonal `dp[i-1][j-1]`.

```js
// Wildcard matching: '?' = any single char, '*' = any sequence
function isMatchWildcard(s, p) {
  const m = s.length, n = p.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(false));
  dp[0][0] = true;

  // empty s can match a pattern of only '*'
  for (let j = 1; j <= n; j++) {
    if (p[j - 1] === "*") dp[0][j] = dp[0][j - 1];
  }

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (p[j - 1] === "*") {
        // '*' matches empty (dp[i][j-1]) OR consumes s[i-1] (dp[i-1][j])
        dp[i][j] = dp[i][j - 1] || dp[i - 1][j];
      } else if (p[j - 1] === "?" || p[j - 1] === s[i - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      }
    }
  }
  return dp[m][n];
}

console.log(isMatchWildcard("adceb", "*a*b")); // expected: true
```

**Complexity.** Time `O(m * n)`, Space `O(m * n)`.

---

### Regex matching (`.` and `*`)

**Problem.** Given an input string `s` and a pattern `p` where `.` matches any single character and `*` matches zero or more of the preceding element, return whether `p` matches the entire `s`.

**Approach.**
- `dp[i][j]` = does `p[0..j-1]` match `s[0..i-1]`.
- Unlike wildcard, `*` here binds to the char before it, so it always comes as a pair `x*`.
- `x*` matching zero occurrences is `dp[i][j-2]`; matching one more occurrence requires the preceding pattern char (`.` or `p[j-2]`) to match `s[i-1]`, giving `dp[i-1][j]`.
- A plain `.` or exact match inherits the diagonal.

```js
// Regex matching: '.' = any single char, '*' = zero or more of preceding element
function isMatchRegex(s, p) {
  const m = s.length, n = p.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(false));
  dp[0][0] = true;

  // patterns like a*, a*b*, a*b*c* can match empty s
  for (let j = 2; j <= n; j++) {
    if (p[j - 1] === "*") dp[0][j] = dp[0][j - 2];
  }

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (p[j - 1] === "*") {
        // zero occurrences of the preceding element
        dp[i][j] = dp[i][j - 2];
        // or one-more occurrence if preceding pattern char matches s[i-1]
        if (p[j - 2] === "." || p[j - 2] === s[i - 1]) {
          dp[i][j] = dp[i][j] || dp[i - 1][j];
        }
      } else if (p[j - 1] === "." || p[j - 1] === s[i - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      }
    }
  }
  return dp[m][n];
}

console.log(isMatchRegex("aab", "c*a*b")); // expected: true
```

**Complexity.** Time `O(m * n)`, Space `O(m * n)`.

---

### Decode string (e.g. `"3[a2[bc]]"`)

**Problem.** Decode a string encoded as `k[encoded]`, meaning the bracketed substring repeats `k` times, with arbitrary nesting, and return the expanded text.

**Approach.**
- Walk the string with two stacks: one for pending repeat counts, one for the partial string built so far.
- On a digit, accumulate the current number.
- On `[`, push the current count and current string, then reset both.
- On `]`, pop the count and the previous string, and append the current string repeated that many times.

```js
// Decode nested run-length strings like "3[a2[bc]]"
function decodeString(s) {
  const countStack = [];
  const strStack = [];
  let current = "";
  let num = 0;

  for (const ch of s) {
    if (ch >= "0" && ch <= "9") {
      num = num * 10 + (ch.charCodeAt(0) - 48); // build multi-digit count
    } else if (ch === "[") {
      countStack.push(num);      // save repeat count for this level
      strStack.push(current);    // save text built before this bracket
      num = 0;
      current = "";
    } else if (ch === "]") {
      const repeat = countStack.pop();
      const prev = strStack.pop();
      current = prev + current.repeat(repeat); // expand this level
    } else {
      current += ch;             // ordinary character
    }
  }
  return current;
}

console.log(decodeString("3[a2[bc]]")); // expected: abcbcabcbcabcbc
```

**Complexity.** Time `O(N)` where `N` is the length of the decoded output, Space `O(N)`.

---

### Suffix array + LCP

**Problem.** Build the suffix array of a string (the sorted order of all its suffixes by starting index) and its LCP array (the length of the longest common prefix between each pair of adjacent suffixes in that sorted order).

**Approach.**
- Build the suffix array by prefix-doubling: sort suffixes by their first `k` characters using existing rank pairs `(rank[i], rank[i+k])`, doubling `k` each round.
- Compute LCP with Kasai's algorithm: walk the original string in index order, reuse the previous overlap length minus one instead of recomputing from scratch.
- Simplification: the sort inside each doubling round below uses a comparison sort for readability, giving `O(n log^2 n)` overall rather than the `O(n log n)` radix-sort variant.

```js
// Suffix array via prefix-doubling + LCP via Kasai's algorithm
function buildSuffixArray(s) {
  const n = s.length;
  const sa = [...Array(n).keys()];           // suffix start indices
  let rank = s.split("").map((c) => c.charCodeAt(0));
  const tmp = new Array(n).fill(0);

  for (let k = 1; k < n; k *= 2) {
    // sort by (rank[i], rank[i+k]) pair
    const cmp = (a, b) => {
      if (rank[a] !== rank[b]) return rank[a] - rank[b];
      const ra = a + k < n ? rank[a + k] : -1;
      const rb = b + k < n ? rank[b + k] : -1;
      return ra - rb;
    };
    sa.sort(cmp);

    // re-rank suffixes based on new sorted order
    tmp[sa[0]] = 0;
    for (let i = 1; i < n; i++) {
      tmp[sa[i]] = tmp[sa[i - 1]] + (cmp(sa[i - 1], sa[i]) < 0 ? 1 : 0);
    }
    for (let i = 0; i < n; i++) rank[i] = tmp[i];
    if (rank[sa[n - 1]] === n - 1) break; // all ranks unique — done early
  }
  return sa;
}

function buildLCP(s, sa) {
  const n = s.length;
  const rank = new Array(n).fill(0);
  for (let i = 0; i < n; i++) rank[sa[i]] = i; // position of suffix i in sa
  const lcp = new Array(n).fill(0);
  let h = 0;

  for (let i = 0; i < n; i++) {
    if (rank[i] > 0) {
      const j = sa[rank[i] - 1]; // previous suffix in sorted order
      while (i + h < n && j + h < n && s[i + h] === s[j + h]) h++;
      lcp[rank[i]] = h;          // overlap with the preceding suffix
      if (h > 0) h--;            // Kasai: overlap drops by at most 1 next step
    } else {
      h = 0;
    }
  }
  return lcp;
}

const text = "banana";
const sa = buildSuffixArray(text);
const lcp = buildLCP(text, sa);
// sorted suffixes: a, ana, anana, banana, na, nana
console.log(sa.join(",")); // expected: 5,3,1,0,4,2
console.log(lcp.join(",")); // expected: 0,1,3,0,0,2
```

**Complexity.** Time `O(n log^2 n)` to build the suffix array (comparison-sort variant) plus `O(n)` for LCP, Space `O(n)`.

---

## When to use / avoid

- ✅ Edit distance when the problem asks for minimum cost to transform one string into another.
- ✅ Aho-Corasick when you need to search for many patterns simultaneously in a single text pass.
- ✅ Suffix arrays for problems involving all substrings (longest common substring, repeated substrings).
- ❌ Do not implement Aho-Corasick for a single-pattern search — KMP is simpler and equivalent.
