---
id: bt-more
title: More Backtracking
sidebar_label: 5. More Backtracking
---

# ☎️ More Backtracking

> **Definition:** A grab-bag of backtracking problems that do not fit neatly into subsets, permutations, grids, or partitioning — but all share the same skeleton: map each input token to a set of choices, pick one, recurse, undo. Classic examples are phone-keypad letter combinations, expression operator insertion, and fixing invalid parentheses.

**Real-world analogy:** A phone predictive-text engine — each digit key maps to 3–4 letters. Backtracking spells out every possible word you could mean by that sequence of keypresses.

---

## How it works (Letter Combinations of a Phone Number)

1. Build a map: `'2' → "abc"`, `'3' → "def"`, …, `'9' → "wxyz"`.
2. Start with an empty current string and index `0`.
3. For the current digit at `index`, loop through its mapped letters.
4. **Choose:** append the letter.
5. **Explore:** recurse with `index + 1`.
6. **Undo:** remove the last character (or use string slice — strings are immutable in JS, so just pass `current + letter`).
7. Base case: `index === digits.length` — record `current`.

---

## Visual flow

```mermaid
flowchart TD
    Start(["bt(index, current)"]) --> Base{"index == digits.length?"}
    Base -->|"Yes"| Record["result.push(current)"]
    Base -->|"No"| Map["letters = phoneMap[digits[index]]"]
    Map --> Loop["for each letter in letters"]
    Loop --> Recurse["bt(index+1, current+letter)"]
    Recurse --> Loop
    Loop --> Done(["return"])
```

---

## Easy JavaScript code

```js
// Letter Combinations of a Phone Number
function letterCombinations(digits) {
  if (!digits.length) return [];

  // map each digit to its keyboard letters
  const phoneMap = {
    '2': 'abc', '3': 'def', '4': 'ghi', '5': 'jkl',
    '6': 'mno', '7': 'pqrs', '8': 'tuv', '9': 'wxyz'
  };

  const result = [];

  function backtrack(index, current) {
    if (index === digits.length) {
      result.push(current); // base case: full combination built
      return;
    }

    const letters = phoneMap[digits[index]];

    for (const letter of letters) {
      // strings are immutable — passing current+letter is auto-undo
      backtrack(index + 1, current + letter); // choose + explore + undo in one line
    }
  }

  backtrack(0, '');
  return result;
}

console.log(letterCombinations('23'));
// ["ad","ae","af","bd","be","bf","cd","ce","cf"]
```

---

## Dry run — `"23"`

| index | current | letters for digit | branches |
|---|---|---|---|
| 0 | `""` | `'2' → "abc"` | pick a, b, c |
| 1 | `"a"` | `'3' → "def"` | pick d→`"ad"`, e→`"ae"`, f→`"af"` |
| 1 | `"b"` | `'3' → "def"` | pick d→`"bd"`, e→`"be"`, f→`"bf"` |
| 1 | `"c"` | `'3' → "def"` | pick d→`"cd"`, e→`"ce"`, f→`"cf"` |

---

## Complexity

| Problem | Time | Space | Notes |
|---|---|---|---|
| Letter Combinations | O(4^n) | O(n) | at most 4 letters per digit |
| Expression Add Operators | O(4^n) | O(n) | at each position: `+`, `-`, `*`, or continue digit |
| Remove Invalid Parentheses | O(2^n) | O(n) | remove or keep each bracket |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Letter Combinations of Phone Number (LeetCode 17) | Map digit → letters, recurse per digit | Medium |
| Expression Add Operators (LeetCode 282) | Insert `+`, `-`, `*` between digits; track running value | Hard |
| Remove Invalid Parentheses (LeetCode 301) | BFS or backtrack; count mismatches first | Hard |
| Generate Parentheses (LeetCode 22) | Track open/close counts; prune when `close > open` | Medium |
| Word Break II (LeetCode 140) | Partition string into dictionary words | Hard |

---

## When to use / avoid

- Use when each position maps to a **small fixed set of choices** (digits to letters, operators to insert).
- Use when you need to **enumerate all valid strings** built character by character.
- Avoid when the number of positions is large and the branching factor is high — memoization or BFS on states is faster (Word Break II benefits from caching).
