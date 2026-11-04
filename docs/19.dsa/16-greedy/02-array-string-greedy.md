---
id: greedy-array-string
title: Array / String Greedy
sidebar_label: 2. Array / String Greedy
---

# 🦘 Array / String Greedy

> **Definition:** A family of greedy problems where the input is a flat array or string and the optimal strategy involves tracking a running "reach" or "balance" — no explicit sorting needed. The greedy key is usually the **furthest index reachable** or the **minimum surplus** seen so far.

**Real-world analogy:** A long-jump athlete who, at each takeoff spot, commits to jumping as far as possible — never reconsidering earlier spots — and counts how many jumps it takes to cross the field.

---

## How it works

1. **Jump Game II (min jumps)** — track the furthest index reachable from the current window; when you step out of the window, increment jump count and extend the window.
2. **Gas Station (circular route)** — if total gas `>=` total cost a valid starting point exists; scan and reset the start whenever the running tank goes negative.
3. **Candy Distribution** — two-pass greedy: left-to-right gives more candy to a child with higher rating than its left neighbour; right-to-left does the same for the right neighbour.
4. **Minimum Platforms** — sort arrivals and departures separately; use a two-pointer merge to count the maximum overlap at any moment.

---

## Visual flow

```mermaid
flowchart TD
    Start(["nums array, index 0"]) --> Init["jumps=0, curEnd=0, farthest=0"]
    Init --> Loop{"i < nums.length - 1?"}
    Loop -->|Yes| Reach["farthest = max(farthest, i + nums[i])"]
    Reach --> Bound{"i == curEnd?"}
    Bound -->|Yes| Jump["jumps++, curEnd = farthest"]
    Bound -->|No| Loop
    Jump --> Loop
    Loop -->|No| Done(["return jumps"])
```

---

## Easy JavaScript code

```js
// Jump Game II — minimum number of jumps to reach the last index
// nums[i] = max jump length from index i
function jumpGameII(nums) {
  let jumps = 0;    // number of jumps taken so far
  let curEnd = 0;   // end of the current jump window
  let farthest = 0; // furthest index reachable within this window

  // we don't need to jump from the last index, so stop at length-2
  for (let i = 0; i < nums.length - 1; i++) {
    farthest = Math.max(farthest, i + nums[i]); // extend reach

    if (i === curEnd) {
      // exhausted current window — must jump
      jumps++;
      curEnd = farthest; // next window = furthest we can reach
    }
  }

  return jumps;
}

console.log(jumpGameII([2, 3, 1, 1, 4])); // 2  (0→1→4)
console.log(jumpGameII([2, 3, 0, 1, 4])); // 2  (0→1→4)
```

---

## Dry run — `[2, 3, 1, 1, 4]`

| i | `nums[i]` | `farthest` | `i == curEnd`? | `jumps` | `curEnd` |
|---|-----------|-----------|----------------|---------|---------|
| 0 | 2 | 2 | Yes (0==0) | 1 | 2 |
| 1 | 3 | 4 | No | 1 | 2 |
| 2 | 1 | 4 | Yes (2==2) | 2 | 4 |
| 3 | 1 | 4 | No | 2 | 4 |

Loop ends (i stops at `length - 2 = 3`). Return **2**.

---

## Complexity

| Problem | Time | Space | Notes |
|---------|------|-------|-------|
| Jump Game II | O(n) | O(1) | Single pass with two pointers |
| Gas Station | O(n) | O(1) | Two-pass or combined single pass |
| Candy Distribution | O(n) | O(n) | Two auxiliary arrays |
| Minimum Platforms | O(n log n) | O(1) | Dominated by sort |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---------|---------------|------------|
| Jump Game I (can reach end?) | Track max reachable index | Easy |
| Jump Game II (min jumps) | Window + farthest reach | Medium |
| Gas station | Reset start on negative tank | Medium |
| Candy distribution | Two-pass left-right sweep | Medium |
| Minimum number of platforms | Sort arrivals and departures | Medium |
| Minimum number of coins | Largest coin first (canonical change) | Easy |
| Partition array into min subarrays | Track running max | Medium |

---

## When to use / avoid

- Use when a single (or two-pass) linear scan can maintain a "greedily best so far" value like a maximum reach or running balance.
- Avoid if the optimal subproblem requires knowing future values — Jump Game III (any direction) needs BFS/DFS, not greedy.

**Next:** [Interval Greedy →](./03-interval-greedy.md)
