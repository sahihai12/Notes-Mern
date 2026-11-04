---
id: queue-overview
title: Queue & Deque — Overview
sidebar_label: 0. Overview & Cheat Sheet
---

# 🎫 Queue & Deque — Overview

> **Definition:** A **queue** is a linear data structure that follows **FIFO** (First In, First Out) — the element added first is removed first. A **deque** (double-ended queue) extends this by allowing insertion and removal at **both ends**, making it the backbone of sliding-window and monotonic optimisations.

---

## Patterns in this topic

```mermaid
flowchart TD
    Q["Queue & Deque"] --> BFS["🌊 BFS Pattern\n(level-order, multi-source, matrix)"]
    Q --> Mono["📉 Monotonic Deque\n(sliding window max, subarray sum)"]
    Q --> Design["🎡 Queue Design\n(circular buffer, two-stack queue, priority queue)"]
    BFS --> B1["Level Order Traversal"]
    BFS --> B2["Multi-source BFS"]
    BFS --> B3["Matrix Shortest Path"]
    Mono --> M1["Sliding Window Maximum O(n)"]
    Mono --> M2["Shortest Subarray with Sum >= k"]
    Design --> D1["Circular Queue"]
    Design --> D2["Queue using Two Stacks"]
    Design --> D3["Priority Queue Patterns"]
```

---

## Pages in this topic

| # | Page | Key idea |
|---|------|----------|
| 1 | [BFS Pattern](./01-bfs-pattern.md) | Use a queue to explore nodes level by level |
| 2 | [Monotonic Deque](./02-monotonic-deque.md) | Maintain a decreasing/increasing deque for O(n) window queries |
| 3 | [Queue Design](./03-design.md) | Build circular queues, two-stack queues, and use priority queues |

---

## Complexity at a glance

| Operation | Array queue `shift()` | Head-index queue | Circular queue | Deque |
|---|---|---|---|---|
| Enqueue | O(1) | O(1) | O(1) | O(1) |
| Dequeue | **O(n)** | O(1) | O(1) | O(1) |
| Peek front | O(1) | O(1) | O(1) | O(1) |

---

## JavaScript notes

> **`array.shift()` is O(n)** — for every dequeue the engine shifts all remaining elements one slot left. For a real queue, use **two stacks** or a **head-index pointer** instead of shifting. Both give amortised O(1) dequeue.

---

**Start:** [BFS Pattern →](./01-bfs-pattern.md)
