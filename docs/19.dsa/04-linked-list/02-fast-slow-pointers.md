---
id: ll-fast-slow-pointers
title: Fast & Slow Pointers
sidebar_label: 2. Fast & Slow Pointers
---

# 🐢 Fast & Slow Pointers

import LinkedListViz from '@site/src/components/dsa-viz/LinkedListViz';

> **Definition:** Two pointers traverse the same list at different speeds — typically `slow` moves one step at a time and `fast` moves two. If a cycle exists, they will eventually meet inside it; if not, `fast` reaches `null` first.

**Real-world analogy:** Two runners on a circular track — the faster runner will always lap the slower one. If there is no loop, the fast runner just falls off the end.

---

## 🎬 Watch it work

<LinkedListViz demo="floyd" />

---

## How it works

1. Set `slow = head` and `fast = head`.
2. Each iteration: `slow = slow.next`, `fast = fast.next.next`.
3. **Cycle check:** if `slow === fast` at any point, a cycle exists.
4. **Middle:** when `fast` reaches `null` (or `fast.next === null`), `slow` is at the middle.
5. **Cycle start:** reset one pointer to `head` and advance both one step at a time — they meet at the cycle entrance.

---

## Visual flow

```mermaid
flowchart LR
    H["head"] --> A["1"] --> B["2"] --> C["3"] --> D["4"] --> E["5"] --> F["null"]
    S1["slow"] --> A
    F1["fast"] --> A
    S2["slow (step 2)"] --> C
    F2["fast (step 2)"] --> E
```

---

## Easy JavaScript code

```js
// Helper: build list from array
function buildList(arr) {
  const dummy = { val: 0, next: null };
  let cur = dummy;
  for (const v of arr) { cur.next = { val: v, next: null }; cur = cur.next; }
  return dummy.next;
}

// ── Floyd's tortoise-and-hare cycle detection ───────────────────────
function hasCycle(head) {
  let slow = head;
  let fast = head;

  while (fast !== null && fast.next !== null) {
    slow = slow.next;       // tortoise: 1 step
    fast = fast.next.next;  // hare: 2 steps

    if (slow === fast) return true; // they met → cycle exists
  }

  return false; // fast fell off the end → no cycle
}

// ── Find the middle node ─────────────────────────────────────────────
function middleNode(head) {
  let slow = head;
  let fast = head;

  // when fast reaches end, slow is at the middle
  while (fast !== null && fast.next !== null) {
    slow = slow.next;
    fast = fast.next.next;
  }

  return slow; // middle node
}

// ── Kth node from the end ────────────────────────────────────────────
function kthFromEnd(head, k) {
  let slow = head;
  let fast = head;

  // advance fast by k steps first
  for (let i = 0; i < k; i++) fast = fast.next;

  // now move both until fast hits the end
  while (fast !== null) {
    slow = slow.next;
    fast = fast.next;
  }

  return slow; // slow is k steps behind fast = kth from end
}

const list = buildList([1, 2, 3, 4, 5]);
console.log(hasCycle(list));             // false
console.log(middleNode(list).val);       // 3
console.log(kthFromEnd(list, 2).val);    // 4  (2nd from end)
```

---

## Dry run — middle of `[1, 2, 3, 4, 5]`

| Step | slow.val | fast.val |
|---|---|---|
| Start | 1 | 1 |
| Step 1 | 2 | 3 |
| Step 2 | 3 | 5 |
| Step 3 | — | fast.next = null → stop |
| Result | **3** (middle) | — |

---

## Complexity

| Case | Time | Why |
|---|---|---|
| Cycle detection | **O(n)** | fast meets slow within one full loop lap |
| Find middle | **O(n)** | single pass, slow lands at n/2 |
| Kth from end | **O(n)** | two pointers, one pass after initial offset |

