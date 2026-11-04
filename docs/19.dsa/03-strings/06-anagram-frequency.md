---
id: strings-anagram-frequency
title: Anagram & Frequency
sidebar_label: 6. Anagram & Frequency
---

# 🔀 Anagram & Frequency

> **Definition:** Anagram problems reduce to comparing character frequency maps. Two strings are anagrams if and only if they have identical frequency counts for every character. Group-by or sliding-window variants extend this idea to whole collections of strings.

**Real-world analogy:** Two bags of Scrabble tiles are equivalent if each letter appears the same number of times in both bags — it does not matter what order the tiles are arranged in.

---

## How it works

1. Build a frequency map (array of 26 or a `Map`) for the target string.
2. Traverse the second string, decrementing counts for each character.
3. If any count goes negative (or the map is not all zeros at the end), they are not anagrams.
4. For grouping, use the **sorted string** (or a frequency-count key) as the HashMap key.

---

## Visual flow

```mermaid
flowchart TD
    Start(["Input: array of strings"]) --> Map["For each string, sort chars to get a key"]
    Map --> Group["Push string into map[key]"]
    Group --> Done{"All strings processed?"}
    Done -->|No| Map
    Done -->|Yes| Return(["Return map values as groups"])
```

---

## Easy JavaScript code

```js
// Group Anagrams — group strings that are anagrams of each other
function groupAnagrams(strs) {
  const map = new Map(); // sorted-key -> list of original strings

  for (const s of strs) {
    // sort the characters to create a canonical key
    // anagrams always produce the same sorted string
    const key = s.split('').sort().join('');

    if (!map.has(key)) {
      map.set(key, []); // first time seeing this anagram group
    }
    map.get(key).push(s); // add original string to its group
  }

  // Return all groups as an array of arrays
  return Array.from(map.values());
}

console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));
// [["eat","tea","ate"], ["tan","nat"], ["bat"]]

// --- Bonus: Valid Anagram (O(n) with frequency array) ---
function isAnagram(s, t) {
  if (s.length !== t.length) return false;

  const freq = new Array(26).fill(0); // one slot per lowercase letter
  const a = 'a'.charCodeAt(0);

  for (let i = 0; i < s.length; i++) {
    freq[s.charCodeAt(i) - a]++; // increment for s
    freq[t.charCodeAt(i) - a]--; // decrement for t
  }

  // if all counts are zero, every character balanced perfectly
  return freq.every((c) => c === 0);
}

console.log(isAnagram("anagram", "nagaram")); // true
console.log(isAnagram("rat", "car"));         // false
```

---

## Dry run — `groupAnagrams(["eat","tea","tan"])`

| String | Sorted key | Group |
|---|---|---|
| `"eat"` | `"aet"` | `["eat"]` |
| `"tea"` | `"aet"` | `["eat","tea"]` |
| `"tan"` | `"ant"` | `["tan"]` |

---

## Complexity

| Case | Time | Why |
|---|---|---|
| groupAnagrams | O(n · k log k) | sorting each string of length k |
| isAnagram | O(n) | single pass with freq array |
| Minimum steps to anagram | O(n) | count mismatched characters |

- **Space:** O(n · k) for groupAnagrams to store all strings in the map.

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Group anagrams | Sorted string as HashMap key | Medium |
| Valid anagram | Frequency array diff | Easy |
| Minimum steps to make anagram | Count chars in t not in s | Medium |
| Find all anagrams in a string | Sliding window + frequency compare | Medium |

---

## 💡 Full Solutions

### Group anagrams

**Problem.** Given an array of strings, group together the ones that are anagrams of each other (contain the same letters with the same counts).

**Approach.**
- Anagrams share the same multiset of characters, so any canonical representation of that multiset can serve as a group key.
- Two common keys: the sorted string (simple, `O(k log k)` per string) or a 26-length frequency signature (`O(k)` per string).
- Below uses the frequency signature for an overall `O(n · k)` solution.

```js
// Group strings that are anagrams using a 26-length frequency key
function groupAnagrams(strs) {
  const map = new Map(); // frequency-key -> list of strings
  const a = 'a'.charCodeAt(0);

  for (const s of strs) {
    const count = new Array(26).fill(0);
    for (const ch of s) count[ch.charCodeAt(0) - a]++; // tally letters
    const key = count.join(','); // canonical signature, e.g. "1,0,0,..."

    if (!map.has(key)) map.set(key, []);
    map.get(key).push(s);
  }

  return Array.from(map.values());
}

console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));
// expected: [ ["eat","tea","ate"], ["tan","nat"], ["bat"] ]
```

