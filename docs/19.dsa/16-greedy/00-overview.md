---
id: greedy-overview
title: Greedy — Overview
sidebar_label: 0. Overview
---

# 🪙 Greedy — Overview

> **Greedy** is a problem-solving paradigm where you make the **locally optimal choice** at each step, and then prove (or trust) that the sequence of local choices produces a **globally optimal** solution. There is no backtracking — once a choice is made, it stands.

The key challenge is *justifying* the greedy choice. Two standard proof techniques are the **exchange argument** and **greedy stays ahead** — both are covered in the last page of this topic.

---

## Patterns in this topic

```mermaid
flowchart TD
    G["🪙 Greedy"]
    G --> CP["🏆 Classic Problems<br/>(activity selection, knapsack,<br/>job sequencing, Huffman)"]
    G --> AS["🦘 Array / String Greedy<br/>(jump game, gas station,<br/>candy, platforms)"]
    G --> IV["📐 Interval Greedy<br/>(non-overlapping intervals,<br/>partition labels, arrows)"]
    G --> PR["✅ Proving Correctness<br/>(exchange argument,<br/>greedy stays ahead)"]
```

---

## Pages in this topic

| # | Page | Key problems covered |
|---|------|----------------------|
| 1 | [Classic Problems](./01-classic-problems.md) | Activity selection, fractional knapsack, job sequencing, Huffman coding |
| 2 | [Array / String Greedy](./02-array-string-greedy.md) | Jump game II, gas station, candy distribution, minimum platforms |
| 3 | [Interval Greedy](./03-interval-greedy.md) | Non-overlapping intervals, partition labels, burst balloons |
| 4 | [Proving Greedy Correctness](./04-proving-correctness.md) | Exchange argument, greedy stays ahead |

---

## JavaScript notes

> **Greedy usually starts with a sort — get the comparator right, then justify the choice with an exchange argument.**
>
> In JavaScript, `array.sort((a, b) => a.end - b.end)` sorts objects by `end` field ascending. Always pass a comparator — the default lexicographic sort will silently mis-order numbers.

---

**Start:** [Classic Problems →](./01-classic-problems.md)
