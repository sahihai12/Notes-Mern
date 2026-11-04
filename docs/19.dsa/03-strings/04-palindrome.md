---
id: strings-palindrome
title: Palindrome
sidebar_label: 4. Palindrome
---

# 🪞 Palindrome

> **Definition:** A palindrome reads the same forwards and backwards. The core technique for finding the *longest* palindromic substring is **expand from center** — treat each character (and each gap between characters) as a potential center and expand outward while the two sides match.

**Real-world analogy:** Standing between two facing mirrors — each reflection is a perfect copy of the one behind you. The further you step from center, the more quickly a mismatch breaks the symmetry.

---

## How it works — expand from center

1. Iterate over every index `i` from 0 to n-1.
2. For each `i`, do **two** expansions: one for odd-length palindromes (center at `i`) and one for even-length (center between `i` and `i+1`).
3. In each expansion, grow `left` and `right` outward as long as `s[left] == s[right]`.
4. Record the longest palindrome seen across all centers.

---

## Visual flow

```mermaid
flowchart TD
    Start(["i = 0"]) --> OddExp["Expand odd: center at i"]
    OddExp --> EvenExp["Expand even: center between i and i+1"]
    EvenExp --> Best["Update best if longer palindrome found"]
    Best --> Next{"i < n-1?"}
    Next -->|Yes| Inc["i++"] --> OddExp
    Next -->|No| Return(["Return longest palindrome"])
```

---

## Easy JavaScript code

```js
// Longest Palindromic Substring — expand from center, O(n²) time O(1) space
function longestPalindrome(s) {
  if (s.length === 0) return "";

  let start = 0; // start index of the best palindrome found
  let maxLen = 1; // length of the best palindrome found

  // Helper: expand around a given center and return the palindrome length
  function expand(left, right) {
    // keep expanding while within bounds and characters match
    while (left >= 0 && right < s.length && s[left] === s[right]) {
      left--;
      right++;
    }
    // when loop exits, [left+1 .. right-1] is the palindrome
    return right - left - 1;
  }

  for (let i = 0; i < s.length; i++) {
    // odd-length palindrome — single character center
    const oddLen = expand(i, i);
    // even-length palindrome — gap between i and i+1 as center
    const evenLen = expand(i, i + 1);

    const best = Math.max(oddLen, evenLen);

    if (best > maxLen) {
      maxLen = best;
      // recover the start index from the center and length
      start = i - Math.floor((best - 1) / 2);
    }
  }

  return s.substring(start, start + maxLen);
}

console.log(longestPalindrome("babad"));   // "bab" (or "aba")
console.log(longestPalindrome("cbbd"));    // "bb"
console.log(longestPalindrome("racecar")); // "racecar"
```

---

## Dry run — `"babad"`

| Center | Expansion | Palindrome |
|---|---|---|
| `b` (i=0) | only itself | `"b"` len=1 |
| `a` (i=1) | b==b? no left neighbor | `"a"` len=1 |
| `b` (i=2) | a==a ✅, then out of bounds | `"aba"` len=3 |
| `a` (i=3) | b==b ✅ | `"bab"` len=3 |
| `d` (i=4) | only itself | `"d"` len=1 |

Best: length 3 → `"bab"` (start=1).

---

## Complexity

| Case | Time | Why |
|---|---|---|
| Best | O(n) | no palindromes longer than 1 — each expansion stops immediately |
| Average | O(n²) | nested expansion for each center |
| Worst | O(n²) | all-same string like `"aaaa"` — max expansion every center |

- **Space:** O(1) — expand in-place, no extra arrays.
- Manacher's algorithm achieves O(n) time by reusing previously computed expansion lengths.

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Longest palindromic substring | Expand from center (odd + even) | Medium |
| Manacher's O(n) longest palindrome | Mirror property to avoid redundant expansions | Hard |
| Palindrome partitioning | DP table of palindrome substrings + backtracking | Medium |
| Palindrome pairs | HashMap of reversed words; check prefix/suffix splits | Hard |

---

## 💡 Full Solutions

### Longest palindromic substring

**Problem.** Given a string `s`, return the longest contiguous substring of `s` that is a palindrome.

**Approach.**
- Treat every index as a potential center; a palindrome can have an odd length (single-char center) or an even length (center sits in the gap between two chars).
- For each center, expand `left`/`right` outward while the characters match and stay in bounds.
- Track the longest span seen and slice it out at the end.

```js
// Longest Palindromic Substring — expand from center, O(n^2) time
function longestPalindrome(s) {
  if (s.length === 0) return "";
  let start = 0, maxLen = 1;

  function expand(left, right) {
    while (left >= 0 && right < s.length && s[left] === s[right]) {
      left--;
      right++;
    }
    return right - left - 1; // length of palindrome [left+1 .. right-1]
  }

  for (let i = 0; i < s.length; i++) {
    const best = Math.max(expand(i, i), expand(i, i + 1));
    if (best > maxLen) {
      maxLen = best;
      start = i - Math.floor((best - 1) / 2); // recover start from center
    }
  }
  return s.substring(start, start + maxLen);
}

console.log(longestPalindrome("babad")); // expected: "bab" (or "aba")
```

**Complexity.** Time `O(n^2)`, Space `O(1)`.

---

### Manacher's O(n) longest palindrome

**Problem.** Find the longest palindromic substring in `O(n)` time by reusing previously computed palindrome radii instead of re-expanding from scratch.

**Approach.**
- Transform `s` into `t` by inserting a separator (`#`) between every character (and at the ends). This makes every palindrome odd-length, unifying the odd/even cases.
- Maintain a `center` and `right` boundary of the rightmost palindrome found so far. For each position `i`, initialise its radius `p[i]` from its mirror `2*center - i` (bounded by `right - i`), then expand further.
- The maximum radius in `p` maps directly back to the answer in the original string.

