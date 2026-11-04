---
id: ll-reversal
title: Linked List Reversal
sidebar_label: 1. Reversal
---

# ↩️ Reversal

import LinkedListViz from '@site/src/components/dsa-viz/LinkedListViz';

> **Definition:** Reversal patterns re-wire the `next` pointers of nodes so the list (or a portion of it) reads in the opposite direction — without allocating a new list.

**Real-world analogy:** A one-way street being converted to flow the other direction. Each intersection (node) has its direction sign flipped, one at a time, while traffic (traversal) is temporarily halted.

---

## 🎬 Watch it work

<LinkedListViz demo="reversal" />

---

## How it works

1. Start with three pointers: `prev = null`, `curr = head`, `next = null`.
2. Save `next = curr.next` before breaking the link.
3. Point `curr.next = prev` to reverse the arrow.
4. Advance `prev = curr`, then `curr = next`.
5. Repeat until `curr` is `null`. `prev` is the new head.

---

## Visual flow

```mermaid
flowchart LR
    A["null"] --> |"prev"| B["1"] --> |"curr"| C["2"] --> D["3"] --> E["null"]
    B2["1"] --> A2["null"]
    C2["2"] --> B2
    D2["3"] --> C2
    E2["head"] --> D2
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

// Helper: list to array for printing
function toArray(head) {
  const res = [];
  while (head) { res.push(head.val); head = head.next; }
  return res;
}

// ── Iterative reversal ──────────────────────────────────────────────
function reverseList(head) {
  let prev = null;
  let curr = head;

  while (curr !== null) {
    const next = curr.next; // 1. save next before we overwrite it
    curr.next = prev;       // 2. reverse the pointer
    prev = curr;            // 3. step prev forward
    curr = next;            // 4. step curr forward
  }

  // prev is now the new head of the reversed list
  return prev;
}

// ── Recursive reversal ──────────────────────────────────────────────
function reverseListRec(head) {
  // Base case: empty list or single node
  if (head === null || head.next === null) return head;

  const newHead = reverseListRec(head.next); // reverse the rest
  head.next.next = head; // make next node point back to current
  head.next = null;      // cut the forward link
  return newHead;
}

const list = buildList([1, 2, 3, 4, 5]);
console.log(toArray(reverseList(list)));       // [5, 4, 3, 2, 1]
console.log(toArray(reverseListRec(buildList([1, 2, 3])))); // [3, 2, 1]
```

---

## Dry run — `[1, 2, 3]` (iterative)

| Step | prev | curr | curr.next after reversal |
|---|---|---|---|
| Start | `null` | `1` | — |
| After step 1 | `1` | `2` | `1 → null` |
| After step 2 | `2` | `3` | `2 → 1` |
| After step 3 | `3` | `null` | `3 → 2` |
| Done | new head = `3` | — | `3 → 2 → 1 → null` |

---

## Complexity

| Case | Time | Why |
|---|---|---|
| All cases | **O(n)** | visit every node exactly once |

Space: **O(1)** for iterative (only 3 pointers). O(n) call stack for recursive.

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Reverse Linked List (LC 206) | Iterative 3-pointer | Easy |
| Reverse Linked List II (LC 92) | Reverse between positions m–n | Medium |
| Reverse Nodes in k-Group (LC 25) | Reverse in chunks of k | Hard |
| Palindrome Linked List (LC 234) | Reverse second half, compare | Easy |
| Swap Nodes in Pairs (LC 24) | Reverse pairs (k=2 special case) | Medium |

---

## 💡 Full Solutions

Shared helpers used by the solutions below:

```js
// Build a { val, next } list from an array
function buildList(arr) {
  const dummy = { val: 0, next: null };
  let cur = dummy;
  for (const v of arr) { cur.next = { val: v, next: null }; cur = cur.next; }
  return dummy.next;
}

// Convert a list back to an array for printing
function toArray(head) {
  const res = [];
  while (head) { res.push(head.val); head = head.next; }
  return res;
}
```

---

### Reverse Linked List (LC 206)

**Problem.** Given the head of a singly linked list, reverse the list and return the new head.

**Approach.**

- Walk the list keeping three pointers: `prev`, `curr`, and a saved `next`.
- On each step, point `curr.next` back to `prev`, then advance both pointers.
- When `curr` becomes `null`, `prev` is the new head.

```js
function reverseList(head) {
  let prev = null;
  let curr = head;
  while (curr !== null) {
    const next = curr.next; // save the next node before we lose it
    curr.next = prev;       // flip the pointer
    prev = curr;            // advance prev
    curr = next;            // advance curr
  }
  return prev; // new head
}

console.log(toArray(reverseList(buildList([1, 2, 3, 4, 5])))); // expected: [ 5, 4, 3, 2, 1 ]
```

**Complexity.** Time `O(n)`, Space `O(1)`.

---

### Reverse Linked List II (LC 92)

**Problem.** Reverse the nodes of the list from position `left` to position `right` (1-indexed) and return the head. Positions satisfy `1 <= left <= right <= n`.

**Approach.**

- Use a dummy node so reversing a segment that starts at the head is uniform.
- Advance to the node just before `left` (call it `prevLeft`).
- Reverse `right - left` links by repeatedly moving the node after the current cursor to the front of the segment (head-insertion / "gap" method).

