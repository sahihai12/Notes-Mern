---
id: math-fundamentals
title: Fundamentals
sidebar_label: 1. Fundamentals
---

# 🔢 Fundamentals

> **Definition:** The foundation of number theory rests on divisibility. The **GCD** (Greatest Common Divisor) of two numbers is the largest integer that divides both. The **Sieve of Eratosthenes** is the classic algorithm for finding all primes up to `n` in `O(n log log n)` time. **Prime factorization** decomposes any integer into its prime building blocks in `O(sqrt n)` steps.

**Real-world analogy:** GCD is like finding the largest tile size that perfectly covers two differently-sized rooms — no cuts, no gaps. The sieve is like a fishnet that catches composites and lets primes fall through.

---

## How it works

1. **GCD (Euclidean):** `gcd(a, b) = gcd(b, a % b)`. Base case: `gcd(a, 0) = a`. Recurse until remainder is 0.
2. **LCM:** Derived from GCD as `lcm(a, b) = (a / gcd(a, b)) * b` (divide first to avoid overflow).
3. **Sieve of Eratosthenes:** Start with an array of booleans `[0..n]` all `true`. For each prime `p` starting at 2, mark every multiple of `p` as composite. Remaining `true` entries are prime.
4. **Prime factorization:** Divide the number by 2, then by every odd number up to `sqrt(n)`. Any remainder `> 1` is itself a prime factor.
5. **Extended Euclidean:** Finds integers `x, y` such that `ax + by = gcd(a, b)` — needed for modular inverse.

---

## Visual flow

```mermaid
flowchart TD
    A["gcd(48, 18)"] --> B["gcd(18, 48 mod 18) = gcd(18, 12)"]
    B --> C["gcd(12, 18 mod 12) = gcd(12, 6)"]
    C --> D["gcd(6, 12 mod 6) = gcd(6, 0)"]
    D --> E["return 6"]
```

---

## Easy JavaScript code

```js
// --- GCD (Euclidean, recursive) ---
function gcd(a, b) {
  return b === 0 ? a : gcd(b, a % b);
}

// LCM derived from GCD
function lcm(a, b) {
  return (a / gcd(a, b)) * b; // divide first to reduce overflow risk
}

// --- Sieve of Eratosthenes ---
function sieve(n) {
  const isPrime = new Array(n + 1).fill(true);
  isPrime[0] = isPrime[1] = false;

  for (let p = 2; p * p <= n; p++) {
    if (isPrime[p]) {
      // mark all multiples of p as composite
      for (let multiple = p * p; multiple <= n; multiple += p) {
        isPrime[multiple] = false;
      }
    }
  }

  // collect primes
  return isPrime.reduce((acc, val, idx) => (val ? [...acc, idx] : acc), []);
}

// --- Prime factorization O(sqrt n) ---
function primeFactors(n) {
  const factors = [];
  for (let d = 2; d * d <= n; d++) {
    while (n % d === 0) {
      factors.push(d);
      n = Math.floor(n / d);
    }
  }
  if (n > 1) factors.push(n); // remaining factor is prime
  return factors;
}

console.log(gcd(48, 18));          // 6
console.log(lcm(4, 6));            // 12
console.log(sieve(30));            // [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]
console.log(primeFactors(84));     // [2, 2, 3, 7]
```

---

## Dry run — Sieve up to 20

| Index | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 13 | 17 | 19 |
|-------|---|---|---|---|---|---|---|---|---|---|----|----|----|----|-----|
| After marking multiples of 2 | F | F | T | T | F | T | F | T | F | T | F | T | T | T | T |
| After marking multiples of 3 | F | F | T | T | F | T | F | T | F | F | F | T | T | T | T |
| Result primes | | | 2 | 3 | | 5 | | 7 | | | | 11 | 13 | 17 | 19 |

---

## Complexity

| Algorithm | Time | Space | Notes |
|-----------|------|-------|-------|
| GCD (Euclidean) | `O(log(min(a,b)))` | `O(log n)` stack | Very fast |
| LCM | `O(log(min(a,b)))` | `O(1)` | Derived from GCD |
| Sieve of Eratosthenes | `O(n log log n)` | `O(n)` | Best for all primes up to n |
| Segmented Sieve | `O(n log log n)` | `O(sqrt n)` | Use when n is huge |
| Prime factorization | `O(sqrt n)` | `O(log n)` | Single number |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---------|----------------|------------|
| GCD of Array | Apply `gcd` pairwise or reduce | Easy |
| Count Primes (LeetCode 204) | Sieve of Eratosthenes | Easy |
| Ugly Number II (LeetCode 264) | Prime factorization / DP | Medium |
| Largest Component Size by Common Factor | GCD + Union-Find | Hard |
| Find the Closest Palindrome | Number manipulation | Hard |
| Smallest Value After Replacing With Sum of Prime Factors | Factorization loop | Medium |

---

## When to use / avoid

- Use GCD when simplifying fractions, finding tile sizes, or LCM for scheduling problems.
- Use the Sieve when you need all primes up to a fixed `n` — precompute once, query many times.
- Avoid the naive trial division for large `n`; use the sieve instead.
- Avoid recursion for GCD on platforms with tight stack limits — use the iterative version.

**Next:** [Modular Arithmetic →](./02-modular-arithmetic.md)