Space: **O(1)** — only two pointer variables.

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Linked List Cycle (LC 141) | Floyd's detect | Easy |
| Linked List Cycle II (LC 142) | Floyd's + find entrance | Medium |
| Middle of the Linked List (LC 876) | Fast/slow, stop at end | Easy |
| Remove Nth Node From End (LC 19) | k-offset two pointers | Medium |
| Happy Number (LC 202) | Fast/slow on digit-sum sequence | Easy |
| Reorder List (LC 143) | Find middle, reverse half, merge | Medium |

---

## 💡 Full Solutions

### Linked List Cycle (LC 141)

**Problem.** Given the head of a linked list, return `true` if the list contains a cycle, otherwise return `false`.

**Approach.**
- Move `slow` one step and `fast` two steps per iteration.
- If there is a cycle, `fast` will eventually lap `slow` and they will point at the same node.
- If `fast` (or `fast.next`) reaches `null`, the list is acyclic.

```js
function hasCycle(head) {
  let slow = head, fast = head;
  while (fast !== null && fast.next !== null) {
    slow = slow.next;       // 1 step
    fast = fast.next.next;  // 2 steps
    if (slow === fast) return true; // met inside the loop
  }
  return false;             // fast ran off the end
}

// build [3,2,0,-4] and link tail back to node index 1 to create a cycle
const a = { val: 3, next: null };
const b = { val: 2, next: null };
const c = { val: 0, next: null };
const d = { val: -4, next: null };
a.next = b; b.next = c; c.next = d; d.next = b; // cycle
console.log(hasCycle(a)); // expected: true
```

**Complexity.** Time `O(n)`, Space `O(1)`.

---

### Linked List Cycle II (LC 142)

**Problem.** Return the node where the cycle begins. If there is no cycle, return `null`.

**Approach.**
- First detect a meeting point with Floyd's algorithm.
- Then reset one pointer to `head`; advance both one step at a time.
- They meet exactly at the cycle entrance (the distances from head to entrance and from meeting point to entrance are equal modulo the loop length).

```js
function detectCycle(head) {
  let slow = head, fast = head;
  while (fast !== null && fast.next !== null) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) {          // cycle confirmed
      let p = head;
      while (p !== slow) {        // walk both one step at a time
        p = p.next;
        slow = slow.next;
      }
      return p;                   // entrance of the cycle
    }
  }
  return null;                    // no cycle
}

const a = { val: 3, next: null };
const b = { val: 2, next: null };
const c = { val: 0, next: null };
const d = { val: -4, next: null };
a.next = b; b.next = c; c.next = d; d.next = b; // cycle starts at b
console.log(detectCycle(a).val); // expected: 2
```

**Complexity.** Time `O(n)`, Space `O(1)`.

---

### Middle of the Linked List (LC 876)

**Problem.** Return the middle node of the list. If there are two middle nodes, return the second one.

**Approach.**
- Advance `slow` by one and `fast` by two each iteration.
- When `fast` falls off the end, `slow` sits at the middle.
- For even length this naturally lands on the second middle node.

```js
function middleNode(head) {
  let slow = head, fast = head;
  while (fast !== null && fast.next !== null) {
    slow = slow.next;
    fast = fast.next.next;
  }
  return slow; // middle (second of two for even length)
}

function buildList(arr) {
  const dummy = { val: 0, next: null };
  let cur = dummy;
  for (const v of arr) { cur.next = { val: v, next: null }; cur = cur.next; }
  return dummy.next;
}

console.log(middleNode(buildList([1, 2, 3, 4, 5])).val);    // expected: 3
console.log(middleNode(buildList([1, 2, 3, 4, 5, 6])).val); // expected: 4
```

**Complexity.** Time `O(n)`, Space `O(1)`.

---

### Remove Nth Node From End (LC 19)

**Problem.** Remove the nth node from the end of the list and return the head.

**Approach.**
- Use a dummy node before `head` so removing the first node is uniform.
- Advance `fast` by `n + 1` steps; then move `slow` and `fast` together.
- When `fast` hits `null`, `slow` is just before the target, so relink `slow.next`.

