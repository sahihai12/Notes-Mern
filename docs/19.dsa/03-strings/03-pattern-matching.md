---
id: strings-pattern-matching
title: Pattern Matching
sidebar_label: 3. Pattern Matching
---

# 🔎 Pattern Matching

> **Definition:** Pattern matching finds all occurrences of a shorter string (the pattern) inside a longer string (the text). Naive search is O(n·m); smart algorithms like KMP reduce that to O(n+m) by never re-examining characters the pattern already told us about.

**Real-world analogy:** Searching for a word in a book. A naive reader starts from page one each time they hit a dead end. KMP is like a smarter reader who remembers the partial overlap they already read and picks up exactly where the mismatch happened.

---

## How it works — KMP

1. Build the **LPS (Longest Proper Prefix which is also Suffix)** table for the pattern in O(m).
2. Scan the text with pointer `i` and the pattern with pointer `j`.
3. On a match, advance both `i` and `j`.
4. On a mismatch with `j > 0`, jump `j` back to `lps[j-1]` — never move `i` backward.
5. On a mismatch with `j == 0`, just advance `i`.
6. Whenever `j == m`, a full match is found; record index `i - m`, then set `j = lps[j-1]`.

---

## Visual flow

```mermaid
flowchart TD
    Build["Build LPS table for pattern"] --> Scan["i = 0, j = 0"]
    Scan --> Cmp{"text[i] == pattern[j]?"}
    Cmp -->|Yes| BothAdv["i++, j++"]
    BothAdv --> Full{"j == m?"}
    Full -->|Yes| Found["Record match at i - m, j = lps[j-1]"]
    Found --> Cmp
    Full -->|No| Cmp
    Cmp -->|No| JGt0{"j > 0?"}
    JGt0 -->|Yes| Jump["j = lps[j-1]"]
    Jump --> Cmp
    JGt0 -->|No| IAdv["i++"]
    IAdv --> Done{"i >= n?"}
    Done -->|No| Cmp
    Done -->|Yes| Return(["Return all match indices"])
```

---

## Easy JavaScript code

```js
// KMP string search — returns array of start indices where pattern occurs in text
function kmpSearch(text, pattern) {
  const n = text.length;
  const m = pattern.length;
  const results = [];

  if (m === 0) return results;

  // --- Step 1: build the LPS (failure function) table ---
  // lps[i] = length of the longest proper prefix of pattern[0..i]
  //          that is also a suffix of pattern[0..i]
  const lps = new Array(m).fill(0);
  let len = 0; // length of the previous longest prefix-suffix
  let k = 1;

  while (k < m) {
    if (pattern[k] === pattern[len]) {
      len++;
      lps[k] = len; // found a longer prefix-suffix
      k++;
    } else if (len > 0) {
      len = lps[len - 1]; // fall back without incrementing k
    } else {
      lps[k] = 0; // no prefix-suffix at all
      k++;
    }
  }

  // --- Step 2: scan the text ---
  let i = 0; // pointer in text
  let j = 0; // pointer in pattern

  while (i < n) {
    if (text[i] === pattern[j]) {
      i++;
      j++;
    }

    if (j === m) {
      results.push(i - j); // full match — record start index
      j = lps[j - 1];      // look for overlapping matches
    } else if (i < n && text[i] !== pattern[j]) {
      if (j > 0) {
        j = lps[j - 1]; // jump back using LPS; do NOT increment i
      } else {
        i++; // no overlap possible, advance text pointer
      }
    }
  }

  return results;
}

console.log(kmpSearch("ababcababcabc", "ababc")); // [0, 5]
console.log(kmpSearch("aaaaaa", "aaa"));          // [0, 1, 2, 3]
```

---

## Dry run — LPS for `"ababc"`

| index | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| char | a | b | a | b | c |
| lps | 0 | 0 | 1 | 2 | 0 |

At index 2, `"a"` matches prefix `"a"` → lps = 1. At index 3, `"ab"` matches prefix `"ab"` → lps = 2.

---

## Complexity

| Case | Time | Why |
|---|---|---|
| LPS build | O(m) | single pass over the pattern |
| Text scan | O(n) | `i` never goes backward |
| Total | **O(n+m)** | sum of both phases |

