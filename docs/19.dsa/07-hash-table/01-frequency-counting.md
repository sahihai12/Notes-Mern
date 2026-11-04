---
id: hash-frequency-counting
title: Frequency & Counting
sidebar_label: 1. Frequency & Counting
---

# #️⃣ Frequency & Counting

> **Definition:** Build a map from each element to the number of times it appears, then query or sort that map to answer questions about the most / least common elements.

**Real-world analogy:** A ballot-counting tally sheet — every time a vote arrives you put a mark next to the candidate's name, then at the end you scan for the highest mark.

---

## How it works

1. Create an empty `Map`.
2. Iterate over the input; for each element increment its count in the map.
3. To find **Top-K**: push `[count, element]` pairs into a min-heap of size K.
4. Eject anything that exceeds size K so only the K largest counts remain.
5. Return the K elements still in the heap.

---

## Visual flow

```mermaid
flowchart TD
    A([Input array]) --> B["Build frequency Map\nO(n)"]
    B --> C["Push into min-heap\nsize capped at K"]
    C --> D{Heap size > K?}
    D -->|Yes| E["Remove min from heap"] --> D
    D -->|No| F([Return heap elements])
```

---

## Easy JavaScript code

```js
// Returns the K most frequent elements using a frequency map.
// For a full min-heap we simulate with a sorted array here for clarity.
function topKFrequent(nums, k) {
  // Step 1 — build frequency map
  const freq = new Map();
  for (const n of nums) {
    freq.set(n, (freq.get(n) ?? 0) + 1);
  }

  // Step 2 — sort entries by frequency descending, take first k
  return [...freq.entries()]
    .sort((a, b) => b[1] - a[1]) // [value, count] pairs
    .slice(0, k)
    .map(([val]) => val);
}

console.log(topKFrequent([1, 1, 1, 2, 2, 3], 2)); // [1, 2]
console.log(topKFrequent(["a", "b", "a", "c", "b", "a"], 1)); // ["a"]
```

---

## Dry run — `[1, 1, 1, 2, 2, 3]`, k = 2

| Step | Map state |
|---|---|
| see 1 | `{1→1}` |
| see 1 | `{1→2}` |
| see 1 | `{1→3}` |
| see 2 | `{1→3, 2→1}` |
| see 2 | `{1→3, 2→2}` |
| see 3 | `{1→3, 2→2, 3→1}` |
| Top-2 | `[1, 2]` ✅ |

---

## Complexity

| Case | Time | Space |
|---|---|---|
| Build frequency map | O(n) | O(n) |
| Sort-based Top-K | O(n log n) | O(n) |
| Heap-based Top-K (optimal) | O(n log k) | O(n + k) |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Top K Frequent Elements | Frequency map + heap | Medium |
| First Non-Repeating Character | Frequency map, scan for count = 1 | Easy |
| Isomorphic Strings | Two maps: s→t and t→s char mapping | Easy |
| Sort Characters By Frequency | Frequency map + bucket sort | Medium |
| Find All Anagrams in a String | Sliding window frequency map | Medium |

---

## 💡 Full Solutions

### Top K Frequent Elements

**Problem.** Given an array of numbers and an integer `k`, return the `k` elements that appear most frequently.

**Approach.**
- Build a frequency map from each value to its count.
- Use **bucket sort**: index `i` of a buckets array holds all values seen exactly `i` times, so no comparison sort is needed.
- Walk buckets from highest count down, collecting values until we have `k`.

```js
function topKFrequent(nums, k) {
  const freq = new Map();
  for (const n of nums) freq.set(n, (freq.get(n) ?? 0) + 1);

  // buckets[count] = list of values with that count (max count is nums.length)
  const buckets = Array.from({ length: nums.length + 1 }, () => []);
  for (const [val, count] of freq) buckets[count].push(val);

  const result = [];
  for (let c = buckets.length - 1; c >= 0 && result.length < k; c--) {
    for (const val of buckets[c]) {
      result.push(val);
      if (result.length === k) break;
    }
  }
  return result;
}

console.log(topKFrequent([1, 1, 1, 2, 2, 3], 2)); // expected: [1, 2]
```

**Complexity.** Time `O(n)`, Space `O(n)`.

---

### First Non-Repeating Character

**Problem.** Return the index of the first character in a string that appears exactly once, or `-1` if none exists.

**Approach.**
- First pass: count every character in a frequency map.
- Second pass: scan left to right and return the index of the first character whose count is `1`.

