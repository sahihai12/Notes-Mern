---
id: ll-intersection-cycle
title: Intersection & Cycle
sidebar_label: 4. Intersection & Cycle
---

# ✖️ Intersection & Cycle

> **Definition:** Two classic pointer problems — finding where two lists share a node (intersection), and detecting/removing a loop that a list forms back on itself (cycle). Both are solved with elegant two-pointer math, no extra memory needed.

**Real-world analogy:** Two roads merging at a junction (intersection), or a highway on-ramp that loops back onto itself (cycle). You can find the junction by making both drivers travel equal total distances before meeting.

---

## How it works

### Intersection point
1. Walk `pA` through list A then list B; walk `pB` through list B then list A.
2. Both pointers travel the same total distance. They meet at the intersection node (or both reach `null` for no intersection).

### Detect and remove cycle
1. Use Floyd's algorithm to detect a meeting point inside the cycle.
2. Reset one pointer to `head`. Move both one step at a time — they meet at the **cycle start**.
3. Walk from cycle start until `node.next === cycleStart` to find the **tail** that closes the loop; set its `next = null`.

---

## Visual flow

```mermaid
flowchart LR
    A1["A: 4 → 1"] --> C["8 → 10 → null"]
    B1["B: 5 → 6 → 1"] --> C
    D["pA path: A then B"] --> E["meet at 8"]
    F["pB path: B then A"] --> E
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

// ── Intersection of two linked lists ─────────────────────────────────
function getIntersectionNode(headA, headB) {
  if (!headA || !headB) return null;

  let pA = headA;
  let pB = headB;

  // when a pointer reaches the end, redirect it to the OTHER list's head
  // after at most lenA + lenB steps both pointers have walked equal distance
  while (pA !== pB) {
    pA = pA === null ? headB : pA.next;
    pB = pB === null ? headA : pB.next;
  }

  // pA === pB: either the intersection node or null (no intersection)
  return pA;
}

// ── Detect cycle start using Floyd's algorithm ───────────────────────
function detectCycleStart(head) {
  let slow = head;
  let fast = head;

  // phase 1: find meeting point inside cycle
  while (fast !== null && fast.next !== null) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) break; // meeting point found
  }

  // no cycle
  if (fast === null || fast.next === null) return null;

  // phase 2: find cycle entrance
  // math guarantees: distance(head → entrance) = distance(meeting → entrance)
  slow = head;
  while (slow !== fast) {
    slow = slow.next;
    fast = fast.next;
  }

  return slow; // cycle start node
}

// ── Remove cycle ─────────────────────────────────────────────────────
function removeCycle(head) {
  const start = detectCycleStart(head);
  if (!start) return; // no cycle

  // walk from start until we find the tail (node whose next = start)
  let tail = start;
  while (tail.next !== start) tail = tail.next;
  tail.next = null; // break the cycle
}

// Demo: build a list with a cycle  1 → 2 → 3 → 4 → 2 (cycle at node 2)
const n1 = { val: 1, next: null };
const n2 = { val: 2, next: null };
const n3 = { val: 3, next: null };
const n4 = { val: 4, next: null };
n1.next = n2; n2.next = n3; n3.next = n4; n4.next = n2; // cycle!

console.log(detectCycleStart(n1)?.val); // 2
removeCycle(n1);
console.log(n4.next); // null (cycle removed)
```

---

## Dry run — intersection pointer math

| Step | pA position | pB position |
|---|---|---|
| Start | A-head | B-head |
| Traverse | A1, A2, … end → B-head | B1, B2, … end → A-head |
| Total distance | `lenA + lenB` | `lenB + lenA` |
| Meet | intersection node (equal distance) | same |

---

## Complexity

| Case | Time | Why |
|---|---|---|
| Intersection | **O(m + n)** | each pointer walks both lists once |
| Cycle detection | **O(n)** | Floyd's two phases |
| Remove cycle | **O(n)** | find tail after finding start |

