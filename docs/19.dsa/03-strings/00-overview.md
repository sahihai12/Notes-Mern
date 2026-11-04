---
id: strings-overview
title: Strings — Overview & Cheat Sheet
sidebar_label: 0. Overview & Cheat Sheet
---

# 🔤 Strings — Overview

> **Strings** are immutable sequences of characters. Every interview-style string problem maps to one of a small set of patterns — sliding window, two pointers, hashing, pattern matching, or dynamic programming. Knowing *which* pattern fits which problem is 80% of the battle.

---

## Patterns in this topic

```mermaid
flowchart TD
    Strings["🔤 Strings"] --> SW["🪟 Sliding Window"]
    Strings --> TP["↔️ Two Pointers"]
    Strings --> PM["🔎 Pattern Matching"]
    Strings --> PA["🪞 Palindrome"]
    Strings --> SH["#️⃣ String Hashing"]
    Strings --> AF["🔀 Anagram & Frequency"]
    Strings --> AD["🧠 Advanced Strings"]

    SW --> SW1["Longest substring without repeating"]
    SW --> SW2["Minimum window substring"]
    TP --> TP1["Valid palindrome check"]
    TP --> TP2["Reverse words in string"]
    PM --> PM1["KMP — O(n+m)"]
    PM --> PM2["Rabin-Karp rolling hash"]
    PA --> PA1["Expand from center"]
    PA --> PA2["Manacher's algorithm"]
    SH --> SH1["Polynomial rolling hash"]
    AF --> AF1["Group anagrams"]
    AF --> AF2["Valid anagram"]
    AD --> AD1["Edit distance DP"]
    AD --> AD2["Suffix array + LCP"]
```

---

## Patterns at a glance

| # | Pattern | Key idea | Typical complexity |
|---|---|---|---|
| 1 | [Sliding Window](./01-sliding-window.md) | Expand/shrink a window with a frequency map | O(n) |
| 2 | [Two Pointers](./02-two-pointers.md) | Left + right pointers moving inward or across two strings | O(n) |
| 3 | [Pattern Matching](./03-pattern-matching.md) | KMP prefix table; Rabin-Karp rolling hash | O(n+m) |
| 4 | [Palindrome](./04-palindrome.md) | Expand from center; Manacher's O(n) | O(n²) – O(n) |
| 5 | [String Hashing](./05-string-hashing.md) | Polynomial hash for O(1) substring comparison | O(n) build, O(1) query |
| 6 | [Anagram & Frequency](./06-anagram-frequency.md) | Character frequency map / sorted key grouping | O(n · k log k) |
| 7 | [Advanced Strings](./07-advanced.md) | Edit distance DP; Aho-Corasick; suffix arrays | O(nm) – O(n log n) |

---

## JavaScript notes

> JS strings are immutable — build results with an array and `.join('')`.
> Use `charCodeAt` / `codePointAt` for hashing.
> `str.split('')` gives you a mutable character array; `Array.from(str)` handles Unicode surrogate pairs correctly.

---

**Start:** [Sliding Window on Strings →](./01-sliding-window.md)
