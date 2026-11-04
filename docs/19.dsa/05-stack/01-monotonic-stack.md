---
id: stack-monotonic-stack
title: Monotonic Stack
sidebar_label: 1. Monotonic Stack
---

# 📈 Monotonic Stack

import StackQueueViz from '@site/src/components/dsa-viz/StackQueueViz';

> **Definition:** A monotonic stack is a regular stack that is kept either strictly increasing or strictly decreasing at all times. When a new element violates the order, we **pop until the order is restored** — and each popped element gets its answer recorded before it leaves.

**Real-world analogy:** Imagine people queuing in height order for a ride. A new tall person at the back "blocks" shorter people behind them — those shorter people can never see past the new arrival, so we resolve their answers right there and remove them from consideration.

---

## 🎬 Watch it work

<StackQueueViz demo="monotonicNGE" />

---

## How it works

1. Decide whether you need an **increasing** or **decreasing** stack based on the problem (NGE needs decreasing, PSE needs increasing).
2. Iterate over the array left to right.
3. While the stack is not empty and the current element violates the monotonic order, **pop** the top.
4. For every popped element, record its answer (the current element is its "next greater" or "previous smaller").
5. Push the current element (or its index) onto the stack.
6. After the loop, any element still in the stack has no answer — fill with `-1` or `0`.

---

## Visual flow

```mermaid
flowchart TD
    Start([For each element x]) --> Check{"stack not empty\nAND top violates order?"}
    Check -->|Yes| Pop["Pop top\nRecord answer for top = x"]
    Pop --> Check
    Check -->|No| Push["Push x onto stack"]
    Push --> Next([Next element])
    Next --> Start
```

---

## Easy JavaScript code

```js
// Next Greater Element (to the right)
// For each element, find the first element to its right that is greater.
// Result is -1 if no such element exists.
function nextGreaterElement(nums) {
  const n = nums.length;
  const result = new Array(n).fill(-1); // default: no greater element
  const stack = []; // stores indices (decreasing stack by value)

  for (let i = 0; i < n; i++) {
    // current element breaks the decreasing order → pop and record answers
    while (stack.length > 0 && nums[stack.at(-1)] < nums[i]) {
      const idx = stack.pop();
      result[idx] = nums[i]; // nums[i] is the next greater for idx
    }
    stack.push(i); // push current index
  }

  // anything left in stack has no greater element → stays -1
  return result;
}

console.log(nextGreaterElement([2, 1, 2, 4, 3]));
// [4, 2, 4, -1, -1]
```

---

## Dry run — `[2, 1, 2, 4, 3]`

| i | nums[i] | Stack (indices) | Action | result |
|---|---|---|---|---|
| 0 | 2 | [] | push 0 | `[-1,-1,-1,-1,-1]` |
| 1 | 1 | [0] | 1 < 2, push 1 | `[-1,-1,-1,-1,-1]` |
| 2 | 2 | [0,1] | 2 > 1 → pop 1, result[1]=2; 2 == 2, push 2 | `[-1,2,-1,-1,-1]` |
| 3 | 4 | [0,2] | 4 > 2 → pop 2, result[2]=4; 4 > 2 → pop 0, result[0]=4; push 3 | `[4,2,4,-1,-1]` |
| 4 | 3 | [3] | 3 < 4, push 4 | `[4,2,4,-1,-1]` |
| end | — | [3,4] | no greater → remain -1 | `[4,2,4,-1,-1]` |

---

## Complexity

| Case | Time | Space | Why |
|---|---|---|---|
| All inputs | **O(n)** | O(n) | Each element is pushed and popped at most once |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Next Greater Element I (LC 496) | Decreasing monotonic stack, hash map | Easy |
| Next Greater Element II (LC 503) | Circular array — iterate twice | Medium |
| Previous Smaller Element | Increasing monotonic stack, iterate left to right | Medium |
| Stock Span Problem | Decreasing stack of (price, span) pairs | Medium |
| Largest Rectangle in Histogram (LC 84) | Increasing stack of indices; compute width on pop | Hard |
| Maximal Rectangle (LC 85) | Build histogram row-by-row, then LC 84 | Hard |
| Trapping Rain Water (LC 42) | Decreasing stack; water trapped on pop | Hard |
| Asteroid Collision (LC 735) | Stack simulation with monotonic invariant | Medium |

---

## 💡 Full Solutions

### Next Greater Element I (LC 496)

**Problem.** Given `nums1` (a subset of `nums2`), for each value in `nums1` find its next greater element to the right within `nums2`, or `-1` if none.

**Approach.**
- Build a monotonic decreasing stack over `nums2` to compute the next greater element for every value.
- Store each answer in a hash map keyed by value (values are unique).
- Then map each element of `nums1` through that hash map.

