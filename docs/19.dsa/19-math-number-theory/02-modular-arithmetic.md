---
id: math-modular-arithmetic
title: Modular Arithmetic
sidebar_label: 2. Modular Arithmetic
---

# 🧮 Modular Arithmetic

> **Definition:** Modular arithmetic is arithmetic on remainders. The expression `a mod m` is the remainder when `a` is divided by `m`. It keeps numbers small during large computations and is fundamental to cryptography, hashing, and competitive programming problems involving huge numbers.

**Real-world analogy:** A clock is modular arithmetic with `m = 12`. After 12 o'clock it wraps to 1 — the value never grows past the modulus. Computing `a^b mod m` is the same idea, just on much bigger numbers.

---

## How it works

1. **Modular exponentiation (fast power):** Compute `base^exp mod m` in `O(log exp)` by squaring: if `exp` is even, `base^exp = (base^(exp/2))^2`; if odd, `base^exp = base * base^(exp-1)`.
2. **Modular inverse:** The inverse of `a` modulo `m` is a number `x` such that `(a * x) mod m = 1`. Two approaches:
   - **Fermat's little theorem:** When `m` is prime, `a^(-1) mod m = a^(m-2) mod m`.
   - **Extended Euclidean:** Works for any coprime `a, m`.
3. **Chinese Remainder Theorem (CRT):** If `m1, m2, ...` are pairwise coprime, a system of modular equations has a unique solution modulo `m1 * m2 * ...`.
4. Modular arithmetic rules: `(a + b) mod m = ((a mod m) + (b mod m)) mod m`. Same for multiplication. **Division requires the modular inverse.**

---

## Visual flow

```mermaid
flowchart TD
    A["modPow(base, exp, mod)"]
    A --> B{"exp === 0?"}
    B -->|Yes| C["return 1"]
    B -->|No| D{"exp is even?"}
    D -->|Yes| E["half = modPow(base, exp/2, mod)"]
    E --> F["return (half * half) % mod"]
    D -->|No| G["return (base * modPow(base, exp-1, mod)) % mod"]
```

---

## Easy JavaScript code

```js
// --- Modular Exponentiation (fast power) ---
// Computes (base^exp) % mod in O(log exp)
function modPow(base, exp, mod) {
  let result = 1n; // use BigInt to avoid precision loss
  base = BigInt(base) % BigInt(mod);
  exp = BigInt(exp);
  mod = BigInt(mod);

  while (exp > 0n) {
    if (exp % 2n === 1n) {
      result = (result * base) % mod; // odd exponent: multiply in current base
    }
    exp = exp / 2n;          // halve the exponent
    base = (base * base) % mod; // square the base
  }
  return result;
}

// --- Modular Inverse via Fermat's Little Theorem (mod must be prime) ---
function modInverse(a, mod) {
  return modPow(a, BigInt(mod) - 2n, mod);
}

// --- Modular division ---
// (a / b) mod m = (a * modInverse(b, m)) mod m
function modDiv(a, b, mod) {
  return (BigInt(a) * modInverse(b, mod)) % BigInt(mod);
}

const MOD = 1_000_000_007;
console.log(modPow(2, 10, MOD));       // 1024n
console.log(modPow(3, 100, MOD));      // 981453966n
console.log(modInverse(3, MOD));       // 333333336n  (3 * 333333336 mod MOD = 1)
console.log(modDiv(6, 3, MOD));        // 2n
```

---

## Dry run — `modPow(2, 10, 1000000007)`

| Step | `exp` | `base` | `result` | Action |
|------|-------|--------|----------|--------|
| 1 | 10 | 2 | 1 | exp even → square base |
| 2 | 5 | 4 | 1 | exp odd → result = 1*4 = 4, square base |
| 3 | 2 | 16 | 4 | exp even → square base |
| 4 | 1 | 256 | 4 | exp odd → result = 4*256 = 1024 |
| 5 | 0 | — | **1024** | done |

---

## Complexity

| Operation | Time | Notes |
|-----------|------|-------|
| Modular exponentiation | `O(log exp)` | Use BigInt in JS |
| Modular inverse (Fermat) | `O(log mod)` | Requires prime mod |
| Modular inverse (Extended Euclid) | `O(log min(a,mod))` | Works for any coprime pair |
| CRT (k equations) | `O(k log mod)` | Pairwise coprime moduli |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---------|----------------|------------|
| Pow(x, n) (LeetCode 50) | Fast exponentiation | Medium |
| Count Ways to Build Good Strings (LeetCode 2466) | DP with mod | Medium |
| Factorial Trailing Zeroes (LeetCode 172) | Count factors of 5 | Medium |
| Super Pow (LeetCode 372) | Modular exponentiation per digit | Medium |
| Combination Sum IV with mod | Modular DP + inverse | Medium |
| Find the Number of Good Pairs II | Modular inverse + counting | Hard |

---

## When to use / avoid

- Use modular exponentiation whenever the problem says `return answer mod 10^9+7`.
- Use `BigInt` in JavaScript when inputs exceed `Number.MAX_SAFE_INTEGER` (`2^53 - 1`).
- Avoid plain `Math.pow` for modular problems — it loses precision for large numbers.
- CRT is rarely needed outside competitive programming — recognize it when you see a system of congruences.

**Next:** [Combinatorics →](./03-combinatorics.md)
