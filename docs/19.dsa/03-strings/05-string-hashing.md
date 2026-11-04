---
id: strings-string-hashing
title: String Hashing
sidebar_label: 5. String Hashing
---

# #️⃣ String Hashing

> **Definition:** String hashing assigns a numeric fingerprint to a string (or substring) so that equality checks become O(1) comparisons of integers instead of O(k) character-by-character scans. **Polynomial rolling hash** is the standard: treat each character as a digit in base `B` modulo a large prime `M`.

**Real-world analogy:** A library barcode — instead of reading every word of a book's title to find it on the shelf, you scan a single number. Two books with different barcodes are definitely different; the same barcode (with high probability) means the same book.

---

## How it works

1. Choose a base `B` (commonly 31 or 131) and a large prime `M`.
2. Build a prefix-hash array: `h[i] = (h[i-1] * B + charCode(s[i])) % M`.
3. Build a prefix-power array: `pw[i] = (pw[i-1] * B) % M`.
4. Hash of substring `s[l..r]` = `(h[r+1] - h[l] * pw[r-l+1] % M + M) % M` — computed in O(1).
5. Compare two substrings by comparing their hash values.

---

## Visual flow

```mermaid
flowchart TD
    Build["Build h[] and pw[] in O(n)"] --> Query["Query hash of s[l..r] in O(1)"]
    Query --> Cmp{"hashes equal?"}
    Cmp -->|Yes| Prob["Probably equal — confirm if needed"]
    Cmp -->|No| Diff["Definitely different"]
```

---

## Easy JavaScript code

```js
// Polynomial rolling hash — build prefix hashes, then query any substring in O(1)
const B = 131;        // base: prime larger than alphabet size
const MOD = 1e9 + 7;  // large prime modulus to keep numbers manageable

function buildHash(s) {
  const n = s.length;
  const h = new Array(n + 1).fill(0);  // h[i] = hash of s[0..i-1]
  const pw = new Array(n + 1).fill(1); // pw[i] = B^i mod MOD

  for (let i = 0; i < n; i++) {
    h[i + 1] = (h[i] * B + s.charCodeAt(i)) % MOD; // roll the hash forward
    pw[i + 1] = (pw[i] * B) % MOD;                  // precompute next power
  }

  // Return a function that gives the hash of s[l..r] (inclusive, 0-indexed)
  return function getHash(l, r) {
    return (h[r + 1] - h[l] * pw[r - l + 1] % MOD + MOD) % MOD;
  };
}

// Example: detect duplicate substrings of length k
function hasDuplicateSubstring(s, k) {
  const getHash = buildHash(s);
  const seen = new Set();

  for (let i = 0; i <= s.length - k; i++) {
    const hv = getHash(i, i + k - 1); // O(1) hash of this window
    if (seen.has(hv)) return true;    // duplicate found
    seen.add(hv);
  }

  return false;
}

console.log(hasDuplicateSubstring("abcabc", 3)); // true  ("abc" appears twice)
console.log(hasDuplicateSubstring("abcdef", 3)); // false
```

---

## Dry run — `"abcabc"`, k=3

| i | substring | hash value | seen? |
|---|---|---|---|
| 0 | `"abc"` | H1 | no — add |
| 1 | `"bca"` | H2 | no — add |
| 2 | `"cab"` | H3 | no — add |
| 3 | `"abc"` | H1 | **yes → true** |

---

## Complexity

| Case | Time | Why |
|---|---|---|
| Build prefix arrays | O(n) | single pass |
| Substring hash query | O(1) | formula with precomputed arrays |
| Duplicate detection (all windows) | O(n) | n queries, each O(1) |

- **Space:** O(n) for the `h[]` and `pw[]` arrays.
- **Collision risk:** use double hashing (two independent `(B, M)` pairs) for near-zero collision probability.

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Detect duplicate substrings of length k | Rolling hash + Set | Medium |
| Longest duplicate substring (binary search + hash) | Binary search on length + rolling hash | Hard |
| Rabin-Karp pattern search | Slide hash over text, compare with pattern hash | Medium |
| Repeated DNA sequences | Rolling hash or substring + Set | Medium |

