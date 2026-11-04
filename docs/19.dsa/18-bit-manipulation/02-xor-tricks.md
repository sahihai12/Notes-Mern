---
id: bit-xor-tricks
title: XOR Tricks
sidebar_label: 2. XOR Tricks
---

# ⊕ XOR Tricks

> **Definition:** XOR (`^`) is a bitwise operator with three golden properties: `a ^ a = 0` (self-cancellation), `a ^ 0 = a` (identity), and commutativity + associativity. These three properties together let you cancel duplicate values in a stream with O(1) extra space.

**Real-world analogy:** XOR is like a toggle light switch. Flipping the same switch twice brings you back to where you started. If everyone in a room flips a switch an even number of times, the room stays unchanged — only the person who flipped an odd number of times leaves a mark.

---

## How it works

1. **Single number** (all others appear twice): XOR every element. Pairs cancel to 0; the lone value survives.
2. **Single number II** (all others appear three times): Count bits modulo 3. Any bit set in exactly one number survives.
3. **Two non-repeating numbers**: XOR all → `xorAll = a ^ b`. Find any set bit (`xorAll & (-xorAll)`). Partition array by that bit; XOR each partition separately to get `a` and `b`.
4. **Missing number** in `[0..n]`: XOR indices `0..n` with all elements. Paired values cancel; the missing index survives.
5. **Swap without temp**: `a ^= b; b ^= a; a ^= b;` — works because XOR is its own inverse.

---

## Visual flow

```mermaid
flowchart TD
    Start["Array of integers"] --> Q{"How many\nodd-count\nelements?"}
    Q -->|"Exactly 1"| One["XOR all elements\nResult = unique number"]
    Q -->|"Exactly 2"| Two["XOR all -> xorAll\nFind separator bit\nPartition + XOR each half"]
    Q -->|"All appear 3x\nexcept one"| Three["Count each bit mod 3\nReconstruct the lone number"]
    One --> Ans["Answer"]
    Two --> Ans
    Three --> Ans
```

---

## Easy JavaScript code

```js
// ── Single Number: one element appears once, rest appear twice ──
function singleNumber(nums) {
  let xor = 0;
  for (const n of nums) xor ^= n; // pairs cancel to 0
  return xor;
}

// ── Find the Two Unique Numbers: rest appear twice ──────────────
function singleNumberIII(nums) {
  // Step 1: XOR all — gives xorAll = a ^ b
  let xorAll = 0;
  for (const n of nums) xorAll ^= n;

  // Step 2: isolate any differing bit between a and b
  const diff = xorAll & (-xorAll); // rightmost set bit

  // Step 3: partition by that bit and XOR each group
  let a = 0;
  for (const n of nums) {
    if (n & diff) a ^= n; // group where that bit is 1
  }
  const b = xorAll ^ a; // the other unique number

  return [a, b];
}

// ── Missing Number in [0..n] ────────────────────────────────────
function missingNumber(nums) {
  let xor = nums.length; // start with n
  for (let i = 0; i < nums.length; i++) {
    xor ^= i ^ nums[i]; // XOR index and value — pairs cancel
  }
  return xor;
}

// ── Swap without a temp variable ────────────────────────────────
function swapXOR(a, b) {
  a ^= b; // a now holds a ^ b
  b ^= a; // b becomes (a ^ b) ^ b = a
  a ^= b; // a becomes (a ^ b) ^ a = b
  return [a, b];
}

console.log(singleNumber([4, 1, 2, 1, 2]));        // 4
console.log(singleNumberIII([1, 2, 1, 3, 2, 5]));  // [3, 5] (order may vary)
console.log(missingNumber([3, 0, 1]));              // 2
console.log(swapXOR(7, 13));                        // [13, 7]
```

---

## Dry run — `singleNumber([2, 3, 2, 4, 4])`

| Step | Element | `xor` (binary) | `xor` (decimal) |
|---|---|---|---|
| Init | — | `000` | 0 |
| 1 | 2 (`010`) | `010` | 2 |
| 2 | 3 (`011`) | `001` | 1 |
| 3 | 2 (`010`) | `011` | 3 |
| 4 | 4 (`100`) | `111` | 7 |
| 5 | 4 (`100`) | `011` | **3** |

Result = **3** (the only element appearing once).

---

## Complexity

| Algorithm | Time | Space |
|---|---|---|
| Single Number | O(n) | O(1) |
| Two Non-Repeating Numbers | O(n) | O(1) |
| Missing Number (XOR method) | O(n) | O(1) |
| Single Number II (bit counts) | O(32·n) = O(n) | O(1) |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Single Number (LeetCode 136) | XOR all, pairs cancel | Easy |
| Missing Number (LeetCode 268) | XOR indices with values | Easy |
| Find the Difference (LeetCode 389) | XOR both strings' char codes | Easy |
| Single Number III (LeetCode 260) | XOR all; partition by diff bit | Medium |
| Single Number II (LeetCode 137) | Count bits mod 3 | Medium |
| XOR Queries of a Subarray (LeetCode 1310) | Prefix XOR array | Medium |

---

## When to use / avoid

- Use whenever you need to find an element with an odd count in O(1) space — XOR is the idiomatic tool.
- Use for missing-element problems in a range — XOR the expected sequence against the actual one.
- Avoid for problems where elements appear an even-but-not-two count; you need the modular bit-count approach instead.

**Next:** [Bitmask for Subsets →](./03-bitmask-subsets.md)
