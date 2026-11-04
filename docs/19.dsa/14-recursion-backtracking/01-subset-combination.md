---
id: bt-subset-combination
title: Subset / Combination
sidebar_label: 1. Subset / Combination
---

# 🌿 Subset / Combination

> **Definition:** Given a set of elements, generate every possible subset (the power set) or every combination of a chosen size that meets a target constraint. At each position you make a binary decision — **include** the element or **exclude** it — and recurse.

**Real-world analogy:** Packing a bag where you either put each item in or leave it out. Every different packing arrangement you can make is one subset.

---

## How it works

1. Start with an empty path and index `0`.
2. Record the current path as a valid result (subsets accept every prefix).
3. Loop from `index` to end — at each step, **include** `nums[i]` in path.
4. Recurse with `i + 1` so you only pick forward (no duplicates by position).
5. **Backtrack:** remove `nums[i]` from path before trying `i + 1`.
6. For duplicates: sort first; skip `nums[i] === nums[i-1]` when `i > index`.

---

## Visual flow

```mermaid
flowchart TD
    Start(["backtrack(index, path)"]) --> Record["Record path as result"]
    Record --> Loop["for i = index to n-1"]
    Loop --> Skip{"nums[i] == nums[i-1]\nand i > index?"}
    Skip -->|"Yes"| Loop
    Skip -->|"No"| Choose["path.push(nums[i])"]
    Choose --> Recurse["backtrack(i+1, path)"]
    Recurse --> Undo["path.pop()"]
    Undo --> Loop
    Loop --> Done(["return"])
```

---

## Easy JavaScript code

```js
// Subsets II — handles duplicates (same logic works for Subsets I without sort/skip)
function subsetsWithDup(nums) {
  const result = [];
  nums.sort((a, b) => a - b); // sort to group duplicates together

  function backtrack(index, path) {
    result.push([...path]); // snapshot current path — every prefix is a valid subset

    for (let i = index; i < nums.length; i++) {
      // skip duplicates at the same recursion level
      if (i > index && nums[i] === nums[i - 1]) continue;

      path.push(nums[i]);        // choose
      backtrack(i + 1, path);    // explore — move index forward
      path.pop();                // undo (backtrack)
    }
  }

  backtrack(0, []);
  return result;
}

console.log(subsetsWithDup([1, 2, 2]));
// [[], [1], [1,2], [1,2,2], [2], [2,2]]
```

---

## Dry run — `[1, 2, 2]`

| Call | path before | choice | path after |
|---|---|---|---|
| `bt(0,[])` | `[]` | record `[]`; pick 1 | `[1]` |
| `bt(1,[1])` | `[1]` | record `[1]`; pick 2 | `[1,2]` |
| `bt(2,[1,2])` | `[1,2]` | record `[1,2]`; pick 2 | `[1,2,2]` |
| `bt(3,[1,2,2])` | `[1,2,2]` | record `[1,2,2]`; return | pop → `[1,2]` |
| back at `bt(1,[1])` | `[1,2]` | i=3 skip dup 2; pop | `[1]` pop → `[]` |
| `bt(1,[])` | `[]` | pick 2 | `[2]`, then `[2,2]` |

---

## Complexity

| Case | Time | Space | Why |
|---|---|---|---|
| Subsets | O(n · 2ⁿ) | O(n) | 2ⁿ subsets, each up to length n |
| Combination Sum | O(2ⁿ) | O(target / min) | tree depth bounded by target |
| Combination Sum III | O(C(9,k)) | O(k) | pick k from digits 1–9 |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Subsets (LeetCode 78) | Include/exclude each element | Easy |
| Subsets II (LeetCode 90) | Sort + skip `nums[i] == nums[i-1]` | Medium |
| Combination Sum (LeetCode 39) | Allow reuse; stop when sum `>= target` | Medium |
| Combination Sum II (LeetCode 40) | No reuse; skip duplicates at same level | Medium |
| Combination Sum III (LeetCode 216) | Pick k digits 1–9 summing to n | Medium |

---

## When to use / avoid

- Use when you need **all subsets** or combinations that satisfy a constraint.
- Use when the problem says "find all possible ways", "enumerate", or "list all".
- Avoid when you only need the **count** — dynamic programming is faster (no enumeration cost).

**Next:** [Permutation →](./02-permutation.md)