---

## 💡 Full Solutions

### Detect duplicate substrings of length k

**Problem.** Given a string `s` and an integer `k`, decide whether any substring of length `k` appears more than once.

**Approach.**
- Build a polynomial rolling hash so each window's hash is computed in `O(1)`.
- Slide a window of size `k` across `s`; store each hash in a `Set`.
- If a hash is already present, a duplicate exists (optionally confirm the actual characters to rule out collisions).

```js
const B = 131;        // base larger than the alphabet size
const MOD = 1e9 + 7;  // large prime modulus

function buildHash(s) {
  const n = s.length;
  const h = new Array(n + 1).fill(0);  // h[i] = hash of s[0..i-1]
  const pw = new Array(n + 1).fill(1); // pw[i] = B^i mod MOD
  for (let i = 0; i < n; i++) {
    h[i + 1] = (h[i] * B + s.charCodeAt(i)) % MOD;
    pw[i + 1] = (pw[i] * B) % MOD;
  }
  return (l, r) => (h[r + 1] - h[l] * pw[r - l + 1] % MOD + MOD) % MOD; // hash of s[l..r]
}

function hasDuplicateSubstring(s, k) {
  if (k <= 0 || k > s.length) return false;
  const getHash = buildHash(s);
  const seen = new Set();
  for (let i = 0; i + k - 1 < s.length; i++) {
    const hv = getHash(i, i + k - 1); // O(1) window hash
    if (seen.has(hv)) return true;    // duplicate found
    seen.add(hv);
  }
  return false;
}

console.log(hasDuplicateSubstring("abcabc", 3)); // expected: true  ("abc" repeats)
console.log(hasDuplicateSubstring("abcdef", 3)); // expected: false
```

**Complexity.** Time `O(n)`, Space `O(n)`.

---

### Longest duplicate substring (binary search + hash)

**Problem.** Find the longest substring that occurs at least twice in `s` (return `""` if none). Positions may overlap.

**Approach.**
- The answer length is monotonic: if a duplicate of length `L` exists, one of length `L-1` exists too — so binary search on `L`.
- For a candidate length `L`, use rolling hashing to collect all length-`L` window hashes in a `Map` (hash to start index). A repeated hash means a duplicate; verify characters to avoid a false positive from collisions.
- Narrow the search range based on whether a duplicate was found.

```js
const B = 131;
const MOD = 1e9 + 7;

function buildHash(s) {
  const n = s.length;
  const h = new Array(n + 1).fill(0);
  const pw = new Array(n + 1).fill(1);
  for (let i = 0; i < n; i++) {
    h[i + 1] = (h[i] * B + s.charCodeAt(i)) % MOD;
    pw[i + 1] = (pw[i] * B) % MOD;
  }
  return (l, r) => (h[r + 1] - h[l] * pw[r - l + 1] % MOD + MOD) % MOD;
}

function longestDupSubstring(s) {
  const n = s.length;
  const getHash = buildHash(s);

  // Return a start index of some duplicated length-L substring, or -1.
  function findDupOfLen(L) {
    if (L === 0) return 0;
    const seen = new Map(); // hash -> start index
    for (let i = 0; i + L - 1 < n; i++) {
      const hv = getHash(i, i + L - 1);
      if (seen.has(hv)) {
        const j = seen.get(hv);
        // confirm characters to guard against hash collisions
        if (s.substr(j, L) === s.substr(i, L)) return i;
      } else {
        seen.set(hv, i);
      }
    }
    return -1;
  }

  let lo = 1, hi = n - 1, bestStart = -1, bestLen = 0;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    const start = findDupOfLen(mid);
    if (start !== -1) {   // duplicate of length mid exists — try longer
      bestStart = start;
      bestLen = mid;
      lo = mid + 1;
    } else {              // too long — shrink
      hi = mid - 1;
    }
  }
  return bestStart === -1 ? "" : s.substr(bestStart, bestLen);
}

console.log(longestDupSubstring("banana"));  // expected: "ana"
console.log(longestDupSubstring("abcd"));     // expected: ""
```

