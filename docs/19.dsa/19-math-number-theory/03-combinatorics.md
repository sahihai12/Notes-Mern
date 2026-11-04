---
id: math-combinatorics
title: Combinatorics
sidebar_label: 3. Combinatorics
---

# 🎲 Combinatorics

> **Definition:** Combinatorics is the study of counting, arranging, and selecting objects. In competitive programming it covers computing binomial coefficients `nCr`, counting arrangements with the stars-and-bars technique, generating Catalan numbers, and applying the Pigeonhole principle to prove bounds.

**Real-world analogy:** How many different 5-card hands exist in a 52-card deck? That is `C(52, 5)` — combinatorics gives the formula. The Pigeonhole principle tells you that if 13 people attend a party, at least two share a birth month — by counting alone, no logic needed.

---

## How it works

1. **Factorial:** `n! = n * (n-1) * ... * 1`. Precompute factorials and their modular inverses for fast `nCr`.
2. **nCr (binomial coefficient):** `C(n, r) = n! / (r! * (n-r)!)`. Use modular inverse to divide under a prime modulus.
3. **Pascal's triangle:** `C(n, r) = C(n-1, r-1) + C(n-1, r)`. Precompute a 2-D table in `O(n^2)` for small `n`.
4. **Stars and bars:** Number of ways to distribute `n` identical items into `k` distinct bins = `C(n + k - 1, k - 1)`.
5. **Catalan numbers:** `Cat(n) = C(2n, n) / (n + 1)`. Count valid bracket sequences, BST shapes, triangulations, etc.
6. **Pigeonhole principle:** If `n` items are placed into `k` containers and `n > k`, at least one container holds more than one item.

---

## Visual flow

```mermaid
flowchart TD
    A["nCr query"] --> B{"n small (n <= 1000)?"}
    B -->|Yes| C["Pascal triangle O(n^2) table"]
    B -->|No| D{"mod is prime?"}
    D -->|Yes| E["Precompute factorials + modInverse via Fermat"]
    D -->|No| F["Lucas theorem or other approach"]
    C --> G["Return dp[n][r]"]
    E --> G2["Return fact[n] * invFact[r] * invFact[n-r] % MOD"]
```

---

## Easy JavaScript code

```js
const MOD = 1_000_000_007n;

// --- Modular exponentiation helper (BigInt) ---
function modPow(base, exp, mod) {
  let result = 1n;
  base %= mod;
  while (exp > 0n) {
    if (exp % 2n === 1n) result = result * base % mod;
    exp /= 2n;
    base = base * base % mod;
  }
  return result;
}

// --- Precompute factorials and inverse factorials up to maxN ---
function buildFactorials(maxN) {
  const fact = new Array(maxN + 1).fill(0n);
  const invFact = new Array(maxN + 1).fill(0n);
  fact[0] = 1n;
  for (let i = 1; i <= maxN; i++) fact[i] = fact[i - 1] * BigInt(i) % MOD;
  invFact[maxN] = modPow(fact[maxN], MOD - 2n, MOD); // Fermat inverse
  for (let i = maxN - 1; i >= 0; i--) invFact[i] = invFact[i + 1] * BigInt(i + 1) % MOD;
  return { fact, invFact };
}

const { fact, invFact } = buildFactorials(1000);

// nCr using precomputed factorials
function nCr(n, r) {
  if (r < 0 || r > n) return 0n;
  return fact[n] * invFact[r] % MOD * invFact[n - r] % MOD;
}

// --- Catalan number: C(2n, n) / (n + 1) ---
function catalan(n) {
  return nCr(2 * n, n) * modPow(BigInt(n + 1), MOD - 2n, MOD) % MOD;
}

console.log(nCr(10, 3).toString());   // 120
console.log(nCr(52, 5).toString());   // 2598960
console.log(catalan(5).toString());   // 42  (valid bracket sequences for 5 pairs)
```

---

## Dry run — Pascal's triangle rows 0-5

| n\r | 0 | 1 | 2 | 3 | 4 | 5 |
|-----|---|---|---|---|---|---|
| 0 | 1 | | | | | |
| 1 | 1 | 1 | | | | |
| 2 | 1 | 2 | 1 | | | |
| 3 | 1 | 3 | 3 | 1 | | |
| 4 | 1 | 4 | 6 | 4 | 1 | |
| 5 | 1 | 5 | 10 | 10 | 5 | 1 |

Each cell = left-above + above. `C(5, 2) = 10`. ✅

---

## Complexity

| Technique | Precompute | Query | Space |
|-----------|-----------|-------|-------|
| Pascal's triangle | `O(n^2)` | `O(1)` | `O(n^2)` |
| Factorial + modInverse | `O(n)` | `O(1)` | `O(n)` |
| Catalan(n) single | — | `O(log n)` | `O(1)` |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---------|----------------|------------|
| Pascal's Triangle (LeetCode 118) | Build DP table row by row | Easy |
| Unique Paths (LeetCode 62) | `C(m+n-2, m-1)` | Medium |
| Unique Paths II (LeetCode 63) | DP with obstacles | Medium |
| Count Number of Texts (LeetCode 2266) | Combinatorics + DP | Medium |
| Number of Dice Rolls With Target Sum (LeetCode 1155) | DP mod | Medium |
| Kth Smallest Number in Multiplication Table | Binary search + counting | Hard |

---

## When to use / avoid

- Reach for precomputed factorials whenever `n` up to `10^6` and queries are many.
- Use Pascal's triangle only when `n <= 1000` — `O(n^2)` space blows up for large `n`.
- Apply Catalan numbers to bracket / BST / path counting patterns — recognize the `C(2n,n)/(n+1)` shape.
- Pigeonhole is a proof technique, not code — but knowing it helps you reason about existence and worst-cases.

**Next:** [Number Properties →](./04-number-properties.md)
