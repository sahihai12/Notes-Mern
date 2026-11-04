---
id: arrays-prefix-suffix-sum
title: Prefix / Suffix Sum
sidebar_label: "3. Prefix / Suffix Sum"
---

# ➕ Prefix / Suffix Sum

> **Definition:** A prefix sum array stores the cumulative total up to each index, so any subarray sum can be answered in O(1) by subtracting two pre-computed values instead of iterating every time.

**Real-world analogy:** A bank statement with a running balance column. To know how much you spent between day 10 and day 20, you subtract the balance on day 9 from the balance on day 20 — one subtraction, no re-reading every transaction.

---

## How it works

1. Build `prefix` where `prefix[i] = arr[0] + arr[1] + ... + arr[i]`.
2. Sum of `arr[l..r]` = `prefix[r] - prefix[l-1]` (or just `prefix[r]` when `l == 0`).
3. A common trick: pad with a leading zero so `prefix[0] = 0` and every range is just `prefix[r+1] - prefix[l]`.
4. For problems involving "subarray sum equals k", store prefix sums in a HashMap to find the complement in O(1).

---

## Visual flow

```mermaid
flowchart TD
    Input["arr = [3, 1, 4, 1, 5]"] --> Build["Build prefix: [0, 3, 4, 8, 9, 14]"]
    Build --> Query{"Query sum of arr[1..3]?"}
    Query --> Calc["prefix[4] - prefix[1] = 9 - 3 = 6"]
    Calc --> Answer(["Answer: 6 ✅"])
```

---

## Easy JavaScript code

```js
// Build prefix sum array (1-indexed with leading 0 for clean range queries)
function buildPrefix(arr) {
  const prefix = new Array(arr.length + 1).fill(0);

  for (let i = 0; i < arr.length; i++) {
    prefix[i + 1] = prefix[i] + arr[i]; // accumulate
  }

  return prefix;
}

// Range sum query in O(1)
function rangeSum(prefix, l, r) {
  return prefix[r + 1] - prefix[l]; // sum of arr[l..r]
}

// Subarray sum equals k — count subarrays using prefix + HashMap
function subarraySumEqualsK(arr, k) {
  const count = new Map();
  count.set(0, 1); // empty prefix has sum 0
  let prefixSum = 0;
  let result = 0;

  for (let i = 0; i < arr.length; i++) {
    prefixSum += arr[i];

    // if (prefixSum - k) exists in map, those starting points give sum k
    const complement = prefixSum - k;
    result += count.get(complement) || 0;

    count.set(prefixSum, (count.get(prefixSum) || 0) + 1);
  }

  return result;
}

const arr = [3, 1, 4, 1, 5];
const prefix = buildPrefix(arr);
console.log(rangeSum(prefix, 1, 3)); // 6  (1+4+1)
console.log(subarraySumEqualsK([1, 1, 1], 2)); // 2
```

---

## Dry run — `subarraySumEqualsK([1,1,1], k=2)`

| i | arr[i] | prefixSum | complement | map before | result |
|---|---|---|---|---|---|
| - | - | 0 | - | `{0:1}` | 0 |
| 0 | 1 | 1 | -1 | `{0:1}` | 0 |
| 1 | 1 | 2 | 0 | `{0:1, 1:1}` | 1 |
| 2 | 1 | 3 | 1 | `{0:1, 1:1, 2:1}` | 2 |

---

## Complexity

| Case | Time | Why |
|---|---|---|
| Build prefix | **O(n)** | single pass |
| Range query | **O(1)** | one subtraction |
| Subarray sum = k | **O(n)** | single pass with HashMap lookups |

**Space:** O(n) for the prefix array or HashMap.

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Subarray sum equals k | Build prefix sums, store in HashMap, look up `prefixSum - k` at each step | Medium |
| Product of array except self | Left-product prefix pass + right-product suffix pass, multiply at each index | Medium |
| 2D prefix sum — matrix range queries | Extend to 2D: `prefix[r][c] = val + up + left - diagonal` then query in O(1) | Medium |

---

## When to use / avoid

- Use when you need many range-sum queries on a static array — O(1) per query beats O(n) brute force.
- Use when counting subarrays with a target sum (prefix + HashMap is the gold standard).
- Avoid when the array is modified frequently; a Fenwick tree (Binary Indexed Tree) handles dynamic updates better.

**Next:** [Kadane's Algorithm →](./04-kadane.md)