Space: **O(1)** — only pointer variables, no hash sets.

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Intersection of Two Linked Lists (LC 160) | Equal-distance two pointers | Easy |
| Linked List Cycle (LC 141) | Floyd's detect | Easy |
| Linked List Cycle II (LC 142) | Floyd's + find entrance | Medium |
| Find the Duplicate Number (LC 287) | Cycle in implicit list | Medium |
| Remove Loop in Linked List (GFG) | Floyd's + tail walk | Medium |

---

## 💡 Full Solutions

### Intersection of Two Linked Lists (LC 160)

**Problem.** Given the heads of two singly linked lists that may share a common suffix, return the node where they intersect, or `null` if they do not.

**Approach.**
- Walk pointer `pA` through list A then continue into list B; walk `pB` through list B then continue into list A.
- After at most `lenA + lenB` steps both pointers have travelled the same total distance, so they land on the shared node simultaneously.
- If there is no intersection both pointers reach `null` at the same time and the loop ends.

```js
function buildList(arr) {
  const dummy = { val: 0, next: null };
  let cur = dummy;
  for (const v of arr) { cur.next = { val: v, next: null }; cur = cur.next; }
  return dummy.next;
}

function getIntersectionNode(headA, headB) {
  if (!headA || !headB) return null;
  let pA = headA, pB = headB;
  // each pointer walks A+B (or B+A) so distances are equal
  while (pA !== pB) {
    pA = pA === null ? headB : pA.next;
    pB = pB === null ? headA : pB.next;
  }
  return pA; // intersection node, or null
}

// Build a shared suffix: 8 -> 10
const shared = buildList([8, 10]);
const a = buildList([4, 1]);        // A: 4 -> 1 -> (shared)
let t = a; while (t.next) t = t.next; t.next = shared;
const b = buildList([5, 6, 1]);     // B: 5 -> 6 -> 1 -> (shared)
let u = b; while (u.next) u = u.next; u.next = shared;

console.log(getIntersectionNode(a, b).val); // expected: 8
```

**Complexity.** Time `O(m + n)`, Space `O(1)`.

---

### Linked List Cycle (LC 141)

**Problem.** Given the head of a linked list, return `true` if the list contains a cycle and `false` otherwise.

**Approach.**
- Use Floyd's tortoise and hare: `slow` advances one node, `fast` advances two.
- If there is a cycle the two pointers must eventually meet inside it.
- If `fast` (or `fast.next`) reaches `null`, the list ends, so there is no cycle.

```js
function hasCycle(head) {
  let slow = head, fast = head;
  while (fast !== null && fast.next !== null) {
    slow = slow.next;        // one step
    fast = fast.next.next;   // two steps
    if (slow === fast) return true; // pointers met -> cycle
  }
  return false; // reached the end -> no cycle
}

// 1 -> 2 -> 3 -> 4 -> back to 2 (cycle)
const c1 = { val: 1, next: null };
const c2 = { val: 2, next: null };
const c3 = { val: 3, next: null };
const c4 = { val: 4, next: null };
c1.next = c2; c2.next = c3; c3.next = c4; c4.next = c2;

console.log(hasCycle(c1)); // expected: true
```

**Complexity.** Time `O(n)`, Space `O(1)`.

---

### Linked List Cycle II (LC 142)

**Problem.** Given the head of a linked list, return the node where the cycle begins, or `null` if there is no cycle.

**Approach.**
- Phase 1: run Floyd's algorithm to find a meeting point inside the cycle.
- Phase 2: reset one pointer to `head`; move both one step at a time. Because the distance from `head` to the entrance equals the distance from the meeting point to the entrance, they meet exactly at the cycle start.