```js
// Next Greater Element I
function nextGreaterElementI(nums1, nums2) {
  const nge = new Map(); // value -> next greater value
  const stack = [];      // decreasing stack of values

  for (const x of nums2) {
    // x is the next greater for everything smaller still on the stack
    while (stack.length > 0 && stack[stack.length - 1] < x) {
      nge.set(stack.pop(), x);
    }
    stack.push(x);
  }
  // values left on the stack have no greater element
  return nums1.map((v) => (nge.has(v) ? nge.get(v) : -1));
}

console.log(nextGreaterElementI([4, 1, 2], [1, 3, 4, 2])); // expected: [-1, 3, -1]
```

**Complexity.** Time `O(n + m)`, Space `O(n)`.

---

### Next Greater Element II (LC 503)

**Problem.** Given a circular array, return the next greater element for each position (wrapping around); `-1` if none exists.

**Approach.**
- Iterate `2 * n` times using index `i % n` to simulate the circular wrap.
- Keep a decreasing stack of indices; pop and record when the current value is larger.
- Only push real indices during the first pass (`i < n`) so each position is answered once.

```js
// Next Greater Element II (circular)
function nextGreaterElementsII(nums) {
  const n = nums.length;
  const result = new Array(n).fill(-1);
  const stack = []; // indices, decreasing by value

  for (let i = 0; i < 2 * n; i++) {
    const cur = nums[i % n];
    while (stack.length > 0 && nums[stack[stack.length - 1]] < cur) {
      result[stack.pop()] = cur;
    }
    if (i < n) stack.push(i); // push only on the first pass
  }
  return result;
}

console.log(nextGreaterElementsII([1, 2, 1])); // expected: [2, -1, 2]
```

**Complexity.** Time `O(n)`, Space `O(n)`.

---

### Previous Smaller Element

**Problem.** For each index, find the nearest element to its left that is strictly smaller; `-1` if none exists.

**Approach.**
- Maintain an increasing monotonic stack of values (or indices) as we scan left to right.
- Before pushing the current value, pop everything greater than or equal to it — those cannot be a "previous smaller" for any element further right.
- The element remaining on top (if any) is the previous smaller element.

```js
// Previous Smaller Element
function previousSmallerElement(nums) {
  const n = nums.length;
  const result = new Array(n).fill(-1);
  const stack = []; // increasing stack of values

  for (let i = 0; i < n; i++) {
    // pop values that are not smaller than nums[i]
    while (stack.length > 0 && stack[stack.length - 1] >= nums[i]) {
      stack.pop();
    }
    if (stack.length > 0) result[i] = stack[stack.length - 1];
    stack.push(nums[i]);
  }
  return result;
}

console.log(previousSmallerElement([4, 5, 2, 10, 8])); // expected: [-1, 4, -1, 2, 2]
```

**Complexity.** Time `O(n)`, Space `O(n)`.

---

### Stock Span Problem

**Problem.** For each day, the span is the number of consecutive days up to and including today where the price was less than or equal to today's price.

**Approach.**
- Keep a decreasing stack of `[price, span]` pairs.
- For each new price, pop all pairs with price less than or equal to today's, accumulating their spans into the current span.
- Push the current price with its total span; that total is the answer for the day.

```js
// Stock Span Problem
function stockSpan(prices) {
  const spans = [];
  const stack = []; // pairs [price, span], strictly decreasing by price at the bottom

  for (const price of prices) {
    let span = 1;
    while (stack.length > 0 && stack[stack.length - 1][0] <= price) {
      span += stack.pop()[1]; // absorb spans of shorter-or-equal earlier days
    }
    stack.push([price, span]);
    spans.push(span);
  }
  return spans;
}

console.log(stockSpan([100, 80, 60, 70, 60, 75, 85])); // expected: [1, 1, 1, 2, 1, 4, 6]
```

**Complexity.** Time `O(n)`, Space `O(n)`.

---

### Largest Rectangle in Histogram (LC 84)

**Problem.** Given bar heights of a histogram, return the area of the largest rectangle that fits entirely within the bars.

**Approach.**
- Keep an increasing stack of indices.
- When the current bar is shorter than the bar at the stack top, that top bar can extend no further right; pop it and compute its rectangle.
- Width equals `i - leftBoundaryIndex - 1`, where the left boundary is the new stack top after popping. A sentinel height of `0` at the end flushes the stack.

```js
// Largest Rectangle in Histogram
function largestRectangleArea(heights) {
  const stack = []; // indices, increasing by height
  let maxArea = 0;
  const h = [...heights, 0]; // trailing 0 flushes remaining bars

  for (let i = 0; i < h.length; i++) {
    while (stack.length > 0 && h[stack[stack.length - 1]] > h[i]) {
      const height = h[stack.pop()];
      // left boundary is the index now on top; width spans between boundaries
      const left = stack.length > 0 ? stack[stack.length - 1] : -1;
      const width = i - left - 1;
      maxArea = Math.max(maxArea, height * width);
    }
    stack.push(i);
  }
  return maxArea;
}

console.log(largestRectangleArea([2, 1, 5, 6, 2, 3])); // expected: 10
```