- **Space:** O(m) for the LPS array; O(k) for the list of match indices where `k` is the number of matches.

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| KMP string search | Build LPS table, scan without backtracking | Medium |
| Rabin-Karp rolling hash | Hash pattern; slide hash over text in O(1) | Medium |
| Z-algorithm | Z-array stores match length at each position | Medium |
| Boyer-Moore (concept) | Bad-character and good-suffix heuristics skip comparisons | Hard |

---

## 💡 Full Solutions

### KMP string search

**Problem.** Given a text and a pattern, return every start index in the text where the pattern occurs (including overlapping occurrences), in linear time.

**Approach.**
- Precompute the `LPS` (Longest Proper Prefix which is also Suffix) array for the pattern in `O(m)`.
- Scan the text with pointers `i` (text) and `j` (pattern); the text pointer `i` never moves backward.
- On a mismatch, jump `j` to `lps[j-1]` instead of restarting; when `j === m` a match ends at `i - m`.

```js
// KMP: return all start indices where `pattern` occurs in `text`.
function kmpSearch(text, pattern) {
  const n = text.length,
    m = pattern.length;
  const res = [];
  if (m === 0) return res;

  // Build LPS: lps[k] = length of longest proper prefix of pattern[0..k]
  // that is also a suffix of pattern[0..k].
  const lps = new Array(m).fill(0);
  let len = 0,
    k = 1;
  while (k < m) {
    if (pattern[k] === pattern[len]) {
      lps[k++] = ++len;
    } else if (len > 0) {
      len = lps[len - 1]; // fall back, don't advance k
    } else {
      lps[k++] = 0;
    }
  }

  // Scan text.
  let i = 0,
    j = 0;
  while (i < n) {
    if (text[i] === pattern[j]) {
      i++;
      j++;
      if (j === m) {
        res.push(i - j); // full match
        j = lps[j - 1]; // continue for overlaps
      }
    } else if (j > 0) {
      j = lps[j - 1]; // reuse partial match, keep i fixed
    } else {
      i++;
    }
  }
  return res;
}

console.log(kmpSearch("ababcababcabc", "ababc")); // expected: [0, 5]
console.log(kmpSearch("aaaaaa", "aaa")); // expected: [0, 1, 2, 3]
```

**Complexity.** Time `O(n + m)`, Space `O(m)`.

---

### Rabin-Karp rolling hash

**Problem.** Return every start index where `pattern` occurs in `text`, using a hash so that each window comparison is amortized `O(1)`.

**Approach.**
- Treat each length-`m` window as a base-`b` number modulo a large prime; hash collisions are resolved with a direct character check.
- Slide the window one char at a time: subtract the leaving char's contribution, multiply by base, add the entering char — this "rolls" the hash in `O(1)`.
- Compare hashes first; only compare the actual substring when hashes are equal to guard against collisions.

```js
// Rabin-Karp: all start indices of `pattern` in `text`.
function rabinKarp(text, pattern) {
  const n = text.length,
    m = pattern.length;
  const res = [];
  if (m === 0 || m > n) return res;

  const BASE = 256; // alphabet size
  const MOD = 1_000_000_007; // large prime to limit collisions

  // highPow = BASE^(m-1) % MOD, used to remove the leading char.
  let highPow = 1;
  for (let i = 0; i < m - 1; i++) highPow = (highPow * BASE) % MOD;

  let patHash = 0,
    winHash = 0;
  for (let i = 0; i < m; i++) {
    patHash = (patHash * BASE + pattern.charCodeAt(i)) % MOD;
    winHash = (winHash * BASE + text.charCodeAt(i)) % MOD;
  }

  for (let i = 0; i + m <= n; i++) {
    if (patHash === winHash && text.substr(i, m) === pattern) {
      res.push(i); // hash matched and verified
    }
    if (i + m < n) {
      // Roll: drop text[i], add text[i+m].
      winHash =
        ((winHash - text.charCodeAt(i) * highPow) * BASE + text.charCodeAt(i + m)) % MOD;
      winHash = ((winHash % MOD) + MOD) % MOD; // keep non-negative
    }
  }
  return res;
}

console.log(rabinKarp("abracadabra", "abra")); // expected: [0, 7]
console.log(rabinKarp("aaaaa", "aa")); // expected: [0, 1, 2, 3]
```

