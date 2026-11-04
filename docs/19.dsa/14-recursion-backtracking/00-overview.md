---
id: bt-overview
title: Recursion & Backtracking — Overview
sidebar_label: 0. Overview
---

# 🌲 Recursion & Backtracking — Overview

> **Backtracking** is a general algorithm for finding all (or some) solutions to problems by incrementally building candidates and abandoning ("pruning") a candidate as soon as it cannot possibly lead to a valid solution. It explores a **decision tree** — at each node you make a choice, recurse deeper, then **undo** that choice before trying the next option.

The key idea: **choose → explore → undo**.

---

## Patterns in this topic

```mermaid
flowchart TD
    Root["Recursion & Backtracking"] --> A["🌿 Subset / Combination\n(01)"]
    Root --> B["🔄 Permutation\n(02)"]
    Root --> C["♛ Grid Backtracking\n(03)"]
    Root --> D["✂️ Partitioning\n(04)"]
    Root --> E["☎️ More Backtracking\n(05)"]
    A --> A1["Subsets I & II"]
    A --> A2["Combination Sum I, II, III"]
    B --> B1["Permutations I & II"]
    B --> B2["Next Permutation"]
    C --> C1["N-Queens"]
    C --> C2["Word Search / Sudoku"]
    D --> D1["Palindrome Partitioning"]
    D --> D2["Partition K Equal Subsets"]
    E --> E1["Phone Keypad"]
    E --> E2["Add Operators / Parentheses"]
```

---

## Patterns at a glance

| # | Pattern | Core problem | Key trick |
|---|---|---|---|
| 01 | [Subset / Combination](./01-subset-combination.md) | Generate all subsets | Include / exclude each element |
| 02 | [Permutation](./02-permutation.md) | All orderings of elements | `used[]` array to track picks |
| 03 | [Grid Backtracking](./03-grid-backtracking.md) | N-Queens, Word Search | Row/col/diagonal conflict checks |
| 04 | [Partitioning](./04-partitioning.md) | Palindrome partitioning | `isPalin()` check before recursing |
| 05 | [More Backtracking](./05-more.md) | Phone keypad, operators | Map digits → chars, build strings |

---

## Backtracking blueprint

Every backtracking solution follows the same skeleton:

```js
function backtrack(state, choices) {
  if (isGoal(state)) {
    result.push([...state]); // snapshot — don't push a live reference
    return;
  }
  for (const choice of choices) {
    if (!isValid(state, choice)) continue; // prune
    state.push(choice);                    // choose
    backtrack(state, nextChoices(choice)); // explore
    state.pop();                           // undo (backtrack)
  }
}
```

---

## JavaScript notes

> Watch call-stack depth; pass state by reference and always undo the choice (backtrack) after the recursive call.
>
> - Use `path.push(x)` / `path.pop()` for arrays, `used` boolean arrays for permutations.
> - Sort the input first when you need to skip duplicates (`nums[i] === nums[i-1]`).
> - Spread into result snapshots: `result.push([...path])` not `result.push(path)`.

---

**Start:** [Subset / Combination →](./01-subset-combination.md)