```js
function removeNthFromEnd(head, n) {
  const dummy = { val: 0, next: head };
  let slow = dummy, fast = dummy;
  for (let i = 0; i <= n; i++) fast = fast.next; // gap of n+1
  while (fast !== null) {                        // move together
    slow = slow.next;
    fast = fast.next;
  }
  slow.next = slow.next.next;                     // skip the nth-from-end
  return dummy.next;
}

function buildList(arr) {
  const dummy = { val: 0, next: null };
  let cur = dummy;
  for (const v of arr) { cur.next = { val: v, next: null }; cur = cur.next; }
  return dummy.next;
}
function toArray(head) {
  const out = [];
  for (let p = head; p !== null; p = p.next) out.push(p.val);
  return out;
}

console.log(toArray(removeNthFromEnd(buildList([1, 2, 3, 4, 5]), 2)));
// expected: [ 1, 2, 3, 5 ]
```

**Complexity.** Time `O(n)`, Space `O(1)`.

---

### Happy Number (LC 202)

**Problem.** A number is "happy" if repeatedly replacing it by the sum of the squares of its digits eventually reaches `1`. Return `true` if `n` is happy.

**Approach.**
- Treat the digit-square-sum function as an implicit linked list where each number points to its successor.
- An unhappy number loops forever, so use fast/slow to detect that cycle.
- If `fast` reaches `1`, the number is happy; if `slow === fast` (and not `1`), it cycles.

```js
function squareDigitSum(n) {
  let sum = 0;
  while (n > 0) {
    const d = n % 10;
    sum += d * d;
    n = Math.floor(n / 10);
  }
  return sum;
}

function isHappy(n) {
  let slow = n, fast = squareDigitSum(n);
  while (fast !== 1 && slow !== fast) {
    slow = squareDigitSum(slow);              // 1 step
    fast = squareDigitSum(squareDigitSum(fast)); // 2 steps
  }
  return fast === 1;
}

console.log(isHappy(19)); // expected: true  (19 -> 82 -> 68 -> 100 -> 1)
console.log(isHappy(2));  // expected: false (falls into a cycle)
```

**Complexity.** Time `O(log n)` per step over a bounded number of steps, Space `O(1)`.

---

### Reorder List (LC 143)

**Problem.** Reorder `L0 -> L1 -> ... -> Ln-1 -> Ln` in place into `L0 -> Ln -> L1 -> Ln-1 -> L2 -> ...`.

**Approach.**
- Find the middle with fast/slow pointers.
- Reverse the second half of the list.
- Merge the two halves, alternating one node from the front and one from the reversed back.

```js
function reorderList(head) {
  if (head === null || head.next === null) return head;

  // 1) find middle (slow ends at middle)
  let slow = head, fast = head;
  while (fast.next !== null && fast.next.next !== null) {
    slow = slow.next;
    fast = fast.next.next;
  }

  // 2) reverse second half starting after slow
  let prev = null, cur = slow.next;
  slow.next = null;           // split the list
  while (cur !== null) {
    const nxt = cur.next;
    cur.next = prev;
    prev = cur;
    cur = nxt;
  }

  // 3) merge two halves alternately
  let first = head, second = prev;
  while (second !== null) {
    const t1 = first.next, t2 = second.next;
    first.next = second;
    second.next = t1;
    first = t1;
    second = t2;
  }
  return head;
}

function buildList(arr) {
  const dummy = { val: 0, next: null };
  let cur = dummy;
  for (const v of arr) { cur.next = { val: v, next: null }; cur = cur.next; }
  return dummy.next;
}
function toArray(head) {
  const out = [];
  for (let p = head; p !== null; p = p.next) out.push(p.val);
  return out;
}

console.log(toArray(reorderList(buildList([1, 2, 3, 4, 5]))));
// expected: [ 1, 5, 2, 4, 3 ]
```

**Complexity.** Time `O(n)`, Space `O(1)`.

---

## When to use / avoid

- Use whenever the problem involves **cycles**, **midpoints**, or **nth-from-end** in one pass.
- Avoid if you can afford O(n) extra memory (just collect into an array) and the code clarity matters more than space.

**Next:** [Merging →](./03-merging.md)
