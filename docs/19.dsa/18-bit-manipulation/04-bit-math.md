---
id: bit-bit-math
title: Bit Math
sidebar_label: 4. Bit Math
---

# ➗ Bit Math

> **Definition:** Bit Math covers algorithms that perform arithmetic or structural operations purely via bitwise operators — reversing the bit-order of an integer, counting its 1-bits (Hamming weight), and applying bit tricks across a range of numbers instead of one at a time.

**Real-world analogy:** Reversing bits is like reading a sentence backwards letter by letter. Hamming weight is like counting how many light switches are on in a 32-switch panel. Range bit tricks are like knowing that every even number has bit 0 off — without checking each one.

---

## How it works

1. **Reverse bits**: Feed bits one at a time from the source into a result integer. For each of 32 positions: shift `result` left by 1, OR in the lowest bit of `n` (`n & 1`), then shift `n` right by 1 (`n >>>= 1`).
2. **Hamming weight** (count 1-bits): Same Brian Kernighan loop as Bit Basics — `n = n & (n - 1)` strips the lowest set bit each iteration; or use the parallel bit-counting trick below.
3. **Bit tricks over ranges**:
   - Count of set bits from `0` to `n`: use the pattern that bits alternate with periods `2^(k+1)`.
   - XOR of all integers from `1` to `n` follows a 4-cycle: `n, 1, n+1, 0` depending on `n % 4`.
   - Even/odd check: `n & 1` (0 = even, 1 = odd). Division by 2: `n >> 1`. Multiply by 2: `n << 1`.

---

## Visual flow

```mermaid
flowchart TD
    Start["32-bit integer n"] --> Q{"Operation?"}
    Q -->|"Reverse bits"| Rev["Loop 32 times\nresult = result<<1 OR n&1\nn = n>>>1"]
    Q -->|"Hamming weight"| HW["n = n & (n-1) loop\nOR parallel bit count"]
    Q -->|"Range XOR 1..n"| RX["Check n mod 4\nReturn n or 1 or n+1 or 0"]
    Q -->|"Even/Odd"| EO["n & 1"]
    Rev --> Out["Result"]
    HW --> Out
    RX --> Out
    EO --> Out
```

---

## Easy JavaScript code

```js
// ── Reverse 32-bit integer ───────────────────────────────────────
function reverseBits(n) {
  let result = 0;
  for (let i = 0; i < 32; i++) {
    result = (result << 1) | (n & 1); // shift result left, bring in lowest bit of n
    n >>>= 1;                          // unsigned right shift (logical shift)
  }
  return result >>> 0; // ensure unsigned 32-bit representation
}

// ── Hamming Weight (number of 1-bits) ───────────────────────────
function hammingWeight(n) {
  let count = 0;
  while (n !== 0) {
    n = n & (n - 1); // strip lowest set bit
    count++;
  }
  return count;
}

// ── XOR of all integers from 1 to n (O(1) formula) ─────────────
function xorUpToN(n) {
  // Pattern repeats every 4: n%4===0 -> n, ===1 -> 1, ===2 -> n+1, ===3 -> 0
  const r = n % 4;
  if (r === 0) return n;
  if (r === 1) return 1;
  if (r === 2) return n + 1;
  return 0;
}

// ── Common 1-liners ─────────────────────────────────────────────
const isEven        = (n) => (n & 1) === 0;
const divideByTwo   = (n) => n >> 1;       // arithmetic right shift
const multiplyByTwo = (n) => n << 1;

// Demo
console.log(reverseBits(0b00000010100101000001111010011100)); // 964176192
console.log(hammingWeight(11));   // 3  (11 = 0b1011, three 1-bits)
console.log(xorUpToN(5));         // 1  (1^2^3^4^5 = 1)
console.log(isEven(14));          // true
console.log(divideByTwo(10));     // 5
console.log(multiplyByTwo(7));    // 14
```

---

## Dry run — `reverseBits(0b1011)` (treating as 4-bit for clarity)

| Iteration | `n` (binary) | `n & 1` | `result` before | `result` after |
|---|---|---|---|---|
| 1 | `1011` | 1 | `0000` | `0001` |
| 2 | `0101` | 1 | `0001` | `0011` |
| 3 | `0010` | 0 | `0011` | `0110` |
| 4 | `0001` | 1 | `0110` | `1101` |

`0b1011` reversed → `0b1101` (for a 4-bit window).

---

## Complexity

| Operation | Time | Space |
|---|---|---|
| Reverse bits (32-bit) | O(32) = O(1) | O(1) |
| Hamming weight (Kernighan) | O(k) where k = set bits | O(1) |
| XOR from 1 to n (formula) | O(1) | O(1) |
| Even/Odd, ×2, ÷2 | O(1) | O(1) |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Reverse Bits (LeetCode 190) | 32-iteration shift-and-OR | Easy |
| Number of 1 Bits (LeetCode 191) | Kernighan `n & (n-1)` | Easy |
| Hamming Distance (LeetCode 461) | `countSetBits(a ^ b)` | Easy |
| Total Hamming Distance (LeetCode 477) | Count per bit position across all pairs | Medium |
| Bitwise AND of Numbers Range (LeetCode 201) | Strip rightmost differing bits | Medium |
| Sum of Two Integers (LeetCode 371) | Add via XOR + carry via AND | Medium |

---

## When to use / avoid

- Use `n & 1` and shift operators whenever you need fast power-of-two arithmetic or parity checks.
- Use `reverseBits` / `hammingWeight` patterns for hardware simulation or competitive programming.
- Avoid when the problem deals with very large integers (BigInt) — JS bitwise ops cap at 32 bits and will silently truncate.