```js
function reverseBetween(head, left, right) {
  const dummy = { val: 0, next: head };
  let prevLeft = dummy;
  // move prevLeft to the node just before position `left`
  for (let i = 0; i < left - 1; i++) prevLeft = prevLeft.next;

  const curr = prevLeft.next; // first node of the sub-list to reverse
  // repeatedly take curr.next and move it to the front of the segment
  for (let i = 0; i < right - left; i++) {
    const moved = curr.next;      // node to relocate
    curr.next = moved.next;       // detach it
    moved.next = prevLeft.next;   // splice to front of segment
    prevLeft.next = moved;
  }
  return dummy.next;
}

console.log(toArray(reverseBetween(buildList([1, 2, 3, 4, 5]), 2, 4))); // expected: [ 1, 4, 3, 2, 5 ]
```

**Complexity.** Time `O(n)`, Space `O(1)`.

---

### Reverse Nodes in k-Group (LC 25)

**Problem.** Reverse the nodes of the list `k` at a time and return the modified list. Nodes left over at the end (fewer than `k`) stay in their original order.

**Approach.**

- Work group by group using a `groupPrev` anchor before each block of `k`.
- First check there are at least `k` nodes ahead; if not, stop.
- Reverse the `k` nodes with the standard 3-pointer loop, then reconnect the anchor to the new group head and move the anchor to the group's tail.

```js
function reverseKGroup(head, k) {
  const dummy = { val: 0, next: head };
  let groupPrev = dummy;

  while (true) {
    // find the k-th node from groupPrev
    let kth = groupPrev;
    for (let i = 0; i < k && kth; i++) kth = kth.next;
    if (!kth) break; // fewer than k nodes remain -> leave as is

    const groupNext = kth.next; // first node of the next group
    // reverse the current group [groupPrev.next ... kth]
    let prev = groupNext;
    let curr = groupPrev.next;
    while (curr !== groupNext) {
      const next = curr.next;
      curr.next = prev;
      prev = curr;
      curr = next;
    }

    const newGroupTail = groupPrev.next; // old head is now the tail
    groupPrev.next = kth;                 // link anchor to new head
    groupPrev = newGroupTail;            // advance anchor
  }
  return dummy.next;
}

console.log(toArray(reverseKGroup(buildList([1, 2, 3, 4, 5]), 2))); // expected: [ 2, 1, 4, 3, 5 ]
console.log(toArray(reverseKGroup(buildList([1, 2, 3, 4, 5]), 3))); // expected: [ 3, 2, 1, 4, 5 ]
```

**Complexity.** Time `O(n)`, Space `O(1)`.

---

### Palindrome Linked List (LC 234)

**Problem.** Determine whether a singly linked list reads the same forwards and backwards, returning `true` or `false`.

**Approach.**

- Find the middle with slow/fast pointers.
- Reverse the second half in place.
- Walk both halves in lockstep comparing values; equality throughout means it is a palindrome. (This runs in `O(1)` extra space; the list is left partly reversed, which is fine for a boolean check.)

```js
function isPalindrome(head) {
  if (!head || !head.next) return true;

  // 1. find middle (slow ends at start of second half)
  let slow = head, fast = head;
  while (fast && fast.next) { slow = slow.next; fast = fast.next.next; }

  // 2. reverse second half starting at slow
  let prev = null, curr = slow;
  while (curr) {
    const next = curr.next;
    curr.next = prev;
    prev = curr;
    curr = next;
  }

  // 3. compare first half with reversed second half
  let left = head, right = prev;
  while (right) {
    if (left.val !== right.val) return false;
    left = left.next;
    right = right.next;
  }
  return true;
}

console.log(isPalindrome(buildList([1, 2, 2, 1]))); // expected: true
console.log(isPalindrome(buildList([1, 2, 3])));    // expected: false
```

**Complexity.** Time `O(n)`, Space `O(1)`.

---

### Swap Nodes in Pairs (LC 24)

**Problem.** Swap every two adjacent nodes and return the head, changing the nodes themselves rather than just their values. This is the `k = 2` special case of reversing in groups.

**Approach.**

- Use a dummy node before the head so the first pair swaps cleanly.
- Keep a `prev` pointer; for each pair `(first, second)`, relink `prev -> second -> first -> rest`.
- Advance `prev` to `first` (now the tail of the swapped pair) and repeat.

```js
function swapPairs(head) {
  const dummy = { val: 0, next: head };
  let prev = dummy;

  while (prev.next && prev.next.next) {
    const first = prev.next;
    const second = first.next;

    first.next = second.next; // first now points past the pair
    second.next = first;      // second comes before first
    prev.next = second;       // link previous node to new pair head

    prev = first;             // move to tail of swapped pair
  }
  return dummy.next;
}

console.log(toArray(swapPairs(buildList([1, 2, 3, 4]))));    // expected: [ 2, 1, 4, 3 ]
console.log(toArray(swapPairs(buildList([1, 2, 3]))));       // expected: [ 2, 1, 3 ]
```

**Complexity.** Time `O(n)`, Space `O(1)`.

---

## When to use / avoid

- Use when the problem asks to flip order — full, partial, or in fixed-size groups.
- Use the iterative approach in interviews to avoid stack-overflow risk on long lists.
- Avoid if the list must stay intact for other readers — reversal is destructive.

**Next:** [Fast & Slow Pointers →](./02-fast-slow-pointers.md)