```js
// Manacher's algorithm — longest palindromic substring in O(n)
function manacher(s) {
  if (s.length === 0) return "";
  // transform: "abc" -> "^#a#b#c#$" using sentinels to avoid bounds checks
  const t = "^#" + s.split("").join("#") + "#$";
  const n = t.length;
  const p = new Array(n).fill(0); // p[i] = radius of palindrome centered at i
  let center = 0, right = 0;

  for (let i = 1; i < n - 1; i++) {
    const mirror = 2 * center - i;
    if (i < right) {
      p[i] = Math.min(right - i, p[mirror]); // reuse mirror's radius
    }
    // attempt to expand past the current radius
    while (t[i + p[i] + 1] === t[i - p[i] - 1]) {
      p[i]++;
    }
    // if expanded past right, move center/right forward
    if (i + p[i] > right) {
      center = i;
      right = i + p[i];
    }
  }

  // find max radius and map back to original string index
  let maxLen = 0, centerIndex = 0;
  for (let i = 1; i < n - 1; i++) {
    if (p[i] > maxLen) {
      maxLen = p[i];
      centerIndex = i;
    }
  }
  const start = (centerIndex - maxLen) / 2; // convert back to original index
  return s.substring(start, start + maxLen);
}

console.log(manacher("cbbd")); // expected: "bb"
```

**Complexity.** Time `O(n)`, Space `O(n)`.

---

### Palindrome partitioning

**Problem.** Given a string `s`, return all possible ways to partition `s` so that every substring in each partition is a palindrome.

**Approach.**
- Precompute a boolean DP table `isPal[i][j]` telling whether `s[i..j]` is a palindrome, so each check during backtracking is `O(1)`.
- Backtrack from index `start`: for every end `end` where `s[start..end]` is a palindrome, add that slice and recurse from `end + 1`.
- When `start` reaches the end of the string, record the current partition as one valid result.

```js
// Palindrome Partitioning — DP palindrome table + backtracking
function partition(s) {
  const n = s.length;
  // isPal[i][j] = true when s.slice(i, j+1) is a palindrome
  const isPal = Array.from({ length: n }, () => new Array(n).fill(false));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = i; j < n; j++) {
      if (s[i] === s[j] && (j - i < 2 || isPal[i + 1][j - 1])) {
        isPal[i][j] = true;
      }
    }
  }

  const result = [];
  const path = [];
  function backtrack(start) {
    if (start === n) {
      result.push([...path]);
      return;
    }
    for (let end = start; end < n; end++) {
      if (isPal[start][end]) {
        path.push(s.slice(start, end + 1));
        backtrack(end + 1);
        path.pop();
      }
    }
  }
  backtrack(0);
  return result;
}

console.log(JSON.stringify(partition("aab")));
// expected: [["a","a","b"],["aa","b"]]
```

**Complexity.** Time `O(n * 2^n)` (up to `2^(n-1)` partitions, each of length up to `n`), Space `O(n^2)` for the DP table.

---

### Palindrome pairs

**Problem.** Given a list of unique words, return all index pairs `[i, j]` such that the concatenation `words[i] + words[j]` is a palindrome.

**Approach.**
- Store each reversed word in a hash map from word to its index, giving `O(1)` lookups.
- For each word, split it at every position into `prefix` and `suffix`. If `prefix` is itself a palindrome and the reverse of `suffix` exists as another word, then `otherWord + word` is a palindrome (that other word goes in front). If `suffix` is a palindrome and the reverse of `prefix` exists, then `word + otherWord` is a palindrome.
- Guard against pairing a word with itself, and handle the empty-string split carefully to avoid duplicate pairs.

```js
// Palindrome Pairs — reversed-word hash map + prefix/suffix palindrome splits
function palindromePairs(words) {
  const reversedIndex = new Map(); // reversed word -> original index
  words.forEach((w, i) => reversedIndex.set(w.split("").reverse().join(""), i));

  function isPalindrome(str, lo, hi) {
    while (lo < hi) {
      if (str[lo] !== str[hi]) return false;
      lo++;
      hi--;
    }
    return true;
  }

  const result = [];
  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    const len = word.length;
    for (let k = 0; k <= len; k++) {
      const prefix = word.slice(0, k);
      const suffix = word.slice(k);
      // Case A: prefix is a palindrome -> match + word forms a palindrome
      if (isPalindrome(word, 0, k - 1)) {
        const j = reversedIndex.get(suffix);
        if (j !== undefined && j !== i) result.push([j, i]);
      }
      // Case B: suffix is a palindrome -> word + match forms a palindrome
      // skip k === len to avoid duplicating the empty-suffix case above
      if (k !== len && isPalindrome(word, k, len - 1)) {
        const j = reversedIndex.get(prefix);
        if (j !== undefined && j !== i) result.push([i, j]);
      }
    }
  }
  return result;
}

console.log(JSON.stringify(palindromePairs(["abcd", "dcba", "lls", "s", "sssll"])));
// expected: [[1,0],[0,1],[3,2],[2,4]]
```

**Complexity.** Time `O(n * k^2)` for `n` words of average length `k` (each split does an `O(k)` palindrome check), Space `O(n * k)` for the hash map.

---

## When to use / avoid

- ✅ Finding the longest or all palindromic substrings — expand from center is simple and O(n²).
- ✅ For O(n), use Manacher's when n is very large (competitive programming).
- ❌ Do not reverse the entire string to check substrings — that is still O(n²) but with O(n) extra space and more code.

**Next:** [String Hashing →](./05-string-hashing.md)
