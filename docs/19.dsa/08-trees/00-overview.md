---
id: trees-overview
title: Trees — Overview
sidebar_label: 0. Overview
---

# 🌳 Trees — Overview

> **Trees** are hierarchical, recursive data structures made of **nodes** connected by edges, with no cycles. Each tree has a single **root**; every other node has exactly one parent. They model file systems, DOM trees, org charts, and decision processes.

---

## Patterns in this topic

```mermaid
flowchart TD
    Trees["🌳 Trees"] --> Traversal["🌲 Traversal & Properties\n(DFS / BFS)"]
    Trees --> Views["👁️ Views & Paths\n(LCA, max path sum)"]
    Trees --> BST["🔎 Binary Search Tree\n(insert / delete / validate)"]
    Trees --> Balanced["⚖️ Balanced BST\n(AVL / Red-Black)"]
    Trees --> Segment["📊 Segment Tree\n(range query / lazy propagation)"]
    Trees --> Fenwick["🌿 Fenwick Tree / BIT\n(prefix sums)"]
    Trees --> Trie["🔤 Trie\n(prefix search / XOR)"]
    Trees --> Sparse["⚡ Sparse Table\n(O(1) RMQ)"]
```

---

## Pages in this topic

| # | Page | What you will learn |
|---|------|---------------------|
| 1 | [Binary Tree — Traversal & Properties](./01-binary-tree-traversal.md) | Inorder, preorder, postorder, BFS, Morris traversal, height, diameter |
| 2 | [Binary Tree — Views & Paths](./02-binary-tree-views-paths.md) | Left/right/top/bottom views, LCA, max path sum, serialize/deserialize |
| 3 | [Binary Search Tree](./03-bst.md) | Insert, delete, search, validate, floor/ceil, kth smallest |
| 4 | [Balanced BST (AVL & Red-Black)](./04-balanced-bst.md) | AVL rotations, balance factor, Red-Black invariants |
| 5 | [Segment Tree](./05-segment-tree.md) | Build, point update, range query, lazy propagation |
| 6 | [Fenwick Tree (BIT)](./06-fenwick-tree.md) | Prefix sums, count inversions, 2D BIT |
| 7 | [Trie (Prefix Tree)](./07-trie.md) | Insert/search/startsWith, autocomplete, max XOR |
| 8 | [Sparse Table](./08-sparse-table.md) | Build, O(1) RMQ, LCA via Euler tour |

---

## JavaScript notes

> Recursion is natural here, but deep or skewed trees can blow the call stack — know the **iterative (stack)** form too.
>
> Nodes throughout this section use the plain object shape `{ val, left, right }` so no class boilerplate is needed to run examples in the browser console.

---

**Start:** [Traversal & Properties →](./01-binary-tree-traversal.md)