**Complexity.** Time `O(n)`, Space `O(n)`.

---

### Maximal Rectangle (LC 85)

**Problem.** Given a binary matrix of `'0'` and `'1'`, find the area of the largest rectangle containing only `'1'`s.

**Approach.**
- Treat each row as the base of a histogram: for column `j`, the height is the count of consecutive `'1'`s ending at that row.
- After building each row's histogram, run the LC 84 largest-rectangle routine on it.
- Track the maximum area across all rows.

```js
// Maximal Rectangle (reduces each row to a histogram, then LC 84)
function largestRectangleArea(heights) {
  const stack = [];
  let maxArea = 0;
  const h = [...heights, 0];
  for (let i = 0; i < h.length; i++) {
    while (stack.length > 0 && h[stack[stack.length - 1]] > h[i]) {
      const height = h[stack.pop()];
      const left = stack.length > 0 ? stack[stack.length - 1] : -1;
      maxArea = Math.max(maxArea, height * (i - left - 1));
    }
    stack.push(i);
  }
  return maxArea;
}

function maximalRectangle(matrix) {
  if (matrix.length === 0) return 0;
  const cols = matrix[0].length;
  const heights = new Array(cols).fill(0);
  let best = 0;

  for (const row of matrix) {
    for (let j = 0; j < cols; j++) {
      // extend the running column height, or reset on a '0'
      heights[j] = row[j] === '1' ? heights[j] + 1 : 0;
    }
    best = Math.max(best, largestRectangleArea(heights));
  }
  return best;
}

console.log(
  maximalRectangle([
    ['1', '0', '1', '0', '0'],
    ['1', '0', '1', '1', '1'],
    ['1', '1', '1', '1', '1'],
    ['1', '0', '0', '1', '0'],
  ])
); // expected: 6
```

**Complexity.** Time `O(rows * cols)`, Space `O(cols)`.

---

### Trapping Rain Water (LC 42)

**Problem.** Given an elevation map of bar heights, compute how many units of water can be trapped between the bars after rain.

**Approach.**
- Keep a decreasing stack of indices.
- When the current bar is taller than the bar at the top, that popped bar forms the bottom of a basin; the left wall is the new top and the right wall is the current bar.
- The trapped water on that layer is `min(leftHeight, curHeight) - bottomHeight` times the width between the walls.

```js
// Trapping Rain Water
function trap(height) {
  const stack = []; // indices, decreasing by height
  let water = 0;

  for (let i = 0; i < height.length; i++) {
    while (stack.length > 0 && height[stack[stack.length - 1]] < height[i]) {
      const bottom = stack.pop(); // floor of the basin
      if (stack.length === 0) break; // no left wall -> no water
      const left = stack[stack.length - 1];
      const width = i - left - 1;
      const boundedHeight = Math.min(height[left], height[i]) - height[bottom];
      water += width * boundedHeight;
    }
    stack.push(i);
  }
  return water;
}

console.log(trap([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1])); // expected: 6
```

**Complexity.** Time `O(n)`, Space `O(n)`.

---

### Asteroid Collision (LC 735)

**Problem.** Each asteroid moves right (positive) or left (negative) at equal speed; when a right-mover meets a left-mover the smaller explodes (equal sizes both explode). Return the surviving asteroids.

**Approach.**
- Use a stack as the surviving row of asteroids.
- A collision only happens when the top of the stack is positive (moving right) and the new asteroid is negative (moving left).
- Resolve collisions by popping smaller survivors; if equal, both vanish; only push the new asteroid if it survives all collisions.

```js
// Asteroid Collision
function asteroidCollision(asteroids) {
  const stack = [];

  for (const a of asteroids) {
    let alive = true;
    // collision while top moves right and current moves left
    while (alive && a < 0 && stack.length > 0 && stack[stack.length - 1] > 0) {
      const top = stack[stack.length - 1];
      if (top < -a) {
        stack.pop();      // top explodes, current keeps going
      } else if (top === -a) {
        stack.pop();      // both explode
        alive = false;
      } else {
        alive = false;    // current explodes
      }
    }
    if (alive) stack.push(a);
  }
  return stack;
}

console.log(asteroidCollision([5, 10, -5])); // expected: [5, 10]
console.log(asteroidCollision([8, -8]));     // expected: []
console.log(asteroidCollision([10, 2, -5])); // expected: [10]
```

**Complexity.** Time `O(n)`, Space `O(n)`.

---

## When to use / avoid

- Use when the problem asks for the **next/previous greater/smaller** element for each index.
- Use when computing areas or water trapped — anything that depends on the nearest boundary in one direction.
- Avoid when the relationship is not strictly left-to-right (e.g., 2D problems without reducing to 1D histograms).

**Next:** [Expression Evaluation →](./02-expression-evaluation.md)
