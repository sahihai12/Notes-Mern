---
id: strings-sliding-window
title: Sliding Window on Strings
sidebar_label: 1. Sliding Window
---

# 🪟 Sliding Window on Strings

> **Definition:** A sliding window maintains a contiguous sub-sequence (the "window") of a string by moving two pointers — `left` and `right` — to expand or shrink the window while tracking a condition with a frequency map or counter.

**Real-world analogy:** Imagine reading a newspaper through a magnifying glass. You slide the glass across the page — widening when you need more context, narrowing when you have too much — never re-reading what you already passed.

---

## How it works

1. Place both `left` and `right` at index 0.
2. Expand `right` one character at a time, recording the new character in a map.
3. When the window violates the target condition (e.g., a duplicate appears), shrink from `left` until the condition holds again.
4. At each valid state, record the best answer seen so far.
5. Stop when `right` reaches the end of the string.

---

## Visual flow

```mermaid
flowchart TD
    Start([right = 0, left = 0]) --> Expand["Add s[right] to window map"]
    Expand --> Valid{"Window valid?"}
    Valid -->|Yes| Record["Update best answer"]
    Record --> Move["right++"]
    Move --> Done{"right >= n?"}
    Done -->|No| Expand
    Done -->|Yes| Return([Return best answer])
    Valid -->|No| Shrink["Remove s[left] from map, left++"]
    Shrink --> Valid
```

---

## Easy JavaScript code

```js
// Longest Substring Without Repeating Characters
// Slide a window, tracking last-seen index of each character.
function lengthOfLongestSubstring(s) {
  const lastSeen = new Map(); // char -> last index it appeared at
  let best = 0;
  let left = 0; // left boundary of the current window

  for (let right = 0; right < s.length; right++) {
    const ch = s[right];

    // If ch was seen inside the current window, jump left past its old position
    if (lastSeen.has(ch) && lastSeen.get(ch) >= left) {
      left = lastSeen.get(ch) + 1;
    }

    lastSeen.set(ch, right); // record the latest index of ch
    best = Math.max(best, right - left + 1); // window size
  }

  return best;
}

console.log(lengthOfLongestSubstring("abcabcbb")); // 3  ("abc")
console.log(lengthOfLongestSubstring("pwwkew"));   // 3  ("wke")
console.log(lengthOfLongestSubstring(""));         // 0
```

---

## Dry run — `"abcabcbb"`

| right | ch | left | window | best |
|---|---|---|---|---|
| 0 | a | 0 | `"a"` | 1 |
| 1 | b | 0 | `"ab"` | 2 |
| 2 | c | 0 | `"abc"` | 3 |
| 3 | a | 1 | `"bca"` | 3 |
| 4 | b | 2 | `"cab"` | 3 |
| 5 | c | 3 | `"abc"` | 3 |
| 6 | b | 5 | `"cb"` | 3 |
| 7 | b | 7 | `"b"` | 3 |

---

## Complexity

| Case | Time | Why |
|---|---|---|
| Best | O(n) | each character visited at most twice (once by right, once by left) |
| Average | O(n) | same reasoning |
| Worst | O(n) | same — the map lookup is O(1) |

- **Space:** O(min(n, a)) where `a` is the alphabet size (26 for lowercase letters, 128 for ASCII).

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Longest substring without repeating characters | Sliding window + last-seen map | Easy |
| Minimum window substring | Sliding window + need/have counters | Hard |
| Permutation in string (anagram check) | Fixed-size window + frequency diff count | Medium |
| All anagrams in a string | Fixed-size window + sliding frequency compare | Medium |

---

## 💡 Full Solutions

### Longest substring without repeating characters

**Problem.** Given a string, return the length of the longest contiguous substring that contains no repeated character.

**Approach.**
- Slide a window with a `left` pointer and iterate `right` over the string.
- Keep a `Map` of each character's most recent index.
- When the current character was already seen at index `>= left`, jump `left` just past that index so the window stays duplicate-free.
- Track the maximum window width `right - left + 1`.

```js
// Longest substring without repeating characters
function lengthOfLongestSubstring(s) {
  const lastSeen = new Map(); // char -> last index seen
  let best = 0;
  let left = 0;

  for (let right = 0; right < s.length; right++) {
    const ch = s[right];
    // If ch is inside the current window, move left past its previous position
    if (lastSeen.has(ch) && lastSeen.get(ch) >= left) {
      left = lastSeen.get(ch) + 1;
    }
    lastSeen.set(ch, right);
    best = Math.max(best, right - left + 1);
  }
  return best;
}

console.log(lengthOfLongestSubstring("abcabcbb")); // expected: 3
```

**Complexity.** Time `O(n)`, Space `O(min(n, a))` where `a` is the alphabet size.

---

### Minimum window substring

**Problem.** Given strings `s` and `t`, return the smallest substring of `s` that contains every character of `t` (including duplicates); return `""` if none exists.

**Approach.**
- Count the characters needed from `t` in a `need` map, and track how many distinct chars are still `required`.
- Expand `right`, decrementing the need for each char; when a char's need hits zero, one requirement is satisfied.
- Once all requirements are met, shrink from `left` to minimize the window, recording the best window each time it is fully valid.

