---
id: bit-basics
title: Bit Basics
sidebar_label: 1. Bit Basics
---

# 🔩 Bit Basics

> **Definition:** The four core bitwise operators — AND (`&`), OR (`|`), XOR (`^`), NOT (`~`) — plus left shift (`<<`) and right shift (`>>`) — let you read, set, clear, and toggle any individual bit of an integer in O(1) time.

**Real-world analogy:** Think of an integer as a row of on/off light switches. AND turns a switch off (only stays on if both are on); OR turns it on; XOR flips it; NOT inverts every switch at once; `<<` and `>>` slide the whole row left or right.

---

## How it works

1. Write the integer in binary. Each bit position `i` has value `2^i`.
2. To **check** bit `i`: compute `n & (1 << i)`. Result is non-zero if that bit is 1.
3. To **set** bit `i`: compute `n | (1 << i)`.
4. To **clear** bit `i`: compute `n & ~(1 << i)`.
5. To **toggle** bit `i`: compute `n ^ (1 << i)`.
6. To **count set bits** (Brian Kernighan): repeatedly strip the lowest set bit with `n = n & (n - 1)` until `n === 0`.
7. To check **power of two**: `n > 0 && (n & (n - 1)) === 0` — a power of 2 has exactly one set bit.
8. To isolate the **rightmost set bit**: `n & (-n)`.

---

## Visual flow

```mermaid
flowchart TD
    Input["Input integer n"] --> Check{"Which operation?"}
    Check -->|"Check bit i"| C["n & (1 << i)"]
    Check -->|"Set bit i"| S["n | (1 << i)"]
    Check -->|"Clear bit i"| CL["n & ~(1 << i)"]
    Check -->|"Toggle bit i"| T["n ^ (1 << i)"]
    Check -->|"Count set bits"| KB["n = n & (n-1) loop"]
    C --> Out["Result"]
    S --> Out
    CL --> Out
    T --> Out
    KB --> Out
```

---

## Easy JavaScript code

```js
// ── ith-bit operations ──────────────────────────────────────
function checkBit(n, i)  { return (n & (1 << i)) !== 0; } // true if bit i is 1
function setBit(n, i)    { return n | (1 << i);           } // force bit i to 1
function clearBit(n, i)  { return n & ~(1 << i);          } // force bit i to 0
function toggleBit(n, i) { return n ^ (1 << i);           } // flip bit i

// ── Count set bits: Brian Kernighan's algorithm ──────────────
function countSetBits(n) {
  let count = 0;
  while (n !== 0) {
    n = n & (n - 1); // strips the lowest 1-bit each iteration
    count++;
  }
  return count;
}

// ── Power of two check ───────────────────────────────────────
const isPowerOfTwo = (n) => n > 0 && (n & (n - 1)) === 0;

// ── Rightmost set bit ────────────────────────────────────────
const rightmostSetBit = (n) => n & (-n);

// Demo
const x = 0b1010; // 10 in decimal
console.log(checkBit(x, 1));      // true  (bit 1 = 1)
console.log(checkBit(x, 0));      // false (bit 0 = 0)
console.log(setBit(x, 0));        // 11  (0b1011)
console.log(clearBit(x, 3));      // 2   (0b0010)
console.log(toggleBit(x, 2));     // 14  (0b1110)
console.log(countSetBits(x));     // 2
console.log(isPowerOfTwo(16));    // true
console.log(rightmostSetBit(12)); // 4  (0b0100)
```

---

## Dry run — `countSetBits(13)` where 13 = `0b1101`

| Step | `n` (binary) | `n & (n-1)` | `count` |
|---|---|---|---|
| Start | `1101` | — | 0 |
| 1 | `1101` | `1100` | 1 |
| 2 | `1100` | `1000` | 2 |
| 3 | `1000` | `0000` | 3 |
| End | `0000` | loop exits | **3** |

---

## Complexity

| Operation | Time | Space |
|---|---|---|
| Check / set / clear / toggle bit | O(1) | O(1) |
| Count set bits (Brian Kernighan) | O(k) where k = set bits | O(1) |
| Power-of-two check | O(1) | O(1) |
| Rightmost set bit | O(1) | O(1) |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Number of 1 Bits (LeetCode 191) | Brian Kernighan `n & (n-1)` loop | Easy |
| Power of Two (LeetCode 231) | `n > 0 && (n & (n-1)) === 0` | Easy |
| Power of Four (LeetCode 342) | Power of two + only even bit positions | Easy |
| Counting Bits (LeetCode 338) | DP: `bits[i] = bits[i >> 1] + (i & 1)` | Easy |
| Single Number (LeetCode 136) | XOR all — see XOR Tricks page | Easy |
| Reverse Bits (LeetCode 190) | Shift out lowest bit, shift into result | Medium |

---

## When to use / avoid

- Use when you need O(1) flag storage, toggling switches, or checking divisibility by powers of two.
- Avoid when the intent of the code matters more than micro-performance — bitwise code can be opaque; add comments.

**Next:** [XOR Tricks →](./02-xor-tricks.md)
