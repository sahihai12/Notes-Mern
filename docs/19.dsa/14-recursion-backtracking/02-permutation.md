---
id: bt-permutation
title: Permutation
sidebar_label: 2. Permutation
---

# 🔄 Permutation

> **Definition:** A permutation is an arrangement of all elements in a specific order. Given `n` distinct elements, there are `n!` permutations. Backtracking generates them by picking one unused element at each level of the decision tree.

**Real-world analogy:** Seating arrangements at a dinner table — how many different ways can `n` guests sit in `n` chairs? Every seating plan is one permutation.

---

## How it works

1. Maintain a `used` boolean array of size `n`, all initially `false`.
2. At each level, loop through all elements; skip those already `used`.
3. **Choose:** mark `used[i] = true`, push `nums[i]` to path.
4. **Explore:** recurse to fill the next position.
5. **Undo:** mark `used[i] = false`, pop from path.
6. When `path.length === n`, record a snapshot of path.
7. For duplicates (Permutations II): sort + skip `nums[i] === nums[i-1]` when `!used[i-1]`.

---

## Visual flow

```mermaid
flowchart TD
    Start(["backtrack(path, used)"]) --> Full{"path.length == n?"}
    Full -->|"Yes"| Record["result.push(copy of path)"]
    Full -->|"No"| Loop["for i = 0 to n-1"]
    Loop --> UsedCheck{"used[i]?"}
    UsedCheck -->|"Yes"| Loop
    UsedCheck -->|"No"| DupCheck{"dup: nums[i]==nums[i-1]\nand !used[i-1]?"}
    DupCheck -->|"Yes"| Loop
    DupCheck -->|"No"| Choose["used[i]=true\npath.push(nums[i])"]
    Choose --> Recurse["backtrack(path, used)"]
    Recurse --> Undo["used[i]=false\npath.pop()"]
    Undo --> Loop
```

---

## Easy JavaScript code

```js
// Permutations II — handles duplicate numbers
function permuteUnique(nums) {
  const result = [];
  nums.sort((a, b) => a - b); // sort to group duplicates
  const used = new Array(nums.length).fill(false);

  function backtrack(path) {
    if (path.length === nums.length) {
      result.push([...path]); // snapshot when permutation is complete
      return;
    }

    for (let i = 0; i < nums.length; i++) {
      if (used[i]) continue; // already chosen at an ancestor level

      // skip duplicate: same value, previous copy not used at THIS level
      if (i > 0 && nums[i] === nums[i - 1] && !used[i - 1]) continue;

      used[i] = true;         // choose
      path.push(nums[i]);
      backtrack(path);        // explore
      path.pop();             // undo
      used[i] = false;
    }
  }

  backtrack([]);
  return result;
}

console.log(permuteUnique([1, 1, 2]));
// [[1,1,2],[1,2,1],[2,1,1]]
```

---

## Dry run — `[1, 2, 3]` (distinct)

| Depth | path | available choices |
|---|---|---|
| 0 | `[]` | 1, 2, 3 |
| 1 | `[1]` | 2, 3 |
| 2 | `[1,2]` | 3 |
| 3 | `[1,2,3]` | — record ✅ |
| back | `[1]` | 3 |
| 2 | `[1,3]` | 2 |
| 3 | `[1,3,2]` | — record ✅ |
| … | … | 4 more permutations |

---

## Complexity

| Case | Time | Space | Why |
|---|---|---|---|
| Permutations I (distinct) | O(n · n!) | O(n) | n! permutations of length n |
| Permutations II (duplicates) | O(n · n!) worst | O(n) | same tree, pruning reduces constant |
| Next Permutation | O(n) | O(1) | in-place rearrangement |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Permutations (LeetCode 46) | `used[]` array, pick any unused element | Medium |
| Permutations II (LeetCode 47) | Sort + skip `nums[i]==nums[i-1] and !used[i-1]` | Medium |
| Next Permutation (LeetCode 31) | Find rightmost ascent, swap, reverse suffix | Medium |
| Permutation Sequence (LeetCode 60) | Math: pick digit by digit using `(n-1)!` | Hard |

---

## When to use / avoid

- Use when the **order matters** and you need all arrangements.
- Use when problem says "all orderings", "all arrangements", "every sequence".
- Avoid for large `n` — `n!` grows faster than exponential; even `n = 12` gives 479 million permutations.

**Next:** [Grid Backtracking →](./03-grid-backtracking.md)