**Complexity.** Time `O(n · k)`, Space `O(n · k)` (n strings, k = max length).

---

### Valid anagram

**Problem.** Given two strings `s` and `t`, return `true` if `t` is an anagram of `s` (same characters, same counts), else `false`.

**Approach.**
- If lengths differ, they cannot be anagrams — return early.
- Increment a frequency array for `s` and decrement it for `t` in one pass.
- If every count ends at zero, the two strings balance exactly.

```js
// Check if t is an anagram of s using a single frequency array
function isAnagram(s, t) {
  if (s.length !== t.length) return false; // different lengths => not anagrams

  const freq = new Array(26).fill(0);
  const a = 'a'.charCodeAt(0);

  for (let i = 0; i < s.length; i++) {
    freq[s.charCodeAt(i) - a]++; // add for s
    freq[t.charCodeAt(i) - a]--; // remove for t
  }

  return freq.every((c) => c === 0); // all balanced?
}

console.log(isAnagram("anagram", "nagaram")); // expected: true
console.log(isAnagram("rat", "car"));         // expected: false
```

**Complexity.** Time `O(n)`, Space `O(1)` (fixed 26-slot array).

---

### Minimum steps to make anagram

**Problem.** Given two equal-length strings `s` and `t`, find the minimum number of character replacements in `t` so that `t` becomes an anagram of `s`. Equivalently, count the characters in `t` that are surplus relative to `s`.

**Approach.**
- Build a frequency map for `s`.
- Walk through `t`, decrementing counts; any character whose count is already `0` or negative is a surplus character that must be changed.
- The number of surplus characters is the answer.

```js
// Minimum replacements in t to make it an anagram of s (equal lengths)
function minSteps(s, t) {
  const freq = new Array(26).fill(0);
  const a = 'a'.charCodeAt(0);

  for (const ch of s) freq[ch.charCodeAt(0) - a]++; // counts needed by s

  let steps = 0;
  for (const ch of t) {
    const i = ch.charCodeAt(0) - a;
    if (freq[i] > 0) {
      freq[i]--; // this char in t is matched by a needed char in s
    } else {
      steps++; // surplus char in t -> must be replaced
    }
  }

  return steps;
}

console.log(minSteps("bab", "aba")); // expected: 1
console.log(minSteps("leetcode", "practice")); // expected: 5
```

**Complexity.** Time `O(n)`, Space `O(1)` (fixed 26-slot array).

---

### Find all anagrams in a string

**Problem.** Given a string `s` and a pattern `p`, return the start indices of every substring of `s` that is an anagram of `p`.

**Approach.**
- Use a fixed-size sliding window of length `p.length` over `s`.
- Maintain a running frequency difference between the window and `p`; track how many letters currently match exactly.
- Slide one character at a time, updating the match count in `O(1)`; record the index whenever all 26 counts match.

```js
// Return all start indices where a substring of s is an anagram of p
function findAnagrams(s, p) {
  const result = [];
  if (s.length < p.length) return result;

  const a = 'a'.charCodeAt(0);
  const need = new Array(26).fill(0);
  const window = new Array(26).fill(0);

  for (const ch of p) need[ch.charCodeAt(0) - a]++; // target frequencies

  for (let i = 0; i < s.length; i++) {
    window[s.charCodeAt(i) - a]++; // add rightmost char

    // once the window is larger than p, drop the leftmost char
    if (i >= p.length) {
      window[s.charCodeAt(i - p.length) - a]--;
    }

    // compare only when the window is exactly p.length wide
    if (i >= p.length - 1 && arraysEqual(window, need)) {
      result.push(i - p.length + 1); // window start index
    }
  }

  return result;
}

function arraysEqual(x, y) {
  for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) return false;
  return true;
}

console.log(findAnagrams("cbaebabacd", "abc")); // expected: [ 0, 6 ]
console.log(findAnagrams("abab", "ab"));        // expected: [ 0, 1, 2 ]
```

**Complexity.** Time `O(n)` (each slide compares 26 fixed slots), Space `O(1)`.

---

## When to use / avoid

- ✅ Any problem about rearranging characters or comparing character sets — frequency maps are the go-to tool.
- ✅ When you need to group strings, a sorted key or a frequency-tuple key works well as a hash map key.
- ❌ Do not sort when an O(n) frequency array solution exists — sorting costs O(k log k) per string.

**Next:** [Advanced Strings →](./07-advanced.md)
