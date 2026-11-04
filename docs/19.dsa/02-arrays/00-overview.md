---
id: arrays-overview
title: Arrays — Overview
sidebar_label: "0. Overview"
---

# 🔢 Arrays — Overview

> **Definition:** An array is a contiguous block of memory where every element sits at a fixed offset, giving **O(1)** index access. It is the most fundamental data structure and the starting point for the most common interview patterns.

---

## Patterns in this topic

```mermaid
flowchart TD
    Arrays["🔢 Arrays"] --> SW["🪟 Sliding Window"]
    Arrays --> TP["👉 Two Pointers"]
    Arrays --> PS["➕ Prefix / Suffix Sum"]
    Arrays --> KD["📈 Kadane's Algorithm"]
    Arrays --> DNF["🇳🇱 Dutch National Flag"]
    Arrays --> MI["📅 Merge Intervals"]
    Arrays --> MX["🔲 Matrix / 2D"]
    Arrays --> SB["🔀 Sorting-based Tricks"]
```

---

## Patterns at a glance

| Pattern | One-liner |
|---|---|
| [Sliding Window](./01-sliding-window.md) | Maintain a moving subarray/substring to avoid recomputing overlapping work |
| [Two Pointers](./02-two-pointers.md) | Use two index variables to reduce an O(n²) search to O(n) |
| [Prefix / Suffix Sum](./03-prefix-suffix-sum.md) | Pre-compute cumulative sums so range queries answer in O(1) |
| [Kadane's Algorithm](./04-kadane.md) | Track the best subarray ending at each index using a single pass |
| [Dutch National Flag](./05-dutch-national-flag.md) | Partition an array into three groups in O(n) with O(1) space |
| [Merge Intervals](./06-merge-intervals.md) | Sort by start time, then greedily merge overlapping spans |
| [Matrix / 2D](./07-matrix-2d.md) | Extend 1-D array thinking to rows, columns, and diagonals |
| [Sorting-based Tricks](./08-sorting-based.md) | Clever algorithms that become simple once the array is sorted |

---

## JavaScript notes

> **JS arrays are dynamic and loosely typed. Know the costs: `push`/`pop` are O(1), but `shift`/`unshift`/`splice` are O(n).**

---

**Start:** [Sliding Window →](./01-sliding-window.md)
