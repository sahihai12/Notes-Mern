---
id: math-number-properties
title: Number Properties
sidebar_label: 4. Number Properties
---

# 🔮 Number Properties

> **Definition:** Number properties are special structural rules that individual integers satisfy — being a perfect square, having digit-sum cycling to 1 (happy), or having digits cubed sum to itself (Armstrong/narcissistic). Recognizing these patterns lets you replace brute-force checks with `O(sqrt n)` or `O(log n)` solutions.

**Real-world analogy:** A perfect square is like a square room tiled exactly with equal square tiles. Newton's method finds the tile size (integer square root) without guessing every value — it converges like a laser-guided search.

---

## How it works

1. **Perfect squares — Newton's method:** Start with guess `x = n`. Repeatedly update `x = (x + n/x) / 2` until it stabilizes. The floor is `isqrt(n)`. Verify: `isqrt * isqrt === n`.
2. **Ugly numbers:** Numbers whose only prime factors are 2, 3, and 5. Check by dividing out 2s, 3s, 5s — if the result is 1, it is ugly.
3. **Happy numbers:** Square each digit, sum them. Repeat. If you reach 1 → happy. If you enter the cycle `4→16→37→58→89→145→42→20→4` → not happy. Use a set to detect cycles.
4. **Armstrong (narcissistic) numbers:** A `d`-digit number where the sum of each digit raised to the power `d` equals the number itself. Example: `153 = 1^3 + 5^3 + 3^3`.
5. **Integer square root trick:** For any problem asking "is `n` a perfect square?", compute `r = Math.round(Math.sqrt(n))` and check `r * r === n` — but be careful with floating-point precision near `2^53`.

---

## Visual flow

```mermaid
flowchart TD
    A["isqrt(n) via Newton"] --> B["x = n"]
    B --> C["x2 = floor((x + n/x) / 2)"]
    C --> D{"x2 < x?"}
    D -->|Yes| E["x = x2, repeat"]
    D -->|No| F["return x"]
    F --> G{"x * x === n?"}
    G -->|Yes| H["Perfect square"]
    G -->|No| I["Not a perfect square"]
```

---

## Easy JavaScript code

```js
// --- Integer square root (Newton's method) ---
// Returns floor(sqrt(n)) exactly, safe for large integers with BigInt
function isqrt(n) {
  if (n < 0n) return -1n;
  if (n === 0n) return 0n;
  let x = n;
  let x2 = (x + 1n) / 2n;
  while (x2 < x) {
    x = x2;
    x2 = (x + n / x) / 2n;
  }
  return x;
}

function isPerfectSquare(n) {
  const r = isqrt(BigInt(n));
  return r * r === BigInt(n);
}

// --- Ugly number check ---
function isUgly(n) {
  if (n <= 0) return false;
  for (const factor of [2, 3, 5]) {
    while (n % factor === 0) n = Math.floor(n / factor);
  }
  return n === 1;
}

// --- Happy number check (Floyd cycle or set) ---
function isHappy(n) {
  const seen = new Set();
  while (n !== 1 && !seen.has(n)) {
    seen.add(n);
    n = String(n).split('').reduce((sum, d) => sum + d * d, 0); // sum of squared digits
  }
  return n === 1;
}

// --- Armstrong / narcissistic number ---
function isArmstrong(n) {
  const digits = String(n).split('');
  const power = digits.length;
  const sum = digits.reduce((acc, d) => acc + Math.pow(Number(d), power), 0);
  return sum === n;
}

console.log(isPerfectSquare(49));   // true
console.log(isPerfectSquare(50));   // false
console.log(isUgly(12));            // true  (12 = 2^2 * 3)
console.log(isUgly(14));            // false (14 = 2 * 7, 7 is not 2/3/5)
console.log(isHappy(19));           // true
console.log(isHappy(4));            // false
console.log(isArmstrong(153));      // true  (1^3 + 5^3 + 3^3 = 153)
console.log(isArmstrong(9474));     // true  (9^4 + 4^4 + 7^4 + 4^4 = 9474)
```

---

## Dry run — Happy(19)

| Step | n | Digit squares | Sum |
|------|---|---------------|-----|
| 1 | 19 | 1^2 + 9^2 | 82 |
| 2 | 82 | 8^2 + 2^2 | 68 |
| 3 | 68 | 6^2 + 8^2 | 100 |
| 4 | 100 | 1^2 + 0 + 0 | 1 |
| 5 | **1** | — | **Happy** |

---

## Complexity

| Operation | Time | Space | Notes |
|-----------|------|-------|-------|
| Newton's isqrt | `O(log n)` iterations | `O(1)` | Use BigInt for safety |
| Ugly number check | `O(log n)` | `O(1)` | Divide by 2, 3, 5 |
| Happy number check | `O(log n)` per step | `O(log n)` set | At most ~20 unique values |
| Armstrong check | `O(d)` where d = digits | `O(d)` | d at most 10 for 32-bit int |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---------|----------------|------------|
| Happy Number (LeetCode 202) | Cycle detection with set | Easy |
| Ugly Number (LeetCode 263) | Divide by 2, 3, 5 | Easy |
| Ugly Number II (LeetCode 264) | 3-pointer DP / min-heap | Medium |
| Valid Perfect Square (LeetCode 367) | Newton's method or binary search | Easy |
| Count Odd Numbers in an Interval Range | Math pattern | Easy |
| Self Dividing Numbers (LeetCode 728) | Digit extraction | Easy |

---

## When to use / avoid

- Use Newton's `isqrt` over `Math.sqrt` when the number can exceed `Number.MAX_SAFE_INTEGER`.
- Use a set (not cycle detection) for happy numbers — the lookup table is tiny and a set is simpler.
- Avoid brute-force Armstrong search for large `d` — the count of narcissistic numbers is finite (only 88 exist in base 10).

**Next:** [Geometry Basics →](./05-geometry.md)