**Complexity.** Time `O(n + m)` average (worst case `O(n·m)` under adversarial collisions), Space `O(1)`.

---

### Z-algorithm

**Problem.** Compute the `Z-array` of a string, where `z[i]` is the length of the longest substring starting at `i` that is also a prefix of the string; use it to find all matches of a pattern.

**Approach.**
- Maintain a `[l, r]` window that is the rightmost prefix-match seen so far.
- For each `i`, initialize `z[i]` from the mirror position `i - l` when inside the window, then extend by direct comparison.
- To search, build the Z-array of `pattern + separator + text`; any `z[i] === m` marks a match in the text.

```js
// Build the Z-array of a string.
function zArray(s) {
  const n = s.length;
  const z = new Array(n).fill(0);
  let l = 0,
    r = 0;
  for (let i = 1; i < n; i++) {
    if (i < r) z[i] = Math.min(r - i, z[i - l]); // reuse mirror value
    while (i + z[i] < n && s[z[i]] === s[i + z[i]]) z[i]++; // extend
    if (i + z[i] > r) {
      l = i;
      r = i + z[i];
    } // update window
  }
  return z;
}

// Find all occurrences of `pattern` in `text` via the Z-array.
function zSearch(text, pattern) {
  const sep = " "; // a char guaranteed absent from inputs
  const combined = pattern + sep + text;
  const z = zArray(combined);
  const m = pattern.length;
  const res = [];
  for (let i = m + 1; i < combined.length; i++) {
    if (z[i] === m) res.push(i - m - 1); // map back to text index
  }
  return res;
}

console.log(zArray("aabxaabxcaabxaabxay")); // expected: prefix-match lengths per index
console.log(zSearch("ababcababc", "abc")); // expected: [2, 7]
```

**Complexity.** Time `O(n + m)`, Space `O(n + m)`.

---

### Boyer-Moore (concept)

**Problem.** Search for `pattern` in `text` while skipping large chunks of the text on mismatches, using the bad-character heuristic (a compact, correct version of the full Boyer-Moore idea).

**Approach.**
- Align the pattern with the text and compare from the pattern's **right end** toward the left.
- On a mismatch at text char `c`, shift the pattern so its last occurrence of `c` lines up; if `c` is not in the pattern, skip past it entirely.
- This bad-character rule alone is sublinear in practice; the full algorithm also adds the good-suffix rule (omitted here for brevity).

```js
// Boyer-Moore with the bad-character heuristic only.
// Simplification: good-suffix rule is omitted; still correct, just fewer skips.
function boyerMoore(text, pattern) {
  const n = text.length,
    m = pattern.length;
  const res = [];
  if (m === 0 || m > n) return res;

  // last[c] = rightmost index of char c in the pattern, or -1.
  const last = new Map();
  for (let i = 0; i < m; i++) last.set(pattern[i], i);

  let s = 0; // shift of the pattern relative to the text
  while (s <= n - m) {
    let j = m - 1;
    while (j >= 0 && pattern[j] === text[s + j]) j--; // compare right-to-left
    if (j < 0) {
      res.push(s); // full match
      s += 1; // shift by 1 to find overlaps
    } else {
      const lastOcc = last.has(text[s + j]) ? last.get(text[s + j]) : -1;
      s += Math.max(1, j - lastOcc); // bad-character shift
    }
  }
  return res;
}

console.log(boyerMoore("HERE IS A SIMPLE EXAMPLE", "EXAMPLE")); // expected: [17]
console.log(boyerMoore("aabaabaab", "aab")); // expected: [0, 3, 6]
```

**Complexity.** Time `O(n·m)` worst case, sublinear on average (`~O(n/m)` best case); Space `O(k)` for the bad-character map, where `k` is the alphabet size.

---

## When to use / avoid

- ✅ Finding a pattern in a large text many times — KMP and Rabin-Karp both run in O(n+m).
- ✅ Rabin-Karp is especially good when you have multiple patterns (combine with a set of hashes).
- ❌ One-off searches in small strings — `text.includes(pattern)` or `indexOf` is fine; engines use Boyer-Moore internally.

**Next:** [Palindrome →](./04-palindrome.md)
