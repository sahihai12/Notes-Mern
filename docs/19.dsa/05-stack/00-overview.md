---
id: stack-overview
title: Stack — Overview
sidebar_label: 0. Overview
---

# 📚 Stack — Overview

> **Definition:** A stack is a linear data structure that follows **LIFO — Last In, First Out**. The element added last is always removed first. Every insertion (`push`) and removal (`pop`) happens at the same end, called the **top**.

LIFO is what makes the monotonic-stack pattern unlock a whole class of "next greater" and "largest area" problems that would be O(n²) with brute force.

---

## Patterns in this topic

```mermaid
flowchart TD
    Stack["Stack (LIFO)"] --> A["Monotonic Stack\n(next/prev greater-smaller)"]
    Stack --> B["Expression Evaluation\n(parentheses, postfix, decode)"]
    Stack --> C["Stack Design\n(min/max stack, queue from stacks)"]
    A --> A1["Next Greater Element"]
    A --> A2["Largest Rectangle"]
    A --> A3["Trapping Rain Water"]
    B --> B1["Valid Parentheses"]
    B --> B2["Evaluate Postfix"]
    C --> C1["Min Stack O(1)"]
```

---

## Pages in this topic

| # | Page | Key problems |
|---|---|---|
| 1 | [Monotonic Stack](./01-monotonic-stack.md) | Next Greater Element, Stock Span, Largest Rectangle, Trapping Rain Water |
| 2 | [Expression Evaluation](./02-expression-evaluation.md) | Valid Parentheses, Evaluate Postfix, Infix to Postfix, Decode String |
| 3 | [Stack Design](./03-design.md) | Min Stack, Max Stack, Stack using Queues |

---

## JavaScript notes

> A plain array **is** a stack — `push` / `pop` are O(1). Reach for it for iterative DFS and expression parsing. No need to import anything; `arr.push(x)` and `arr.pop()` are all you need.

```js
const stack = [];
stack.push(10);   // push
stack.push(20);
stack.pop();      // 20 — LIFO
stack.at(-1);     // peek the top without removing
```

---

**Start:** [Monotonic Stack →](./01-monotonic-stack.md)
