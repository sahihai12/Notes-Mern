---
id: hash-longest-shortest
title: Longest / Shortest
sidebar_label: 4. Longest / Shortest
---

# 📏 Longest / Shortest

> **Definition:** Use a Set or Map to answer "what is the longest run / subarray" in **O(n)** time — either by detecting sequence starts with a Set, or by storing the first-seen prefix value in a Map and computing span on every match.

**Real-world analogy:** Finding the longest unbroken train platform by walking once and only starting a count at the first carriage of each train — you skip every carriage that already has one before it.

---

## How it works — Longest Consecutive Sequence

1. Load all numbers into a `Set`.
2. For each number `n`, skip it if `n - 1` is also in the Set (it is not a sequence start).
3. If it IS a start, count upward (`n+1`, `n+2`, …) while each value exists in the Set.
4. Track the maximum streak seen.

---

## Visual flow

```mermaid
flowchart TD
    A([Input nums]) --> B["Load all into Set"]
    B --> C["For each n in Set"]
    C --> D{"n-1 in Set?"}
    D -->|Yes| E["Skip — not a start"] --> C
    D -->|No| F["Count streak upward\nwhile n+1 in Set"]
    F --> G["Update maxStreak"]
    G --> C
    C --> H(["Return maxStreak"])
```

---

## Easy JavaScript code

```js
// Longest Consecutive Sequence — O(n) using a Set.
function longestConsecutive(nums) {
  const numSet = new Set(nums); // O(n) build
  let maxStreak = 0;

  for (const n of numSet) {
    // only begin counting at the start of a sequence
    if (numSet.has(n - 1)) continue;

    let streak = 1;
    let current = n;

    // walk forward as long as consecutive numbers exist
    while (numSet.has(current + 1)) {
      current++;
      streak++;
    }

    maxStreak = Math.max(maxStreak, streak);
  }

  return maxStreak;
}

console.log(longestConsecutive([100, 4, 200, 1, 3, 2])); // 4  (1,2,3,4)
console.log(longestConsecutive([0, 3, 7, 2, 5, 8, 4, 6, 0, 1])); // 9
```

---

## Dry run — `[100, 4, 200, 1, 3, 2]`

| n | Start of sequence? | Streak |
|---|---|---|
| 100 | ✅ (99 not in set) | 1 |
| 4 | ❌ (3 in set) | — |
| 200 | ✅ | 1 |
| 1 | ✅ | count 1→2→3→4 = **4** ✅ |
| 3 | ❌ | — |
| 2 | ❌ | — |

Result: **4**

---

## Complexity

| Algorithm | Time | Space |
|---|---|---|
| Longest Consecutive Sequence | O(n) | O(n) |
| Longest Subarray with Equal 0s and 1s | O(n) | O(n) |
| Longest Subarray with Sum K | O(n) | O(n) |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Longest Consecutive Sequence | Set + start detection | Hard |
| Longest Subarray with Equal 0s and 1s | Prefix balance map (0→-1 trick) | Medium |
| Longest Subarray with Sum K | Prefix sum + first-seen map | Medium |
| Minimum Window Substring | Sliding window + freq map | Hard |
| Contiguous Array | Prefix balance map | Medium |
| Subarray with 0 Sum | Prefix sum set | Easy |

---

## 💡 Full Solutions

### Longest Consecutive Sequence

**Problem.** Given an unsorted array of integers, return the length of the longest run of consecutive integers (order in the array does not matter).

**Approach.**
- Put every number in a `Set` for `O(1)` lookups.
- A number `n` only starts a sequence if `n - 1` is absent — otherwise skip it.
- From each start, walk upward `n+1, n+2, ...` while present and track the longest streak. Every element is visited at most twice, giving linear time.

```js
// Longest Consecutive Sequence — O(n) using a Set.
function longestConsecutive(nums) {
  const set = new Set(nums);
  let best = 0;

  for (const n of set) {
    if (set.has(n - 1)) continue; // not a sequence start
    let cur = n;
    let len = 1;
    while (set.has(cur + 1)) {
      cur++;
      len++;
    }
    best = Math.max(best, len);
  }
  return best;
}

console.log(longestConsecutive([100, 4, 200, 1, 3, 2])); // expected: 4
```

**Complexity.** Time `O(n)`, Space `O(n)`.

---

### Longest Subarray with Equal 0s and 1s

**Problem.** Given a binary array, find the length of the longest contiguous subarray containing an equal number of `0`s and `1`s.

**Approach.**
- Treat each `0` as `-1`, so "equal counts" becomes "running sum equals zero".
- Keep a running prefix sum. If the same sum reappears, the slice between the two indices sums to zero (balanced).
- Store the **first** index for each sum in a Map so the span `i - firstIndex[sum]` is maximised. Seed `sum 0` at index `-1`.

```js
// Longest balanced 0/1 subarray via prefix-balance map.
function longestEqual01(arr) {
  const firstIndex = new Map([[0, -1]]); // sum 0 seen before start
  let sum = 0;
  let best = 0;

  for (let i = 0; i < arr.length; i++) {
    sum += arr[i] === 0 ? -1 : 1; // 0 -> -1, 1 -> +1
    if (firstIndex.has(sum)) {
      best = Math.max(best, i - firstIndex.get(sum));
    } else {
      firstIndex.set(sum, i); // keep earliest index only
    }
  }
  return best;
}

console.log(longestEqual01([0, 1, 0, 1, 1, 0, 0])); // expected: 6
```

**Complexity.** Time `O(n)`, Space `O(n)`.

