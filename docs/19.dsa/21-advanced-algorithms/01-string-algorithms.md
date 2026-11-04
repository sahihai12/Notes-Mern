---
id: advalgo-string-algorithms
title: String Algorithms
sidebar_label: 1. String Algorithms
---

# 🔤 String Algorithms

> **Definition:** String algorithms build compact index structures — suffix arrays, suffix automata, and multi-pattern automata — that answer queries like "where does pattern P occur in text T?" or "what is the longest repeated substring?" in near-linear time, far faster than naive substring search.

**Real-world analogy:** A book's index lists every word and the pages it appears on. Suffix structures do the same for every suffix of a string, so any query is just a lookup rather than a full re-read.

---

## How it works

1. **Suffix Array + LCP** — sort all suffixes of the string lexicographically in `O(n log n)`. The LCP (longest-common-prefix) array lets you count distinct substrings, find the longest repeated substring, and more.
2. **Suffix Automaton** — build a minimal DFA that accepts every suffix of the string in `O(n)` time and space. Supports counting occurrences and finding longest common substring in linear time.
3. **Aho-Corasick** — extend the KMP failure-link idea to a trie of multiple patterns. Match all `k` patterns simultaneously in `O(n + m + z)` where `n` is text length, `m` is total pattern length, and `z` is match count.
4. **Manacher's Algorithm** — find the longest palindromic substring in `O(n)` by expanding palindromes smartly, reusing previously computed radii.

---

## Visual flow

```mermaid
flowchart TD
    Input["Input string s"] --> SA["Build Suffix Array O(n log n)"]
    Input --> SAuto["Build Suffix Automaton O(n)"]
    Input --> AC["Build Aho-Corasick Trie O(m)"]
    Input --> Man["Manacher's pass O(n)"]
    SA --> Q1["Longest repeated substring"]
    SAuto --> Q2["Count distinct substrings"]
    AC --> Q3["Multi-pattern matching in text"]
    Man --> Q4["Longest palindrome substring"]
```

---

## Easy JavaScript code

```js
// Manacher's Algorithm — longest palindromic substring in O(n)
// Transform: insert '#' between chars so every palindrome is odd-length
// e.g. "abba" -> "#a#b#b#a#"
function manacher(s) {
  // build transformed string
  const t = '#' + s.split('').join('#') + '#';
  const n = t.length;
  const p = new Array(n).fill(0); // p[i] = palindrome radius at i
  let center = 0;
  let right = 0; // rightmost boundary of known palindrome

  for (let i = 0; i < n; i++) {
    // mirror of i around current center
    const mirror = 2 * center - i;

    if (i < right) {
      // start with the smaller of mirror's radius and distance to right
      p[i] = Math.min(right - i, p[mirror]);
    }

    // attempt to expand palindrome centered at i
    let l = i - (p[i] + 1);
    let r = i + (p[i] + 1);
    while (l >= 0 && r < n && t[l] === t[r]) {
      p[i]++;
      l--;
      r++;
    }

    // update center / right boundary if we expanded past right
    if (i + p[i] > right) {
      center = i;
      right = i + p[i];
    }
  }

  // find the index with max radius
  let maxLen = 0;
  let maxCenter = 0;
  for (let i = 0; i < n; i++) {
    if (p[i] > maxLen) {
      maxLen = p[i];
      maxCenter = i;
    }
  }

  // extract from original string
  const start = Math.floor((maxCenter - maxLen) / 2);
  return s.slice(start, start + maxLen);
}

console.log(manacher("babad"));   // "bab"
console.log(manacher("cbbd"));    // "bb"
console.log(manacher("racecar")); // "racecar"
```

---

## Complexity

| Algorithm | Time | Space | Notes |
|---|---|---|---|
| Suffix Array (SA-IS) | `O(n log n)` | `O(n)` | Practical and cache-friendly |
| Suffix Automaton | `O(n)` | `O(n)` | Accepts all suffixes as a minimal DFA |
| Aho-Corasick | `O(n+m+z)` | `O(m * alphabet)` | `m` = total pattern length, `z` = matches |
| Manacher's | `O(n)` | `O(n)` | Palindrome radii array |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Longest palindromic substring | Manacher's or expand-around-center | Medium |
| Count distinct substrings | Suffix array + LCP or suffix automaton | Hard |
| Multi-pattern search in text | Aho-Corasick | Hard |
| Shortest unique prefix for each word | Trie with occurrence count | Medium |
| Longest repeated substring | Suffix array + LCP array | Hard |
| Palindrome partitioning | DP + Manacher's precomputation | Medium |

---

## When to use / avoid

- Use suffix arrays / automata when you need to answer many queries on the same fixed text (offline processing).
- Use Aho-Corasick when matching a fixed dictionary of patterns against many texts (spam filters, virus scanners).
- Use Manacher's whenever the problem involves palindromes and `O(n^2)` expand-around-center is too slow.
- Avoid building suffix arrays for one-off substring queries — KMP or a simple `.includes()` is simpler.

**Next:** [Network Flow →](./02-network-flow.md)