**Complexity.** Time `O(n log n)` (each of `O(log n)` binary-search steps scans `O(n)` windows), Space `O(n)`.

---

### Rabin-Karp pattern search

**Problem.** Find every starting index in text `t` where pattern `p` occurs.

**Approach.**
- Precompute the hash of `p`.
- Roll a window of length `p.length` over `t`, maintaining its hash in `O(1)` per shift by removing the leading character and appending the trailing one.
- When window hash equals the pattern hash, verify character-by-character to reject spurious hits (collisions).

```js
const B = 131;
const MOD = 1e9 + 7;

function rabinKarp(t, p) {
  const n = t.length, m = p.length;
  const result = [];
  if (m === 0 || m > n) return result;

  // hash of the pattern
  let pHash = 0;
  for (let i = 0; i < m; i++) pHash = (pHash * B + p.charCodeAt(i)) % MOD;

  // B^(m-1) mod MOD, used to drop the leading character on each roll
  let power = 1;
  for (let i = 0; i < m - 1; i++) power = (power * B) % MOD;

  let windowHash = 0;
  for (let i = 0; i < n; i++) {
    // append t[i]
    windowHash = (windowHash * B + t.charCodeAt(i)) % MOD;

    if (i >= m) {
      // remove the character leaving the window: t[i - m]
      windowHash = (windowHash - t.charCodeAt(i - m) * power % MOD * B % MOD + MOD * MOD) % MOD;
    }

    if (i >= m - 1 && windowHash === pHash) {
      const start = i - m + 1;
      if (t.substr(start, m) === p) result.push(start); // confirm to avoid collision
    }
  }
  return result;
}

console.log(rabinKarp("abracadabra", "abra")); // expected: [0, 7]
console.log(rabinKarp("aaaaa", "aa"));          // expected: [0, 1, 2, 3]
```

**Complexity.** Time `O(n + m)` average (worst `O(n * m)` if many collisions force verification), Space `O(1)` extra.

---

### Repeated DNA sequences

**Problem.** Given a DNA string over `A`, `C`, `G`, `T`, return all length-10 substrings that occur more than once (each such substring listed once).

**Approach.**
- Slide a fixed window of length 10 across the string.
- Track how many times each window has been seen using a `Map` (or rolling hash for large inputs).
- Add a window to the answer exactly once — when its count transitions from 1 to 2.

```js
function findRepeatedDnaSequences(s) {
  const L = 10;
  const seen = new Map(); // substring -> count
  const result = [];
  for (let i = 0; i + L <= s.length; i++) {
    const sub = s.substr(i, L);
    const c = (seen.get(sub) || 0) + 1;
    seen.set(sub, c);
    if (c === 2) result.push(sub); // record on the second sighting only
  }
  return result;
}

console.log(findRepeatedDnaSequences("AAAAACCCCCAAAAACCCCCCAAAAAGGGTTT"));
// expected: [ "AAAAACCCCC", "CCCCCAAAAA" ]
console.log(findRepeatedDnaSequences("AAAAAAAAAAAAA"));
// expected: [ "AAAAAAAAAA" ]
```

Note: substring keys are simple and correct here; for very long genomes swap the `Map` key for a rolling hash to keep memory and comparison costs down.

**Complexity.** Time `O(n)` (each of `n` windows does `O(1)` amortized work; the `substr` key is a fixed length 10), Space `O(n)`.

---

## When to use / avoid

- ✅ Comparing many substrings for equality — O(1) per comparison after O(n) build.
- ✅ Binary search on answer length combined with hashing (longest duplicate substring).
- ❌ When you need the *exact* match guarantee — hashes can collide; add a character-by-character check for critical paths, or use double hashing.

**Next:** [Anagram & Frequency →](./06-anagram-frequency.md)