---

### Longest Subarray with Sum K

**Problem.** Given an array of integers and a target `k`, return the length of the longest contiguous subarray whose elements sum to exactly `k`.

**Approach.**
- Maintain a running prefix sum. A subarray `(j+1..i)` sums to `k` when `prefix[i] - prefix[j] === k`, i.e. `prefix[j] === prefix[i] - k`.
- Store the first index at which each prefix sum occurs; look up `sum - k` to find the earliest valid left boundary.
- Seed the Map with `{ 0: -1 }` so subarrays starting at index `0` are handled.

```js
// Longest subarray summing to k using a first-seen prefix map.
function longestSubarraySumK(nums, k) {
  const firstIndex = new Map([[0, -1]]);
  let sum = 0;
  let best = 0;

  for (let i = 0; i < nums.length; i++) {
    sum += nums[i];
    if (firstIndex.has(sum - k)) {
      best = Math.max(best, i - firstIndex.get(sum - k));
    }
    if (!firstIndex.has(sum)) firstIndex.set(sum, i); // earliest only
  }
  return best;
}

console.log(longestSubarraySumK([10, 5, 2, 7, 1, 9], 15)); // expected: 4
```

**Complexity.** Time `O(n)`, Space `O(n)`.

---

### Minimum Window Substring

**Problem.** Given strings `s` and `t`, return the shortest substring of `s` that contains every character of `t` (including duplicates), or `""` if none exists.

**Approach.**
- Count how many of each character `t` needs in a frequency Map.
- Expand a right pointer over `s`, decrementing needs; when a character's need reaches zero the window "has" that character (track a `formed` counter).
- Once all required characters are satisfied, shrink from the left to find the minimum valid window, recording the best window seen.

```js
// Minimum Window Substring — sliding window + frequency map.
function minWindow(s, t) {
  if (t.length === 0 || s.length < t.length) return "";

  const need = new Map();
  for (const c of t) need.set(c, (need.get(c) || 0) + 1);

  let required = need.size; // distinct chars still to satisfy
  let formed = 0;
  const window = new Map();

  let left = 0;
  let best = [Infinity, 0, 0]; // [length, start, end]

  for (let right = 0; right < s.length; right++) {
    const c = s[right];
    window.set(c, (window.get(c) || 0) + 1);
    if (need.has(c) && window.get(c) === need.get(c)) formed++;

    // shrink while the window is valid
    while (formed === required) {
      if (right - left + 1 < best[0]) best = [right - left + 1, left, right];
      const lc = s[left];
      window.set(lc, window.get(lc) - 1);
      if (need.has(lc) && window.get(lc) < need.get(lc)) formed--;
      left++;
    }
  }

  return best[0] === Infinity ? "" : s.slice(best[1], best[2] + 1);
}

console.log(minWindow("ADOBECODEBANC", "ABC")); // expected: BANC
```

**Complexity.** Time `O(n + m)`, Space `O(m)` where `m` is the size of `t`'s alphabet.

---

### Contiguous Array

**Problem.** Given a binary array, return the length of the longest contiguous subarray with an equal number of `0`s and `1`s (LeetCode 525).

**Approach.**
- Identical prefix-balance idea: map `0 -> -1`, `1 -> +1` and track the running sum.
- When a prefix sum repeats, the segment in between is balanced; the earliest occurrence gives the longest span.
- Seed `{ 0: -1 }` and only record the first index for each sum.

```js
// Contiguous Array (LeetCode 525) — prefix balance map.
function findMaxLength(nums) {
  const firstIndex = new Map([[0, -1]]);
  let sum = 0;
  let best = 0;

  for (let i = 0; i < nums.length; i++) {
    sum += nums[i] === 0 ? -1 : 1;
    if (firstIndex.has(sum)) {
      best = Math.max(best, i - firstIndex.get(sum));
    } else {
      firstIndex.set(sum, i);
    }
  }
  return best;
}

console.log(findMaxLength([0, 1, 0, 0, 1, 1, 0])); // expected: 6
```

**Complexity.** Time `O(n)`, Space `O(n)`.

---

### Subarray with 0 Sum

**Problem.** Given an array of integers, determine whether there exists a non-empty contiguous subarray whose elements sum to `0`.

**Approach.**
- Track the running prefix sum while scanning.
- A zero-sum subarray exists if the running sum is `0` at some point, or if the same prefix sum is seen twice (the slice between the repeats cancels out).
- Use a `Set` of seen prefix sums, pre-loaded with `0` to catch prefixes that themselves sum to zero.

```js
// Detect a subarray with sum 0 using a set of prefix sums.
function hasZeroSumSubarray(nums) {
  const seen = new Set([0]); // 0 handles prefixes that sum to zero
  let sum = 0;

  for (const x of nums) {
    sum += x;
    if (seen.has(sum)) return true; // repeated prefix => zero-sum slice
    seen.add(sum);
  }
  return false;
}

console.log(hasZeroSumSubarray([4, 2, -3, 1, 6])); // expected: true
console.log(hasZeroSumSubarray([1, 2, 3])); // expected: false
```

**Complexity.** Time `O(n)`, Space `O(n)`.

---

## When to use / avoid

- Use a Set for consecutive-number streaks — the "skip non-starts" trick guarantees O(n).
- Use a prefix-sum Map whenever the question asks about subarrays summing to a target or balance reaching zero.
- Store only the **first** occurrence index in the prefix map so you maximise the span on every subsequent match.

**Next:** [HashMap Design →](./05-design.md)
