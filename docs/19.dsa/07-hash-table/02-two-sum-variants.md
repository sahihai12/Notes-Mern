---
id: hash-two-sum-variants
title: Two Sum Variants
sidebar_label: 2. Two Sum Variants
---

# ➕ Two Sum Variants

> **Definition:** For any pair-sum problem, store each number you have already seen in a Map. For a new number `x`, check whether its **complement** (`target - x`) already exists in O(1).

**Real-world analogy:** You are looking for two puzzle pieces whose combined width equals a shelf. Instead of trying every combination, you measure a piece, write its width on a sticky note, then check if any sticky note you have already written equals the remaining gap.

---

## How it works

1. Create an empty `Map` to record `value → index`.
2. Iterate over the array. For the current element `x`:
   - Compute `complement = target - x`.
   - If `complement` is in the map, you found the pair — return both indices.
   - Otherwise store `map.set(x, i)` and move on.
3. For prefix-sum variant: store running sum in the map; check if `sum - k` was seen before.

---

## Visual flow

```mermaid
flowchart TD
    A([Start]) --> B["complement = target - x"]
    B --> C{complement in Map?}
    C -->|Yes| D(["Return [map.get(complement), i]"])
    C -->|No| E["map.set(x, i)"] --> F{More elements?}
    F -->|Yes| B
    F -->|No| G(["No pair found"])
```

---

## Easy JavaScript code

```js
// Classic Two Sum — return indices of the two numbers that add to target.
function twoSum(nums, target) {
  const seen = new Map(); // value → index

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];

    if (seen.has(complement)) {
      // complement was seen earlier — return both indices
      return [seen.get(complement), i];
    }

    // record this number for future lookups
    seen.set(nums[i], i);
  }

  return []; // no solution (problem guarantees one exists)
}

console.log(twoSum([2, 7, 11, 15], 9));  // [0, 1]
console.log(twoSum([3, 2, 4], 6));       // [1, 2]
```

---

## Dry run — `[2, 7, 11, 15]`, target = 9

| i | nums[i] | complement | Map before check | Action |
|---|---|---|---|---|
| 0 | 2 | 7 | `{}` | store `{2→0}` |
| 1 | 7 | 2 | `{2→0}` | found! return `[0, 1]` ✅ |

---

## Complexity

| | Time | Space |
|---|---|---|
| Two Sum | O(n) | O(n) |
| Four Sum (sort + two-pointer) | O(n³) | O(1) extra |
| Subarray Sum Equals K | O(n) | O(n) |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Two Sum | Complement map | Easy |
| Two Sum II (sorted) | Two pointers (no map needed) | Medium |
| Four Sum | Sort + fix two, two-pointer on rest | Medium |
| Subarray Sum Equals K | Prefix sum + frequency map | Medium |
| Count Number of Nice Subarrays | Prefix count map | Medium |
| Pairs with Given Difference | Complement map with `x + diff` | Easy |

---

## 💡 Full Solutions

### Two Sum

**Problem.** Given an array `nums` and a `target`, return the indices of the two numbers that add up to `target`. Exactly one solution exists.

**Approach.**
- Walk the array once, keeping a Map of `value → index` for numbers already seen.
- For each `x`, check whether `target - x` (the complement) is already in the Map. If so, return both indices.

```js
// Classic Two Sum using a complement map.
function twoSum(nums, target) {
  const seen = new Map(); // value → index
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (seen.has(complement)) return [seen.get(complement), i];
    seen.set(nums[i], i);
  }
  return [];
}

console.log(twoSum([2, 7, 11, 15], 9)); // expected: [0, 1]
```

**Complexity.** Time `O(n)`, Space `O(n)`.

---

### Two Sum II (sorted)

**Problem.** Given a 1-indexed array `numbers` sorted in non-decreasing order, return the 1-based indices of the two numbers that add up to `target`.

**Approach.**
- Because the array is sorted, use two pointers: `lo` at the start, `hi` at the end.
- If `numbers[lo] + numbers[hi]` is too small, move `lo` right; if too big, move `hi` left. No Map is needed, so space is `O(1)`.

```js
// Two Sum II — sorted input, two-pointer scan.
function twoSumSorted(numbers, target) {
  let lo = 0;
  let hi = numbers.length - 1;
  while (lo < hi) {
    const sum = numbers[lo] + numbers[hi];
    if (sum === target) return [lo + 1, hi + 1]; // 1-based indices
    if (sum < target) lo++; // need a larger sum
    else hi--; // need a smaller sum
  }
  return [];
}

console.log(twoSumSorted([2, 7, 11, 15], 9)); // expected: [1, 2]
```

**Complexity.** Time `O(n)`, Space `O(1)`.

---

### Four Sum

**Problem.** Given an array `nums` and a `target`, return all unique quadruplets `[a, b, c, d]` such that `a + b + c + d === target`.

**Approach.**
- Sort the array, then fix the first two indices `i` and `j` with nested loops.
- For each fixed pair, run a two-pointer scan on the remaining range to find the other two numbers.
- Skip duplicate values at every level so quadruplets stay unique.