```js
// Minimum window substring
function minWindow(s, t) {
  if (t.length === 0 || s.length < t.length) return "";

  const need = new Map();
  for (const ch of t) need.set(ch, (need.get(ch) || 0) + 1);

  let required = need.size; // distinct chars still to satisfy
  let left = 0;
  let bestLen = Infinity;
  let bestStart = 0;

  for (let right = 0; right < s.length; right++) {
    const ch = s[right];
    if (need.has(ch)) {
      need.set(ch, need.get(ch) - 1);
      if (need.get(ch) === 0) required--; // this char is now fully covered
    }

    // When all chars are covered, shrink from the left
    while (required === 0) {
      if (right - left + 1 < bestLen) {
        bestLen = right - left + 1;
        bestStart = left;
      }
      const lch = s[left];
      if (need.has(lch)) {
        need.set(lch, need.get(lch) + 1);
        if (need.get(lch) > 0) required++; // dropped below what we need
      }
      left++;
    }
  }

  return bestLen === Infinity ? "" : s.slice(bestStart, bestStart + bestLen);
}

console.log(minWindow("ADOBECODEBANC", "ABC")); // expected: "BANC"
```

**Complexity.** Time `O(n + m)` where `n = s.length`, `m = t.length`. Space `O(m)`.

---

### Permutation in string (anagram check)

**Problem.** Given strings `s1` and `s2`, return `true` if `s2` contains any permutation (anagram) of `s1` as a contiguous substring.

**Approach.**
- If `s1` is longer than `s2`, no permutation can fit, so return `false`.
- Build a frequency array for `s1` and for the first window of `s1.length` chars in `s2`.
- Slide a fixed-size window across `s2`, adding the incoming char and removing the outgoing char, comparing frequency arrays at each step.

```js
// Permutation in string: does s2 contain a permutation of s1?
function checkInclusion(s1, s2) {
  const n = s1.length;
  if (n > s2.length) return false;

  const need = new Array(26).fill(0);
  const win = new Array(26).fill(0);
  const A = "a".charCodeAt(0);

  // Fill counts for s1 and the first window of s2
  for (let i = 0; i < n; i++) {
    need[s1.charCodeAt(i) - A]++;
    win[s2.charCodeAt(i) - A]++;
  }

  const equal = () => need.every((v, i) => v === win[i]);
  if (equal()) return true;

  for (let right = n; right < s2.length; right++) {
    win[s2.charCodeAt(right) - A]++;       // add incoming char
    win[s2.charCodeAt(right - n) - A]--;   // remove outgoing char
    if (equal()) return true;
  }
  return false;
}

console.log(checkInclusion("ab", "eidbaooo")); // expected: true
console.log(checkInclusion("ab", "eidboaoo")); // expected: false
```

**Complexity.** Time `O(n + 26 * (m - n))` which is `O(m)` for a fixed alphabet, Space `O(1)`.

---

### All anagrams in a string

**Problem.** Given strings `s` and `p`, return the start indices of every substring of `s` that is an anagram of `p`.

**Approach.**
- Maintain a `matches` counter of how many of the 26 letter buckets currently agree between the window and `p`.
- Instead of comparing all 26 buckets each step, only update `matches` for the two buckets touched when the window slides (the incoming and outgoing chars).
- When `matches === 26` and the window size equals `p.length`, record the window's start index.

```js
// All start indices where s contains an anagram of p
function findAnagrams(s, p) {
  const res = [];
  const n = p.length;
  if (n > s.length) return res;

  const A = "a".charCodeAt(0);
  const need = new Array(26).fill(0);
  const win = new Array(26).fill(0);
  for (let i = 0; i < n; i++) need[p.charCodeAt(i) - A]++;

  let matches = 0; // number of buckets (0..25) that already agree
  for (let i = 0; i < 26; i++) if (need[i] === win[i]) matches++;

  for (let right = 0; right < s.length; right++) {
    const inIdx = s.charCodeAt(right) - A;
    // add incoming char, adjusting matches for its bucket
    if (win[inIdx] === need[inIdx]) matches--;
    win[inIdx]++;
    if (win[inIdx] === need[inIdx]) matches++;

    // remove the char that falls out of the fixed-size window
    const leftPos = right - n;
    if (leftPos >= 0) {
      const outIdx = s.charCodeAt(leftPos) - A;
      if (win[outIdx] === need[outIdx]) matches--;
      win[outIdx]--;
      if (win[outIdx] === need[outIdx]) matches++;
    }

    if (matches === 26) res.push(right - n + 1); // full anagram window
  }
  return res;
}

console.log(findAnagrams("cbaebabacd", "abc")); // expected: [0, 6]
```

**Complexity.** Time `O(n)` where `n = s.length` (each slide does O(1) work), Space `O(1)`.

---

## When to use / avoid

- ✅ Subarray or substring problems asking for the longest, shortest, or count of windows satisfying a condition.
- ✅ When shrinking from the left is cheap (O(1) per step with a map).
- ❌ When the window is not contiguous or the condition requires global knowledge beyond the window.

**Next:** [Two Pointers on Strings →](./02-two-pointers.md)
