---
id: queue-monotonic-deque
title: Monotonic Deque
sidebar_label: 2. Monotonic Deque
---

# 📉 Monotonic Deque

> **Definition:** A **monotonic deque** is a double-ended queue whose elements are always kept in strictly increasing or decreasing order. Stale elements are evicted from the back (or front) as the window slides, giving O(1) access to the window's maximum or minimum at all times.

**Real-world analogy:** A queue of job applicants ranked by score — when a stronger candidate arrives, all weaker candidates behind them are immediately eliminated because they can never be "best" while the stronger one is present.

---

## How it works

1. Iterate through the array with index `i`.
2. **Evict stale indices** from the front: if `deque[front] <= i - k`, pop front.
3. **Evict dominated elements** from the back: while the back element is smaller than `arr[i]`, pop back.
4. Push `i` onto the back of the deque.
5. Once `i >= k - 1`, the front of the deque holds the index of the window's maximum.

---

## Visual flow

```mermaid
flowchart TD
    Start(["i = 0, deque = []"]) --> Loop{"i < n?"}
    Loop -->|Yes| EvictFront{"deque front <= i - k?"}
    EvictFront -->|Yes| PopFront["Pop front"] --> EvictFront
    EvictFront -->|No| EvictBack{"arr[back] <= arr[i]?"}
    EvictBack -->|Yes| PopBack["Pop back"] --> EvictBack
    EvictBack -->|No| Push["Push i to back"]
    Push --> Window{"i >= k - 1?"}
    Window -->|Yes| Record["Record arr[front] as window max"]
    Window -->|No| Next["i++"]
    Record --> Next
    Next --> Loop
    Loop -->|No| Done(["Result ready ✅"])
```

---

## Easy JavaScript code

```js
// Sliding Window Maximum — return max of every window of size k
// Monotonic decreasing deque stores indices, not values

function maxSlidingWindow(nums, k) {
  const result = [];
  const deque = []; // stores indices; front = largest element's index

  for (let i = 0; i < nums.length; i++) {
    // 1. Remove indices that have fallen outside the window
    if (deque.length && deque[0] <= i - k) {
      deque.shift(); // front eviction — still O(1) amortised (each index pushed/popped once)
    }

    // 2. Maintain decreasing order: remove indices whose values are <= nums[i]
    while (deque.length && nums[deque[deque.length - 1]] <= nums[i]) {
      deque.pop();
    }

    // 3. Add current index
    deque.push(i);

    // 4. Window is fully formed — record maximum (always at front)
    if (i >= k - 1) {
      result.push(nums[deque[0]]);
    }
  }

  return result;
}

console.log(maxSlidingWindow([1, 3, -1, -3, 5, 3, 6, 7], 3));
// [3, 3, 5, 5, 6, 7]
```

---

## Dry run — `nums = [1,3,-1,-3,5,3,6,7]`, `k = 3`

| i | nums[i] | Deque (indices) | Window max |
|---|---------|-----------------|------------|
| 0 | 1 | `[0]` | — |
| 1 | 3 | `[1]` | — |
| 2 | -1 | `[1,2]` | **3** |
| 3 | -3 | `[1,2,3]` | **3** |
| 4 | 5 | `[4]` | **5** |
| 5 | 3 | `[4,5]` | **5** |
| 6 | 6 | `[6]` | **6** |
| 7 | 7 | `[7]` | **7** |

---

## Complexity

| | Time | Space | Why |
|---|------|-------|-----|
| Sliding Window Max | **O(n)** | O(k) | each index pushed and popped at most once |
| Shortest Subarray `sum >= k` | **O(n)** | O(n) | prefix sums + monotonic deque scan |
| Naive window max | O(n·k) | O(1) | rescan every window |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---------|---------------|------------|
| Sliding Window Maximum | Monotonic decreasing deque of indices | Hard |
| Shortest Subarray with Sum `>= k` | Prefix sums + monotonic increasing deque | Hard |
| Longest Continuous Subarray with Abs Diff `<= limit` | Two deques (max and min simultaneously) | Medium |
| Jump Game VI | DP + sliding window max with monotonic deque | Medium |
| Maximum of Minimum for Every Window Size | Monotonic stack + sliding window | Hard |

