---
id: radix-sort
title: Radix Sort
sidebar_label: 8. Radix Sort
---

import SortVisualizer from '@site/src/components/SortVisualizer';

# 🧮 Radix Sort

> **Definition:** Radix Sort sorts numbers **digit by digit**, starting from the **least significant digit (LSD)** and moving to the most significant. For each digit position it uses a **stable** sort (usually Counting Sort) as a subroutine. After processing the highest digit, the array is fully sorted.

**Real-world analogy:** Sorting a stack of forms by ZIP code. First bucket them by the last digit, restack, then by the next digit, and so on. Because each pass preserves the previous order, the final pass leaves them fully sorted.

---

## 🎬 Watch it sort

<SortVisualizer algorithm="radix" />

---

## How it works

1. Find the **maximum** number to know the digit count.
2. For each digit position (ones, tens, hundreds, …):
   - Do a **stable** count-sort using just that digit as the key.
3. After the most significant digit is processed, the array is sorted.

The magic depends entirely on **stability** — each pass must preserve the order established by earlier (less significant) passes.

---

## Visual flow

```mermaid
flowchart TD
    A["[170, 45, 75, 90, 802, 24, 2, 66]"] --> B["Sort by ONES digit"]
    B --> C["[170, 90, 802, 2, 24, 45, 75, 66]"]
    C --> D["Sort by TENS digit"]
    D --> E["[802, 2, 24, 45, 66, 170, 75, 90]"]
    E --> F["Sort by HUNDREDS digit"]
    F --> G["[2, 24, 45, 66, 75, 90, 170, 802] ✅"]
```

---

## Easy JavaScript code

```js
function radixSort(arr) {
  if (arr.length === 0) return arr;

  const max = Math.max(...arr);

  // process each digit: exp = 1, 10, 100, ...
  for (let exp = 1; Math.floor(max / exp) > 0; exp *= 10) {
    countingSortByDigit(arr, exp);
  }

  return arr;
}

function countingSortByDigit(arr, exp) {
  const n = arr.length;
  const output = new Array(n);
  const count = new Array(10).fill(0); // digits 0–9

  // tally the current digit
  for (let i = 0; i < n; i++) {
    const digit = Math.floor(arr[i] / exp) % 10;
    count[digit]++;
  }

  // prefix sum → positions
  for (let i = 1; i < 10; i++) count[i] += count[i - 1];

  // build output right→left to stay STABLE
  for (let i = n - 1; i >= 0; i--) {
    const digit = Math.floor(arr[i] / exp) % 10;
    output[count[digit] - 1] = arr[i];
    count[digit]--;
  }

  // copy back into the original array
  for (let i = 0; i < n; i++) arr[i] = output[i];
}

console.log(radixSort([170, 45, 75, 90, 802, 24, 2, 66]));
// [2, 24, 45, 66, 75, 90, 170, 802]
```

---

## Complexity

| Measure | Value | Why |
|---|---|---|
| Time | **O(n · k)** | `k` = number of digits; each pass is O(n) |
| Space | O(n + b) | `b` = base (10 here) |

For fixed-width integers `k` is a constant, so Radix Sort is effectively **O(n)** — it can beat O(n log n) comparison sorts on large integer datasets.

- **Stable:** ✅ Yes (required for correctness).
- **In-place:** ❌ No.

---

## When to use / avoid

- ✅ Large collections of **fixed-length integers**, ZIP codes, phone numbers, fixed-length strings.
- ❌ Floating-point, wildly varying magnitudes, or arbitrary comparable objects.
- ⚠️ The basic version above assumes **non-negative** integers; negatives need an offset or separate handling.

**Next:** [Bucket Sort →](./09-bucket-sort.md)
