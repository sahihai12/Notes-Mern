---
id: bt-partitioning
title: Partitioning
sidebar_label: 4. Partitioning
---

# ✂️ Partitioning

> **Definition:** Partitioning backtracking cuts a string (or array) at every valid position, checks a constraint on the cut piece (e.g., is it a palindrome?), and recurses on the remainder. Only valid cuts are explored — invalid prefixes are pruned immediately.

**Real-world analogy:** Slicing a ribbon into segments where each segment must spell a palindrome. You try each possible cut length, check the piece, and only continue if the piece is valid.

---

## How it works

1. Start at index `0` with an empty path of partitions.
2. Loop: try every end index `j` from `start` to `s.length - 1`.
3. Extract the substring `s.slice(start, j + 1)`.
4. **Prune:** if the substring is not a palindrome, skip (`continue`).
5. **Choose:** push the substring into path.
6. **Explore:** recurse from `j + 1`.
7. **Undo:** pop the substring (backtrack).
8. Base case: `start === s.length` — record path snapshot.

---

## Visual flow

```mermaid
flowchart TD
    Start(["backtrack(start, path)"]) --> Base{"start == s.length?"}
    Base -->|"Yes"| Record["result.push(copy of path)"]
    Base -->|"No"| Loop["for j = start to s.length-1"]
    Loop --> Palin{"s.slice(start,j+1)\nis palindrome?"}
    Palin -->|"No"| Loop
    Palin -->|"Yes"| Choose["path.push(substring)"]
    Choose --> Recurse["backtrack(j+1, path)"]
    Recurse --> Undo["path.pop()"]
    Undo --> Loop
```

---

## Easy JavaScript code

```js
// Palindrome Partitioning — all ways to partition s into palindrome substrings
function partition(s) {
  const result = [];

  // helper: is s[l..r] a palindrome?
  function isPalin(l, r) {
    while (l < r) {
      if (s[l] !== s[r]) return false;
      l++;
      r--;
    }
    return true;
  }

  function backtrack(start, path) {
    if (start === s.length) {
      result.push([...path]); // all chars consumed — valid partition found
      return;
    }

    for (let j = start; j < s.length; j++) {
      if (!isPalin(start, j)) continue; // prune non-palindrome prefix

      path.push(s.slice(start, j + 1)); // choose
      backtrack(j + 1, path);           // explore remainder
      path.pop();                        // undo (backtrack)
    }
  }

  backtrack(0, []);
  return result;
}

console.log(partition('aab'));
// [["a","a","b"],["aa","b"]]
```

---

## Dry run — `"aab"`

| start | j | substring | palindrome? | action |
|---|---|---|---|---|
| 0 | 0 | `"a"` | yes | push; recurse from 1 |
| 1 | 1 | `"a"` | yes | push; recurse from 2 |
| 2 | 2 | `"b"` | yes | push; base case → record `["a","a","b"]` |
| back to start=1 | 2 | `"ab"` | no | skip |
| back to start=0 | 1 | `"aa"` | yes | push; recurse from 2 |
| 2 | 2 | `"b"` | yes | push; base case → record `["aa","b"]` |
| back to start=0 | 2 | `"aab"` | no | skip |

---

## Complexity

| Problem | Time | Space | Notes |
|---|---|---|---|
| Palindrome Partitioning | O(n · 2ⁿ) | O(n) | 2^(n-1) cut positions; each check O(n) |
| Partition to K Equal Subsets | O(k · 2ⁿ) | O(n) | try each element in each bucket |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Palindrome Partitioning (LeetCode 131) | Cut + palindrome check; backtrack | Medium |
| Palindrome Partitioning II (LeetCode 132) | Count min cuts — DP is better here | Hard |
| Partition to K Equal Subsets (LeetCode 698) | Fill k buckets with equal sum; backtrack | Medium |
| Restore IP Addresses (LeetCode 93) | Partition string into 4 valid octets | Medium |

---

## When to use / avoid

- Use when you must try **all cut points** of a string or array with a validity check on each segment.
- Use when the number of valid partitions is small (heavy pruning happens early).
- Avoid pure backtracking for counting problems (Palindrome Partitioning II) — DP handles those in O(n²).

**Next:** [More Backtracking →](./05-more.md)
