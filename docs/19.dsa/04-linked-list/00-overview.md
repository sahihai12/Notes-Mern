---
id: ll-overview
title: Linked List — Overview
sidebar_label: 0. Overview
---

# 🔗 Linked List — Overview

> **Definition:** A linked list is a linear data structure where each element (node) stores a value and a pointer to the next node. Unlike arrays, nodes live at scattered memory addresses — there is no index math, only pointer chasing. This gives **O(1) insert/delete once located** but **O(n) random access**.

**Real-world analogy:** A treasure hunt — each clue tells you only where the *next* clue is. You cannot jump to clue 7 without following clues 1 through 6.

---

## Patterns in this topic

```mermaid
flowchart LR
    A["🔗 Linked List"] --> B["↩️ Reversal"]
    A --> C["🐢 Fast & Slow Pointers"]
    A --> D["🔗 Merging"]
    A --> E["✖️ Intersection & Cycle"]
    A --> F["🗃️ Special Lists"]
    B --> B1["Full / Partial / K-group"]
    C --> C1["Cycle detect / Middle / Kth"]
    D --> D1["Two lists / K lists / Sort"]
    E --> E1["Detect + remove / Intersect"]
    F --> F1["Flatten / LRU / LFU / Clone"]
```

---

## Pattern pages

| # | Pattern | Key problems |
|---|---|---|
| 1 | [↩️ Reversal](./01-reversal.md) | Full reversal, k-group, m-to-n |
| 2 | [🐢 Fast & Slow Pointers](./02-fast-slow-pointers.md) | Cycle detect, middle, kth from end |
| 3 | [🔗 Merging](./03-merging.md) | Merge two sorted, merge K, sort list |
| 4 | [✖️ Intersection & Cycle](./04-intersection-cycle.md) | Cycle removal, intersection point |
| 5 | [🗃️ Special Lists](./05-special-lists.md) | Flatten DLL, LRU, LFU, clone w/ random |

---

## JavaScript notes

> **No built-in list** — model nodes as `{ val, next }`. Every problem is pure pointer reassignment. Great practice for reference manipulation without index math.
>
> ```js
> // Build a node
> const node = { val: 1, next: null };
>
> // Helper: array → linked list
> function buildList(arr) {
>   const dummy = { val: 0, next: null };
>   let cur = dummy;
>   for (const v of arr) { cur.next = { val: v, next: null }; cur = cur.next; }
>   return dummy.next;
> }
>
> // Helper: linked list → array (for printing)
> function toArray(head) {
>   const res = [];
>   while (head) { res.push(head.val); head = head.next; }
>   return res;
> }
> ```

---

**Start:** [Reversal →](./01-reversal.md)