---

## 💡 Full Solutions

### Sliding Window Maximum

**Problem.** Given an array `nums` and a window size `k`, return the maximum value in every contiguous window of size `k` as the window slides left to right.

**Approach.**
- Keep a monotonic **decreasing** deque of **indices**; the front always holds the index of the current window's maximum.
- Before recording, evict front indices that have slid out of the window (`front <= i - k`).
- Before pushing `i`, pop back indices whose values are `<=` `nums[i]` (they can never be a future max while `nums[i]` is present).
- Each index is pushed and popped at most once, so the total work is linear.

```js
function maxSlidingWindow(nums, k) {
  const result = [];
  const deque = []; // stores indices; nums[deque[0]] is the window max

  for (let i = 0; i < nums.length; i++) {
    // 1. Drop the front index if it has left the window
    if (deque.length && deque[0] <= i - k) deque.shift();

    // 2. Maintain decreasing order of values
    while (deque.length && nums[deque[deque.length - 1]] <= nums[i]) deque.pop();

    // 3. Add current index
    deque.push(i);

    // 4. Record the max once the first full window is formed
    if (i >= k - 1) result.push(nums[deque[0]]);
  }
  return result;
}

console.log(maxSlidingWindow([1, 3, -1, -3, 5, 3, 6, 7], 3)); // expected: [3, 3, 5, 5, 6, 7]
```

**Complexity.** Time `O(n)`, Space `O(k)`.

---

### Shortest Subarray with Sum `>= k`

**Problem.** Given an integer array `nums` (values may be negative) and a target `k`, return the length of the shortest non-empty contiguous subarray whose sum is `>= k`, or `-1` if none exists.

