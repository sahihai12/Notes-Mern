---
id: bit-overview
title: Bit Manipulation — Overview
sidebar_label: 0. Overview
---

# 🔧 Bit Manipulation — Overview

> **Definition:** Bit manipulation means reading and writing individual binary digits (bits) of an integer directly — using bitwise operators instead of arithmetic. Because CPUs execute these operations in a single clock cycle, they are often the fastest possible way to solve a problem involving numbers, flags, or sets.

**Operate on individual bits for speed and clever tricks — masks, XOR identities, and power-of-two checks.**

---

## Patterns in this topic

```mermaid
flowchart TD
    Root["Bit Manipulation"]
    Root --> A["01 · Bit Basics\nAND / OR / XOR / NOT / Shifts\nCheck, set, clear, toggle ith bit\nCount set bits"]
    Root --> B["02 · XOR Tricks\nFind unique numbers\nMissing number\nSwap without temp"]
    Root --> C["03 · Bitmask for Subsets\nEnumerate all 2^n subsets\nBitmask DP"]
    Root --> D["04 · Bit Math\nReverse bits\nHamming weight\nRange operations"]
```

---

## Patterns at a glance

| # | Pattern | Key idea | Typical complexity |
|---|---|---|---|
| 1 | [Bit Basics](./01-basics.md) | AND / OR / XOR masks on a single bit position | O(1) per operation |
| 2 | [XOR Tricks](./02-xor-tricks.md) | XOR cancels duplicates; finds the odd-one-out | O(n) time, O(1) space |
| 3 | [Bitmask for Subsets](./03-bitmask-subsets.md) | Integer as a membership bitfield; iterate all `1 << n` subsets | O(2^n · n) |
| 4 | [Bit Math](./04-bit-math.md) | Reverse bits, Hamming weight, range bit tricks | O(log n) or O(1) |

---

## JavaScript notes

> JS bitwise operators (`&`, `|`, `^`, `~`, `<<`, `>>`, `>>>`) silently coerce both operands to **32-bit signed integers** before operating, then return a 32-bit signed integer. This means values above `2^31 - 1` (2 147 483 647) can flip sign. Always use `>>>` (unsigned right shift) when you need a logical shift that keeps the result non-negative — for example when inspecting the high bit of a 32-bit pattern.

---

**Start:** [Bit Basics →](./01-basics.md)
