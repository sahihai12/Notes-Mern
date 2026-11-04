---
id: arrays-sorting-based
title: Sorting-based Tricks
sidebar_label: "8. Sorting-based Tricks"
---

# 🔀 Sorting-based Tricks

> **Definition:** Some array problems that look hard in random order become trivial or linear once the array is sorted or once elements are visited in a specific order — this page covers the classic patterns that exploit sorted structure or position-based invariants.

**Real-world analogy:** A deck of shuffled cards is hard to search; a sorted deck lets you cut straight to the right rank. Many interview problems are just "sort first, then apply a simple rule."

---

## How it works

These tricks share a common recipe:
1. Either sort the input, or recognise a positional invariant (like "the correct value at index `i` is `i+1`").
2. Apply a greedy or O(n) rule that is only valid in sorted/positional order.
3. Common examples: majority vote counting, cycle-based swaps, permutation stepping.

---

## Visual flow

```mermaid
flowchart TD
    Input["Unsorted / random array"] --> Sort["Sort or use index invariant"]
    Sort --> Rule{"Which trick?"}
    Rule -->|"Moore Voting"| Vote["Candidate + cancel votes, verify in pass 2"]
    Rule -->|"Cycle Sort"| Cycle["Place each element at its correct index, count swaps"]
    Rule -->|"Next Permutation"| Perm["Find rightmost dip, swap with next-larger, reverse suffix"]
    Rule -->|"Largest Number"| Concat["Custom sort: compare ab vs ba as strings"]
    Vote --> End(["Return answer"])
    Cycle --> End
    Perm --> End
    Concat --> End
```

---

## Easy JavaScript code

```js
// Moore's Voting Algorithm — majority element (appears > n/2 times)
function majorityElement(arr) {
  let candidate = arr[0];
  let count = 1;

  // Pass 1: find the candidate
  for (let i = 1; i < arr.length; i++) {
    if (count === 0) {
      candidate = arr[i]; // reset to new candidate
      count = 1;
    } else if (arr[i] === candidate) {
      count++; // reinforce candidate
    } else {
      count--; // cancel out one vote
    }
  }

  // Pass 2 (optional): verify candidate if majority not guaranteed
  return candidate;
}

// Next Permutation — rearrange into the lexicographically next permutation
function nextPermutation(nums) {
  const n = nums.length;
  let i = n - 2;

  // Step 1: find the rightmost index where nums[i] < nums[i+1]
  while (i >= 0 && nums[i] >= nums[i + 1]) i--;

  if (i >= 0) {
    // Step 2: find the smallest element to the right that is greater than nums[i]
    let j = n - 1;
    while (nums[j] <= nums[i]) j--;
    [nums[i], nums[j]] = [nums[j], nums[i]]; // swap
  }

  // Step 3: reverse the suffix to get the next smallest order
  let l = i + 1, r = n - 1;
  while (l < r) {
    [nums[l], nums[r]] = [nums[r], nums[l]];
    l++; r--;
  }

  return nums;
}

// Largest number from array elements
function largestNumber(nums) {
  const result = nums
    .map(String)
    .sort((a, b) => (b + a).localeCompare(a + b)) // compare concatenations
    .join('');

  return result[0] === '0' ? '0' : result; // edge case: all zeros
}

console.log(majorityElement([2, 2, 1, 1, 1, 2, 2])); // 2
console.log(nextPermutation([1, 2, 3]));               // [1, 3, 2]
console.log(largestNumber([3, 30, 34, 5, 9]));         // "9534330"
```

---

## Dry run — `majorityElement([2,2,1,1,1,2,2])`

| i | arr[i] | candidate | count |
|---|---|---|---|
| 0 | 2 | 2 | 1 |
| 1 | 2 | 2 | 2 |
| 2 | 1 | 2 | 1 |
| 3 | 1 | 2 | 0 |
| 4 | 1 | **1** | 1 |
| 5 | 2 | 1 | 0 |
| 6 | 2 | **2** | 1 |

Candidate = **2** (correct — appears 4 times in 7 elements).

---

## Complexity

| Algorithm | Time | Why |
|---|---|---|
| Moore's Voting | **O(n)** | two linear passes, O(1) space |
| Cycle Sort | **O(n²)** worst | inner while loop, but minimises writes |
| Next Permutation | **O(n)** | three linear passes (find, swap, reverse) |
| Largest Number | **O(n log n)** | comparison sort with custom comparator |

**Space:** O(1) for Moore and Next Permutation; O(n) string space for Largest Number.

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Majority element (Moore's Voting) | Two-pass vote cancellation — candidate emerges when count resets | Easy |
| Cycle sort (min swaps to sort) | Place each element at index `value-1`; count swaps where element is out of place | Medium |
| Next permutation | Find rightmost descent, swap with next-larger to its right, reverse the suffix | Medium |
| Largest number from array | Custom sort: compare `"ab"` vs `"ba"` to decide which digit string goes first | Medium |

---

## When to use / avoid

- Use Moore's Voting only when a majority element is guaranteed to exist (or add a verification pass).
- Use Cycle Sort when the problem says "minimum writes" or elements are in range `[1..n]`.
- Use Next Permutation when asked for the lexicographically next arrangement of digits or characters.
- Use the custom-comparator sort for "form the largest number" style problems.
- Avoid these tricks on problems where the sorted order breaks a required constraint (indices, stability).
