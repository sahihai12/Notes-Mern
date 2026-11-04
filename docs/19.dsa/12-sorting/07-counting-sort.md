---
id: counting-sort
title: Counting Sort
sidebar_label: 7. Counting Sort
---

import SortVisualizer from '@site/src/components/SortVisualizer';

# 🔢 Counting Sort

> **Definition:** Counting Sort is a **non-comparison** sort. Instead of comparing elements, it **counts how many times each value appears**, then uses those counts to place every element directly into its correct position. It works only for integers (or things mappable to a small integer range).

**Real-world analogy:** Counting votes. You tally how many votes each candidate got, then list candidates in order using the tallies — you never compare two ballots against each other.

---

## 🎬 Watch it sort

<SortVisualizer algorithm="counting" />

---

## How it works

1. Find the **max** value `k` in the array.
2. Build a `count[]` array of size `k + 1`, tallying occurrences of each value.
3. Convert `count[]` into a **prefix sum** so each entry says *"how many elements are ≤ this value"* → that's the output position.
4. Walk the input **right to left**, placing each element and decrementing its count (right-to-left keeps it **stable**).

---

## Visual flow

```mermaid
flowchart LR
    A["Input: [4,2,2,8,3,3,1]"] --> B["Count each value"]
    B --> C["count = idx0..8"]
    C --> D["Prefix sum → positions"]
    D --> E["Place each element by count"]
    E --> F["Output: [1,2,2,3,3,4,8] ✅"]
```

---

## Easy JavaScript code

```js
function countingSort(arr) {
  if (arr.length === 0) return arr;

  const max = Math.max(...arr);
  const count = new Array(max + 1).fill(0);

  // 1) tally occurrences of each value
  for (const num of arr) count[num]++;

  // 2) prefix sum → count[v] = number of elements <= v
  for (let i = 1; i <= max; i++) count[i] += count[i - 1];

  // 3) build output; go right→left to stay STABLE
  const output = new Array(arr.length);
  for (let i = arr.length - 1; i >= 0; i--) {
    const val = arr[i];
    output[count[val] - 1] = val;
    count[val]--;
  }

  return output;
}

console.log(countingSort([4, 2, 2, 8, 3, 3, 1]));
// [1, 2, 2, 3, 3, 4, 8]
```

---

## Complexity

| Case | Time | Why |
|---|---|---|
| All cases | **O(n + k)** | `n` to scan, `k` for the count array |
| Space | **O(n + k)** | count array + output array |

`k` = the range of input values (max − min).

- **Stable:** ✅ Yes (right-to-left placement).
- **In-place:** ❌ No.

---

## The catch ⚠️

Counting Sort is only efficient when `k` is **not much larger than n**. Sorting `[1, 1000000]` would allocate a million-slot count array — wasteful. Rule of thumb: use it when values are integers in a **small, known range** (ages, exam scores, ASCII codes, 0–255 pixels).

---

## When to use / avoid

- ✅ Integer keys in a small range; also the **stable subroutine inside Radix Sort**.
- ❌ Large value ranges, floats, or arbitrary objects.

**Next:** [Radix Sort →](./08-radix-sort.md)