```js
function detectCycle(head) {
  let slow = head, fast = head;
  // phase 1: find meeting point
  while (fast !== null && fast.next !== null) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) break;
  }
  if (fast === null || fast.next === null) return null; // no cycle

  // phase 2: locate the entrance
  slow = head;
  while (slow !== fast) {
    slow = slow.next;
    fast = fast.next;
  }
  return slow; // cycle start
}

// 1 -> 2 -> 3 -> 4 -> back to 2
const e1 = { val: 1, next: null };
const e2 = { val: 2, next: null };
const e3 = { val: 3, next: null };
const e4 = { val: 4, next: null };
e1.next = e2; e2.next = e3; e3.next = e4; e4.next = e2;

console.log(detectCycle(e1).val); // expected: 2
```

**Complexity.** Time `O(n)`, Space `O(1)`.

---

### Find the Duplicate Number (LC 287)

**Problem.** Given an array `nums` of `n + 1` integers where each value is in the range `[1, n]`, exactly one value is repeated. Find it without modifying the array and using `O(1)` extra space.

**Approach.**
- Treat each index as a node and `nums[i]` as the pointer to the next node. Because a value repeats, this implicit linked list must contain a cycle, and the entrance of that cycle is the duplicate value.
- Apply Floyd's algorithm on the sequence `x -> nums[x]` to find the meeting point, then find the cycle entrance exactly as in LC 142.

```js
function findDuplicate(nums) {
  // phase 1: find meeting point in the implicit list
  let slow = nums[0], fast = nums[0];
  do {
    slow = nums[slow];          // one step
    fast = nums[nums[fast]];    // two steps
  } while (slow !== fast);

  // phase 2: find the cycle entrance = duplicate value
  slow = nums[0];
  while (slow !== fast) {
    slow = nums[slow];
    fast = nums[fast];
  }
  return slow;
}

console.log(findDuplicate([1, 3, 4, 2, 2])); // expected: 2
console.log(findDuplicate([3, 1, 3, 4, 2])); // expected: 3
```

**Complexity.** Time `O(n)`, Space `O(1)`.

---

### Remove Loop in Linked List (GFG)

**Problem.** Given the head of a linked list that may contain a loop, remove the loop so the list becomes a proper acyclic list (return the same head).

**Approach.**
- Detect the cycle start with Floyd's algorithm (same two-phase math as LC 142).
- From the cycle start, walk forward until the node whose `next` points back to the start; that node is the tail that closes the loop.
- Set that tail's `next` to `null` to break the loop. Handle the edge case where the head itself is the loop start.

```js
function detectCycleStart(head) {
  let slow = head, fast = head;
  while (fast !== null && fast.next !== null) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) break;
  }
  if (fast === null || fast.next === null) return null;
  slow = head;
  while (slow !== fast) { slow = slow.next; fast = fast.next; }
  return slow;
}

function removeLoop(head) {
  const start = detectCycleStart(head);
  if (!start) return head; // no loop

  // find the tail node whose next closes the loop
  let tail = start;
  while (tail.next !== start) tail = tail.next;
  tail.next = null; // break the loop
  return head;
}

// 1 -> 2 -> 3 -> 4 -> back to 2 (loop)
const r1 = { val: 1, next: null };
const r2 = { val: 2, next: null };
const r3 = { val: 3, next: null };
const r4 = { val: 4, next: null };
r1.next = r2; r2.next = r3; r3.next = r4; r4.next = r2;

removeLoop(r1);
// collect values to confirm the list is now finite
const out = [];
for (let n = r1; n !== null; n = n.next) out.push(n.val);
console.log(out.join(' -> ')); // expected: 1 -> 2 -> 3 -> 4
```

**Complexity.** Time `O(n)`, Space `O(1)`.

---

## When to use / avoid

- Use the two-pointer intersection trick whenever you need to equalize path lengths across two lists — O(1) space vs O(n) for a hash set.
- Prefer the hash-set approach only when you need the answer in fewer lines of code and memory is not a constraint.
- Always check for null before dereferencing `fast.next.next` to avoid runtime errors.

**Next:** [Special Lists →](./05-special-lists.md)
