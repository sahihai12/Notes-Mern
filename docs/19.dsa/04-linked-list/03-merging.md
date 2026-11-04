---
id: ll-merging
title: Merging Linked Lists
sidebar_label: 3. Merging
---

# 🔗 Merging

> **Definition:** Merging patterns combine two or more sorted linked lists into one sorted list by relinking nodes — no new node allocation needed. The same idea scales to K lists via a min-heap or divide-and-conquer.

**Real-world analogy:** Two queues at a supermarket merging into one — the cashier always picks the customer at the front of whichever queue has the shorter waiting time.

---

## How it works

1. Create a `dummy` head node to avoid edge-case null checks on the result list.
2. Compare `l1.val` and `l2.val`; attach the smaller node to `curr.next`.
3. Advance that list's pointer and `curr`.
4. When one list is exhausted, append the remainder of the other.
5. Return `dummy.next` as the merged head.

---

## Visual flow

```mermaid
flowchart LR
    A["L1: 1 → 3 → 5"] --> M["Merge"]
    B["L2: 2 → 4 → 6"] --> M
    M --> C["Result: 1 → 2 → 3 → 4 → 5 → 6"]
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

// ── Merge two sorted linked lists ────────────────────────────────────
function mergeTwoLists(l1, l2) {
  const dummy = { val: 0, next: null }; // sentinel to simplify edge cases
  let curr = dummy;

  while (l1 !== null && l2 !== null) {
    if (l1.val <= l2.val) {
      curr.next = l1;  // pick from l1
      l1 = l1.next;
    } else {
      curr.next = l2;  // pick from l2
      l2 = l2.next;
    }
    curr = curr.next;  // advance result pointer
  }

  // attach the remaining nodes (at most one list still has nodes)
  curr.next = l1 !== null ? l1 : l2;

  return dummy.next; // skip the sentinel
}

// ── Merge K sorted lists (divide & conquer) ──────────────────────────
function mergeKLists(lists) {
  if (lists.length === 0) return null;

  // keep halving the list array until one list remains
  while (lists.length > 1) {
    const merged = [];
    for (let i = 0; i < lists.length; i += 2) {
      const l1 = lists[i];
      const l2 = i + 1 < lists.length ? lists[i + 1] : null;
      merged.push(mergeTwoLists(l1, l2));
    }
    lists = merged;
  }

  return lists[0];
}

const a = buildList([1, 3, 5]);
const b = buildList([2, 4, 6]);
console.log(toArray(mergeTwoLists(a, b)));              // [1,2,3,4,5,6]

const lists = [buildList([1, 4]), buildList([1, 3, 4]), buildList([2, 6])];
console.log(toArray(mergeKLists(lists)));               // [1,1,2,3,4,4,6]
```

---

## Dry run — merge `[1, 3]` and `[2, 4]`

| Step | l1 | l2 | Result so far |
|---|---|---|---|
| Start | 1 | 2 | — |
| Pick 1 | 3 | 2 | `1` |
| Pick 2 | 3 | 4 | `1 → 2` |
| Pick 3 | null | 4 | `1 → 2 → 3` |
| Append remainder | — | — | `1 → 2 → 3 → 4` |

---

## Complexity

| Case | Time | Why |
|---|---|---|
| Merge two lists | **O(n + m)** | visit every node once |
| Merge K lists (D&C) | **O(N log K)** | log K rounds, each O(N) total |
| Sort linked list | **O(n log n)** | merge sort using find-middle + merge |

Space: **O(1)** for two-list merge (pointers only). O(log n) call stack for recursive merge sort.

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Merge Two Sorted Lists (LC 21) | Dummy + two pointers | Easy |
| Merge k Sorted Lists (LC 23) | D&C pairwise or min-heap | Hard |
| Sort List (LC 148) | Find mid + merge sort | Medium |
| Sort Colors (LC 75) | Not lists, but same merge mindset | Medium |
| Merge Sorted Array (LC 88) | Array variant, merge from end | Easy |

---

## 💡 Full Solutions

### Merge Two Sorted Lists (LC 21)

**Problem.** Given the heads of two sorted linked lists, splice their nodes together into one sorted list and return its head.

**Approach.**
- Use a `dummy` sentinel so we never special-case the empty result.
- Walk both lists; attach the smaller front node to `curr.next` and advance.
- When one list runs out, append the remainder of the other in `O(1)`.

```js
// Node shape: { val, next }
function buildList(arr) {
  const dummy = { val: 0, next: null };
  let cur = dummy;
  for (const v of arr) { cur.next = { val: v, next: null }; cur = cur.next; }
  return dummy.next;
}
function toArray(head) {
  const res = [];
  while (head) { res.push(head.val); head = head.next; }
  return res;
}

function mergeTwoLists(l1, l2) {
  const dummy = { val: 0, next: null };
  let curr = dummy;
  while (l1 !== null && l2 !== null) {
    if (l1.val <= l2.val) { curr.next = l1; l1 = l1.next; }
    else { curr.next = l2; l2 = l2.next; }
    curr = curr.next;
  }
  curr.next = l1 !== null ? l1 : l2; // append leftover tail
  return dummy.next;
}

console.log(toArray(mergeTwoLists(buildList([1, 2, 4]), buildList([1, 3, 4])))); // expected: [1,1,2,3,4,4]
```

**Complexity.** Time `O(n + m)`, Space `O(1)`.

---

### Merge k Sorted Lists (LC 23)

**Problem.** Given an array of `k` sorted linked-list heads, merge them all into one sorted list and return its head.

**Approach.**
- Repeatedly merge the array of lists in pairs (divide and conquer).
- Each pairing round halves the number of lists, so there are `log k` rounds.
- Every round touches all `N` nodes once, giving `O(N log k)` total.