**Approach.**
- Build prefix sums `P` where `P[i]` is the sum of the first `i` elements; a subarray sum is `P[j] - P[i]`.
- We want the smallest `j - i` with `P[j] - P[i] >= k`, so keep a monotonic **increasing** deque of prefix indices.
- Pop the **front** while `P[i] - P[front] >= k` (record the length; a smaller front can't beat this later).
- Pop the **back** while `P[back] >= P[i]` (a larger-or-equal earlier prefix is useless — `i` is closer and no larger).

```js
function shortestSubarray(nums, k) {
  const n = nums.length;
  const P = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) P[i + 1] = P[i] + nums[i];

  const deque = []; // stores prefix indices with increasing P values
  let best = Infinity;

  for (let i = 0; i <= n; i++) {
    // Try to satisfy the sum condition from the front
    while (deque.length && P[i] - P[deque[0]] >= k) {
      best = Math.min(best, i - deque.shift());
    }
    // Keep prefix values increasing
    while (deque.length && P[deque[deque.length - 1]] >= P[i]) deque.pop();
    deque.push(i);
  }
  return best === Infinity ? -1 : best;
}

console.log(shortestSubarray([2, -1, 2], 3)); // expected: 3
```

**Complexity.** Time `O(n)`, Space `O(n)`.

---

### Longest Continuous Subarray with Abs Diff `<= limit`

**Problem.** Given an array `nums` and an integer `limit`, return the length of the longest contiguous subarray such that the absolute difference between its maximum and minimum element is `<= limit`.

**Approach.**
- Slide a window with two pointers `left` and `right`.
- Maintain **two** monotonic deques of indices: a decreasing one whose front is the window max, and an increasing one whose front is the window min.
- Whenever `max - min > limit`, advance `left`, popping any deque front whose index falls behind `left`.
- Track the widest valid window as `right - left + 1`.

```js
function longestSubarray(nums, limit) {
  const maxDq = []; // decreasing: front = max
  const minDq = []; // increasing: front = min
  let left = 0;
  let best = 0;

  for (let right = 0; right < nums.length; right++) {
    while (maxDq.length && nums[maxDq[maxDq.length - 1]] <= nums[right]) maxDq.pop();
    while (minDq.length && nums[minDq[minDq.length - 1]] >= nums[right]) minDq.pop();
    maxDq.push(right);
    minDq.push(right);

    // Shrink from the left until the window is valid
    while (nums[maxDq[0]] - nums[minDq[0]] > limit) {
      left++;
      if (maxDq[0] < left) maxDq.shift();
      if (minDq[0] < left) minDq.shift();
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
}

console.log(longestSubarray([8, 2, 4, 7], 4)); // expected: 2
```

**Complexity.** Time `O(n)`, Space `O(n)`.

---

### Jump Game VI

**Problem.** Starting at index `0` of `nums`, from index `i` you may jump to any index in `[i + 1, i + k]`. Reach the last index and return the maximum possible sum of visited values (each visited value is added, including start and end).

**Approach.**
- Let `dp[i]` be the best score to reach `i`; then `dp[i] = nums[i] + max(dp[j])` for `j` in `[i - k, i - 1]`.
- That inner `max` over a sliding window is exactly a monotonic-decreasing-deque query.
- Keep a deque of indices ordered by decreasing `dp`; its front gives the best reachable predecessor.
- Evict front indices older than `i - k`, and pop back indices with `dp <= dp[i]`.

```js
function maxResult(nums, k) {
  const n = nums.length;
  const dp = new Array(n).fill(0);
  dp[0] = nums[0];
  const deque = [0]; // indices, decreasing by dp value

  for (let i = 1; i < n; i++) {
    // Drop indices out of the [i-k, i-1] window
    if (deque[0] < i - k) deque.shift();

    dp[i] = nums[i] + dp[deque[0]];

    // Maintain decreasing dp order
    while (deque.length && dp[deque[deque.length - 1]] <= dp[i]) deque.pop();
    deque.push(i);
  }
  return dp[n - 1];
}

console.log(maxResult([1, -1, -2, 4, -7, 3], 2)); // expected: 7
```

**Complexity.** Time `O(n)`, Space `O(n)`.

---

### Maximum of Minimum for Every Window Size

**Problem.** Given an array `arr`, for every window size `w` from `1` to `n`, compute the maximum over all windows of that size of the window's minimum. Return an array where index `w - 1` holds the answer for size `w`.

**Approach.**
- For each element, find the span `[leftBound + 1, rightBound - 1]` over which it is the minimum, using a monotonic stack to get the previous and next strictly-smaller elements.
- That span has length `len`; element `arr[i]` is a candidate answer for window size `len`, so record `ans[len] = max(ans[len], arr[i])`.
- Sweep answers from the largest window down to the smallest: an answer valid for size `w` is also valid for every smaller size, so propagate `ans[w] = max(ans[w], ans[w + 1])`.

```js
function maxOfMin(arr) {
  const n = arr.length;
  const left = new Array(n);  // index of previous strictly-smaller element
  const right = new Array(n); // index of next strictly-smaller element
  const stack = [];

  // Previous smaller (strictly)
  for (let i = 0; i < n; i++) {
    while (stack.length && arr[stack[stack.length - 1]] >= arr[i]) stack.pop();
    left[i] = stack.length ? stack[stack.length - 1] : -1;
    stack.push(i);
  }
  stack.length = 0;

  // Next smaller (strictly)
  for (let i = n - 1; i >= 0; i--) {
    while (stack.length && arr[stack[stack.length - 1]] >= arr[i]) stack.pop();
    right[i] = stack.length ? stack[stack.length - 1] : n;
    stack.push(i);
  }

  // ans indexed by window size 1..n; ans[0] unused
  const ans = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) {
    const len = right[i] - left[i] - 1;
    ans[len] = Math.max(ans[len], arr[i]);
  }

  // Propagate to smaller window sizes
  for (let w = n - 1; w >= 1; w--) {
    ans[w] = Math.max(ans[w], ans[w + 1]);
  }
  return ans.slice(1); // ans[w-1] holds result for window size w
}

console.log(maxOfMin([10, 20, 30, 50, 10, 70, 30])); // expected: [70, 30, 20, 10, 10, 10, 10]
```

**Complexity.** Time `O(n)`, Space `O(n)`.

---

## When to use / avoid

- Use a monotonic deque when you need the **max or min of a sliding window** in O(n) total, or when a subarray condition depends on the extreme value within a moving range.
- Avoid when the window is not contiguous or when you need the *second* maximum — the deque only tracks the dominant element chain efficiently.

**Next:** [Queue Design →](./03-design.md)
