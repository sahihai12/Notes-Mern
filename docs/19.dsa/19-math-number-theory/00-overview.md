---
id: math-overview
title: Math & Number Theory — Overview
sidebar_label: 0. Overview
---

# 🔢 Math & Number Theory — Overview

> **Math & Number Theory** is the branch of algorithms dealing with integer properties, divisibility, prime numbers, and modular arithmetic. These techniques unlock elegant `O(log n)` or `O(sqrt n)` solutions to problems that would otherwise require brute-force iteration — making them essential for competitive programming and backend engineering.

GCD, primes, modular arithmetic and combinatorics — the toolkit behind many "trick" problems.

---

## Patterns in this topic

```mermaid
flowchart TD
    Root["🔢 Math & Number Theory"]
    Root --> F["01. Fundamentals\n(GCD, Sieve, Primes)"]
    Root --> M["02. Modular Arithmetic\n(Fast Power, Inverse, CRT)"]
    Root --> C["03. Combinatorics\n(nCr, Catalan, Pigeonhole)"]
    Root --> N["04. Number Properties\n(Squares, Ugly, Armstrong)"]
    Root --> G["05. Geometry Basics\n(Convex Hull, Sweep, PIP)"]
```

---

## Patterns at a glance

| # | Pattern | Key algorithms | Typical complexity |
|---|---------|----------------|--------------------|
| 1 | [Fundamentals](./01-fundamentals.md) | GCD (Euclidean), Sieve of Eratosthenes, Prime factorization | `O(log n)` / `O(n log log n)` |
| 2 | [Modular Arithmetic](./02-modular-arithmetic.md) | Fast exponentiation, Modular inverse, CRT | `O(log n)` |
| 3 | [Combinatorics](./03-combinatorics.md) | Factorials with mod, Pascal's triangle, Catalan numbers | `O(n^2)` precompute |
| 4 | [Number Properties](./04-number-properties.md) | Newton's sqrt, Ugly numbers, Armstrong check | `O(sqrt n)` |
| 5 | [Geometry Basics](./05-geometry.md) | Convex hull, Line sweep, Point-in-polygon | `O(n log n)` |

---

## JavaScript notes

> For large values use **BigInt**; a plain `Number` is only exact up to `2^53 - 1` (`Number.MAX_SAFE_INTEGER`).
> When you see modular arithmetic problems with values near `10^18`, reach for `BigInt` immediately.

---

**Start:** [Fundamentals →](./01-fundamentals.md)