```js
function buildList(arr) {
  const dummy = { val: 0, next: null };
  let cur = dummy;
  for (const v of arr) { cur.next = { val: v, next: null }; cur = cur.next; }
  return dummy.next;
}
function toArray(head) {
  const res = [];
  while (head) { res.push(head.val); head = head.next; }
  return res;
}
function mergeTwoLists(l1, l2) {
  const dummy = { val: 0, next: null };
  let curr = dummy;
  while (l1 && l2) {
    if (l1.val <= l2.val) { curr.next = l1; l1 = l1.next; }
    else { curr.next = l2; l2 = l2.next; }
    curr = curr.next;
  }
  curr.next = l1 || l2;
  return dummy.next;
}

function mergeKLists(lists) {
  if (lists.length === 0) return null;
  while (lists.length > 1) {
    const merged = [];
    for (let i = 0; i < lists.length; i += 2) {
      const l2 = i + 1 < lists.length ? lists[i + 1] : null;
      merged.push(mergeTwoLists(lists[i], l2));
    }
    lists = merged;
  }
  return lists[0];
}

const lists = [buildList([1, 4, 5]), buildList([1, 3, 4]), buildList([2, 6])];
console.log(toArray(mergeKLists(lists))); // expected: [1,1,2,3,4,4,5,6]
```

**Complexity.** Time `O(N log k)` where `N` is total nodes, Space `O(1)` extra (ignoring recursion; this version is iterative).

---

### Sort List (LC 148)

**Problem.** Sort a linked list in ascending order in `O(n log n)` time and (ideally) constant extra space, returning the new head.

**Approach.**
- Use top-down merge sort: split the list into two halves via a slow/fast pointer.
- Recursively sort each half, then merge the two sorted halves.
- Splitting cuts the list at the middle by detaching `slow.next`.

```js
function buildList(arr) {
  const dummy = { val: 0, next: null };
  let cur = dummy;
  for (const v of arr) { cur.next = { val: v, next: null }; cur = cur.next; }
  return dummy.next;
}
function toArray(head) {
  const res = [];
  while (head) { res.push(head.val); head = head.next; }
  return res;
}
function merge(l1, l2) {
  const dummy = { val: 0, next: null };
  let curr = dummy;
  while (l1 && l2) {
    if (l1.val <= l2.val) { curr.next = l1; l1 = l1.next; }
    else { curr.next = l2; l2 = l2.next; }
    curr = curr.next;
  }
  curr.next = l1 || l2;
  return dummy.next;
}

function sortList(head) {
  if (!head || !head.next) return head; // 0 or 1 node is already sorted
  // find middle: slow ends at the last node of the first half
  let slow = head, fast = head.next;
  while (fast && fast.next) { slow = slow.next; fast = fast.next.next; }
  const second = slow.next;
  slow.next = null;               // cut the list into two halves
  const left = sortList(head);
  const right = sortList(second);
  return merge(left, right);
}

console.log(toArray(sortList(buildList([4, 2, 1, 3, 5, 0])))); // expected: [0,1,2,3,4,5]
```

**Complexity.** Time `O(n log n)`, Space `O(log n)` for the recursion stack.

---

### Sort Colors (LC 75)

**Problem.** Given an array of `n` objects colored `0` (red), `1` (white), or `2` (blue), sort them in place so equal colors are adjacent, in that order.

**Approach.**
- Dutch National Flag: keep three pointers `low`, `mid`, `high`.
- Everything before `low` is `0`, everything after `high` is `2`, `mid` scans the unknown middle region.
- Swap `0`s to the front and `2`s to the back in a single pass.

```js
function sortColors(nums) {
  let low = 0, mid = 0, high = nums.length - 1;
  while (mid <= high) {
    if (nums[mid] === 0) {
      [nums[low], nums[mid]] = [nums[mid], nums[low]];
      low++; mid++;
    } else if (nums[mid] === 1) {
      mid++;
    } else { // nums[mid] === 2
      [nums[mid], nums[high]] = [nums[high], nums[mid]];
      high--; // do NOT advance mid — the swapped-in value is unexamined
    }
  }
  return nums;
}

console.log(sortColors([2, 0, 2, 1, 1, 0])); // expected: [0,0,1,1,2,2]
```

**Complexity.** Time `O(n)`, Space `O(1)`.

---

### Merge Sorted Array (LC 88)

**Problem.** Given two sorted arrays `nums1` (length `m + n`, with the last `n` slots as padding) and `nums2` (length `n`), merge `nums2` into `nums1` in place as one sorted array.

**Approach.**
- Fill `nums1` from the back so we never overwrite unmerged elements.
- Compare the largest remaining element of each array and place it at the current tail index.
- If `nums2` still has elements when `nums1`'s real portion is exhausted, copy them; leftover `nums1` elements are already in place.

```js
function merge(nums1, m, nums2, n) {
  let i = m - 1;       // last real element of nums1
  let j = n - 1;       // last element of nums2
  let k = m + n - 1;   // write position (end of nums1)
  while (j >= 0) {
    if (i >= 0 && nums1[i] > nums2[j]) {
      nums1[k--] = nums1[i--];
    } else {
      nums1[k--] = nums2[j--];
    }
  }
  return nums1;
}

console.log(merge([1, 2, 3, 0, 0, 0], 3, [2, 5, 6], 3)); // expected: [1,2,2,3,5,6]
```

**Complexity.** Time `O(m + n)`, Space `O(1)`.

---

## When to use / avoid

- Use when combining sorted sequences — always linear time, no extra space.
- For K lists, prefer divide-and-conquer over repeated two-way merges to stay at O(N log K).
- Avoid the naive repeated-merge approach for K lists — it is O(NK) and will TLE.

**Next:** [Intersection & Cycle →](./04-intersection-cycle.md)