```js
// Four Sum — sort, fix two, two-pointer on the rest.
function fourSum(nums, target) {
  nums.sort((a, b) => a - b);
  const n = nums.length;
  const res = [];
  for (let i = 0; i < n - 3; i++) {
    if (i > 0 && nums[i] === nums[i - 1]) continue; // skip dup i
    for (let j = i + 1; j < n - 2; j++) {
      if (j > i + 1 && nums[j] === nums[j - 1]) continue; // skip dup j
      let lo = j + 1;
      let hi = n - 1;
      while (lo < hi) {
        const sum = nums[i] + nums[j] + nums[lo] + nums[hi];
        if (sum === target) {
          res.push([nums[i], nums[j], nums[lo], nums[hi]]);
          while (lo < hi && nums[lo] === nums[lo + 1]) lo++; // skip dup lo
          while (lo < hi && nums[hi] === nums[hi - 1]) hi--; // skip dup hi
          lo++;
          hi--;
        } else if (sum < target) {
          lo++;
        } else {
          hi--;
        }
      }
    }
  }
  return res;
}

console.log(fourSum([1, 0, -1, 0, -2, 2], 0));
// expected: [[-2,-1,1,2],[-2,0,0,2],[-1,0,0,1]]
```

**Complexity.** Time `O(n^3)`, Space `O(1)` extra (ignoring the output).

---

### Subarray Sum Equals K

**Problem.** Given an integer array `nums` and an integer `k`, count the number of contiguous subarrays whose elements sum to exactly `k`.

**Approach.**
- Keep a running prefix sum as you scan.
- A subarray ending at `i` sums to `k` when some earlier prefix equals `sum - k`. Store the frequency of each prefix sum in a Map and add its count each step.
- Seed the Map with `{0 → 1}` so subarrays starting at index 0 are counted.

```js
// Subarray Sum Equals K — prefix sum + frequency map.
function subarraySum(nums, k) {
  const counts = new Map([[0, 1]]); // prefixSum → how many times seen
  let sum = 0;
  let result = 0;
  for (const x of nums) {
    sum += x;
    result += counts.get(sum - k) || 0; // subarrays ending here that sum to k
    counts.set(sum, (counts.get(sum) || 0) + 1);
  }
  return result;
}

console.log(subarraySum([1, 1, 1], 2)); // expected: 2
console.log(subarraySum([1, 2, 3], 3)); // expected: 2
```

**Complexity.** Time `O(n)`, Space `O(n)`.

---

### Count Number of Nice Subarrays

**Problem.** Given an array `nums` and an integer `k`, count the contiguous subarrays that contain exactly `k` odd numbers.

**Approach.**
- Treat each odd number as `1` and each even number as `0`; the problem becomes "count subarrays whose sum equals `k`".
- Maintain a prefix count of odd numbers and a frequency Map of those counts, exactly like Subarray Sum Equals K.

```js
// Count Number of Nice Subarrays — prefix count of odds + frequency map.
function numberOfNiceSubarrays(nums, k) {
  const counts = new Map([[0, 1]]); // oddCount → frequency
  let odd = 0;
  let result = 0;
  for (const x of nums) {
    odd += x & 1; // add 1 when x is odd
    result += counts.get(odd - k) || 0;
    counts.set(odd, (counts.get(odd) || 0) + 1);
  }
  return result;
}

console.log(numberOfNiceSubarrays([1, 1, 2, 1, 1], 3)); // expected: 2
console.log(numberOfNiceSubarrays([2, 4, 6], 1));       // expected: 0
```

**Complexity.** Time `O(n)`, Space `O(n)`.

---

### Pairs with Given Difference

**Problem.** Given an array `nums` and a non-negative integer `diff`, count the number of unique value pairs `(a, b)` with `a - b === diff`.

**Approach.**
- Put all values into a Set. For each value `x`, a valid partner is `x + diff` (and, when `diff` is 0, we count values appearing at least twice).
- Deduplicate with the Set so each distinct pair is counted once; iterate the distinct values.

```js
// Pairs with Given Difference — complement map using x + diff.
function countPairsWithDiff(nums, diff) {
  const set = new Set(nums);
  if (diff === 0) {
    // count values that appear more than once
    const freq = new Map();
    for (const x of nums) freq.set(x, (freq.get(x) || 0) + 1);
    let dupPairs = 0;
    for (const c of freq.values()) if (c > 1) dupPairs++;
    return dupPairs;
  }
  let count = 0;
  for (const x of set) {
    if (set.has(x + diff)) count++; // x and x+diff differ by diff
  }
  return count;
}

console.log(countPairsWithDiff([1, 5, 3, 4, 2], 2)); // expected: 3
console.log(countPairsWithDiff([8, 12, 16, 4, 0, 20], 4)); // expected: 5
```

**Complexity.** Time `O(n)`, Space `O(n)`.

---

## When to use / avoid

- Use the complement map whenever you need **any** pair summing to a target in a single pass.
- For sorted arrays, two pointers are simpler and use O(1) space — skip the map.
- For subarray sums, always think prefix sum first, then store prefix counts in a map.

**Next:** [Grouping →](./03-grouping.md)
