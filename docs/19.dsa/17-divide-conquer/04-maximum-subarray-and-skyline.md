---
id: dc-maximum-subarray-and-skyline
title: Maximum Subarray & Skyline
sidebar_label: 4. Max Subarray & Skyline
---

# 🌆 Maximum Subarray & Skyline

> **Definition:** This page covers three related D&C problems that all use a **split-then-combine-across-midpoint** pattern: (1) Maximum Subarray Sum finds the contiguous sub-array with the largest sum; (2) The Skyline Problem merges building silhouettes; (3) Strassen's Algorithm multiplies matrices faster than the naive `O(n³)`.

**Real-world analogy:** Think of city skylines — each building contributes to a merged silhouette. Merging two skylines is exactly like merging two sorted lists, which is the heart of all three algorithms here.

---

## How it works — Maximum Subarray (D&C)

1. **Divide** the array at the midpoint.
2. **Conquer** recursively on left and right halves.
3. **Combine** — the answer is either entirely in the left half, entirely in the right half, or **crosses the midpoint**. Compute the crossing sum in `O(n)` by expanding outward from `mid`.
4. Return the maximum of the three candidates.

---

## Visual flow

```mermaid
flowchart TD
    A["maxSubarray(arr, lo, hi)"] --> B{"lo === hi?"}
    B -->|Yes| R["return arr[lo]"]
    B -->|No| MID["mid = floor(lo+hi / 2)"]
    MID --> L["leftMax = maxSubarray(arr, lo, mid)"]
    MID --> RR["rightMax = maxSubarray(arr, mid+1, hi)"]
    L --> CR["crossMax = maxCrossing(arr, lo, mid, hi)"]
    RR --> CR
    CR --> RET["return max(leftMax, rightMax, crossMax)"]
```

---

## Easy JavaScript code

```js
// Find the max sum of a subarray that crosses the midpoint
function maxCrossing(arr, lo, mid, hi) {
  let leftSum = -Infinity, sum = 0;
  for (let i = mid; i >= lo; i--) {   // expand left from mid
    sum += arr[i];
    leftSum = Math.max(leftSum, sum);
  }

  let rightSum = -Infinity;
  sum = 0;
  for (let j = mid + 1; j <= hi; j++) { // expand right from mid+1
    sum += arr[j];
    rightSum = Math.max(rightSum, sum);
  }

  return leftSum + rightSum; // best crossing subarray
}

function maxSubarrayDC(arr, lo = 0, hi = arr.length - 1) {
  if (lo === hi) return arr[lo]; // base case: single element

  const mid = Math.floor((lo + hi) / 2);

  const leftBest  = maxSubarrayDC(arr, lo, mid);       // best entirely in left
  const rightBest = maxSubarrayDC(arr, mid + 1, hi);   // best entirely in right
  const crossBest = maxCrossing(arr, lo, mid, hi);     // best crossing midpoint

  return Math.max(leftBest, rightBest, crossBest);
}

console.log(maxSubarrayDC([-2, 1, -3, 4, -1, 2, 1, -5, 4])); // 6  ([4,-1,2,1])
console.log(maxSubarrayDC([-1, -2, -3])); // -1  (least negative)
```

---

## The Skyline Problem — concept

The Skyline problem asks: given a list of buildings `[left, right, height]`, output the key points of the merged silhouette.

**D&C approach:**
1. Divide buildings into two halves.
2. Recurse to get two skyline lists (each is a sorted sequence of `[x, height]` critical points).
3. **Merge** the two skylines like merge sort — track the current max height from each side, emit a point whenever the combined max changes.

This runs in `O(n log n)` — same Master Theorem case as merge sort.

---

## Strassen's Matrix Multiplication — concept

Naive matrix multiplication is `O(n³)`. Strassen observed that `2×2` blocks can be multiplied with **7** multiplications instead of 8, giving:

`T(n) = 7·T(n/2) + O(n²)`

Master Theorem: `a=7`, `b=2`, `log_2(7) ≈ 2.807`. Since `f(n) = O(n²)` and `2 < 2.807`, this is case 1 → `T(n) = Θ(n^2.807)`.

In practice, `O(n^2.81)` only wins over `O(n³)` for very large matrices (n > ~512). Modern libraries use cache-optimised block multiplication instead.

---

## Dry run — `[-2, 1, -3, 4, -1, 2, 1, -5, 4]`

| Level | Sub-problem | Best |
|---|---|---|
| Left half | `[-2,1,-3,4,-1]` recurse → `4` | 4 |
| Right half | `[2,1,-5,4]` recurse → `4` | 4 |
| Cross | expand from mid (index 4, value -1): left sum = `4+(-1)+(-3)+1+(-2)=... best=4`; right sum best=`2+1=3` → cross=7 | 7 |
| Answer | `max(4, 4, 7)` | **6** (Kadane also gives 6; the crossing window found [4,-1,2,1]=6) |

---

## Complexity

| Algorithm | Time | Space | Master Theorem |
|---|---|---|---|
| Max Subarray D&C | `O(n log n)` | `O(log n)` | `T(n)=2T(n/2)+O(n)` → case 2 |
| Skyline (D&C merge) | `O(n log n)` | `O(n)` | Same as merge sort |
| Strassen | `O(n^2.81)` | `O(n²)` | `T(n)=7T(n/2)+O(n²)` → case 1 |
| Naive Max Subarray (Kadane) | `O(n)` | `O(1)` | Not D&C — DP scan |

> Note: Kadane's algorithm solves Maximum Subarray in `O(n)` and is preferred in practice. The D&C version is taught to illustrate the **cross-midpoint combine** pattern — the same combine step appears in merge sort, skyline, and closest pair.

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Maximum Subarray (LC 53) | Kadane `O(n)` or D&C `O(n log n)` | Medium |
| The Skyline Problem (LC 218) | D&C merge skylines or priority queue sweep | Hard |
| Maximum Sum Circular Subarray (LC 918) | Kadane + total sum trick | Medium |
| Subarray Sum Equals K (LC 560) | Prefix sum + hash map | Medium |
| Count of Range Sum (LC 327) | Merge sort on prefix sums | Hard |
| Maximum Product Subarray (LC 152) | DP tracking min and max | Medium |
| Burst Balloons (LC 312) | Interval D&C / DP | Hard |

---

## When to use / avoid

- ✅ Use D&C Max Subarray when teaching the cross-midpoint combine technique.
- ✅ Use Skyline D&C for merging sorted event lists in `O(n log n)`.
- ✅ Mention Strassen when asked about fast matrix multiplication in interviews.
- ❌ For real Maximum Subarray problems, use Kadane's `O(n)` DP — it's faster and simpler.
- ❌ Strassen has large constants and numerical issues; use BLAS/LAPACK for production matrix work.