```js
function firstUniqChar(s) {
  const freq = new Map();
  for (const ch of s) freq.set(ch, (freq.get(ch) ?? 0) + 1);

  for (let i = 0; i < s.length; i++) {
    if (freq.get(s[i]) === 1) return i;
  }
  return -1;
}

console.log(firstUniqChar("leetcode")); // expected: 0
console.log(firstUniqChar("loveleetcode")); // expected: 2
console.log(firstUniqChar("aabb")); // expected: -1
```

**Complexity.** Time `O(n)`, Space `O(1)` (bounded by the alphabet size).

---

### Isomorphic Strings

**Problem.** Two strings are isomorphic if characters of `s` can be replaced to get `t`, with a consistent one-to-one mapping (no two characters map to the same character).

**Approach.**
- Keep two maps: `s -> t` and `t -> s`, to enforce a **bijection**.
- For each aligned pair, if either map already records a conflicting partner, the strings are not isomorphic.

```js
function isIsomorphic(s, t) {
  if (s.length !== t.length) return false;
  const mapST = new Map();
  const mapTS = new Map();

  for (let i = 0; i < s.length; i++) {
    const a = s[i];
    const b = t[i];
    // check existing mapping in both directions
    if (mapST.has(a) && mapST.get(a) !== b) return false;
    if (mapTS.has(b) && mapTS.get(b) !== a) return false;
    mapST.set(a, b);
    mapTS.set(b, a);
  }
  return true;
}

console.log(isIsomorphic("egg", "add")); // expected: true
console.log(isIsomorphic("foo", "bar")); // expected: false
console.log(isIsomorphic("paper", "title")); // expected: true
```

**Complexity.** Time `O(n)`, Space `O(1)` (bounded by the alphabet size).

---

### Sort Characters By Frequency

**Problem.** Rearrange the characters of a string in decreasing order of frequency and return the resulting string.

**Approach.**
- Build a frequency map of characters.
- Bucket sort by count so index `i` holds characters seen `i` times.
- Walk buckets from highest count down, appending each character repeated by its count.

```js
function frequencySort(s) {
  const freq = new Map();
  for (const ch of s) freq.set(ch, (freq.get(ch) ?? 0) + 1);

  const buckets = Array.from({ length: s.length + 1 }, () => []);
  for (const [ch, count] of freq) buckets[count].push(ch);

  let result = "";
  for (let c = buckets.length - 1; c >= 1; c--) {
    for (const ch of buckets[c]) result += ch.repeat(c);
  }
  return result;
}

console.log(frequencySort("tree")); // expected: "eert" (or "eetr")
console.log(frequencySort("cccaaa")); // expected: "cccaaa" (or "aaaccc")
```

**Complexity.** Time `O(n)`, Space `O(n)`.

---

### Find All Anagrams in a String

**Problem.** Given strings `s` and `p`, return the start indices of every substring of `s` that is an anagram of `p`.

**Approach.**
- Maintain a sliding window over `s` of width `p.length` and a running frequency map of the window.
- Track how many characters still have a **non-zero deficit** vs `p`; when zero, the window is an anagram.
- Slide by adding the new right character and removing the leftmost, updating counts in `O(1)`.

```js
function findAnagrams(s, p) {
  const result = [];
  if (s.length < p.length) return result;

  const need = new Map();
  for (const ch of p) need.set(ch, (need.get(ch) ?? 0) + 1);

  const window = new Map();
  const size = p.length;

  for (let i = 0; i < s.length; i++) {
    // add current char to the window
    const add = s[i];
    window.set(add, (window.get(add) ?? 0) + 1);

    // shrink window from the left once it exceeds p's length
    if (i >= size) {
      const remove = s[i - size];
      const c = window.get(remove) - 1;
      if (c === 0) window.delete(remove);
      else window.set(remove, c);
    }

    // compare only when the window is exactly the right size
    if (i >= size - 1 && mapsEqual(window, need)) {
      result.push(i - size + 1);
    }
  }
  return result;
}

function mapsEqual(a, b) {
  if (a.size !== b.size) return false;
  for (const [k, v] of a) if (b.get(k) !== v) return false;
  return true;
}

console.log(findAnagrams("cbaebabacd", "abc")); // expected: [0, 6]
console.log(findAnagrams("abab", "ab")); // expected: [0, 1, 2]
```

**Complexity.** Time `O(n)` (window size is bounded by the alphabet, so each comparison is `O(1)` amortized), Space `O(1)` (bounded by the alphabet size).

---

## When to use / avoid

- Use when the question asks for *most/least common*, *non-repeating*, *duplicate*, or *isomorphic*.
- Avoid building a full sort when you only need Top-K — use a heap to stay at O(n log k).

**Next:** [Two Sum Variants →](./02-two-sum-variants.md)
