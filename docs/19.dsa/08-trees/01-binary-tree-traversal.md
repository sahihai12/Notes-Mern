---
id: trees-binary-tree-traversal
title: Binary Tree — Traversal & Properties
sidebar_label: 1. Traversal & Properties
---

# 🌲 Binary Tree — Traversal & Properties

import TreeViz from '@site/src/components/dsa-viz/TreeViz';

> **Definition:** A binary tree is a rooted tree where every node has **at most two children** (`left` and `right`). Traversal means visiting every node in a well-defined order — the order determines what problems you can solve.

**Real-world analogy:** Reading a book — you can read chapter-by-chapter (level order), or dive into each subsection before moving to the next chapter (depth-first). The order you pick changes what information you see first.

---

## 🎬 Watch it work

<TreeViz demo="inorder" />

---

## How it works

1. **Inorder (Left → Root → Right)** — produces sorted output on a BST.
2. **Preorder (Root → Left → Right)** — useful for copying or serialising a tree.
3. **Postorder (Left → Right → Root)** — useful for deleting a tree or evaluating expressions.
4. **Level order (BFS)** — visits nodes level by level using a queue; supports zigzag and reverse variants.
5. **Morris traversal** — inorder in `O(1)` space by threading right pointers temporarily.
6. **Height / diameter / balance** — computed in a single DFS post-order pass.

---

## Visual flow

```mermaid
flowchart TD
    A["Root (1)"] --> B["Left (2)"]
    A --> C["Right (3)"]
    B --> D["Left (4)"]
    B --> E["Right (5)"]
    note1["Inorder: 4 2 5 1 3"]
    note2["Preorder: 1 2 4 5 3"]
    note3["Postorder: 4 5 2 3 1"]
```

---

## Easy JavaScript code

```js
// Node shape used throughout this section
const node = (val, left = null, right = null) => ({ val, left, right });

// Build a small tree:  1 -> (2 -> 4,5), (3)
const tree = node(1, node(2, node(4), node(5)), node(3));

// --- Recursive DFS traversals ---
function inorder(root, result = []) {
  if (!root) return result;
  inorder(root.left, result);   // go left first
  result.push(root.val);        // visit root
  inorder(root.right, result);  // then right
  return result;
}

function preorder(root, result = []) {
  if (!root) return result;
  result.push(root.val);          // visit root first
  preorder(root.left, result);
  preorder(root.right, result);
  return result;
}

function postorder(root, result = []) {
  if (!root) return result;
  postorder(root.left, result);
  postorder(root.right, result);
  result.push(root.val);         // visit root last
  return result;
}

// --- Level order BFS using a queue ---
function levelOrder(root) {
  if (!root) return [];
  const queue = [root];
  const result = [];
  while (queue.length) {
    const size = queue.length;   // number of nodes on this level
    const level = [];
    for (let i = 0; i < size; i++) {
      const cur = queue.shift();
      level.push(cur.val);
      if (cur.left)  queue.push(cur.left);
      if (cur.right) queue.push(cur.right);
    }
    result.push(level);
  }
  return result;
}

console.log(inorder(tree));    // [4, 2, 5, 1, 3]
console.log(preorder(tree));   // [1, 2, 4, 5, 3]
console.log(postorder(tree));  // [4, 5, 2, 3, 1]
console.log(levelOrder(tree)); // [[1],[2,3],[4,5]]
```

---

## Dry run — `inorder` on `1 -> (2 -> 4,5), (3)`

| Call stack | Action | Result so far |
|---|---|---|
| `inorder(1)` | go left | |
| `inorder(2)` | go left | |
| `inorder(4)` | go left → null, push 4, go right → null | `[4]` |
| back at `inorder(2)` | push 2, go right | `[4, 2]` |
| `inorder(5)` | push 5 | `[4, 2, 5]` |
| back at `inorder(1)` | push 1, go right | `[4, 2, 5, 1]` |
| `inorder(3)` | push 3 | `[4, 2, 5, 1, 3]` |

---

## Complexity

| Operation | Time | Space |
|---|---|---|
| Inorder / Preorder / Postorder | `O(n)` | `O(h)` call stack (`h` = height) |
| Level order BFS | `O(n)` | `O(w)` queue (`w` = max width) |
| Morris traversal | `O(n)` | `O(1)` |
| Height / diameter | `O(n)` | `O(h)` |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Binary Tree Inorder Traversal | Recursive or iterative stack | Easy |
| Binary Tree Level Order Traversal | BFS with level grouping | Medium |
| Binary Tree Zigzag Level Order | BFS + alternate push direction | Medium |
| Diameter of Binary Tree | Post-order: left height + right height | Easy |
| Balanced Binary Tree | Post-order: return `-1` on imbalance | Easy |
| Symmetric Tree | Recursive mirror check | Easy |
| Count Complete Tree Nodes | Binary search on height | Medium |
| Binary Tree Right Side View | BFS, pick last node per level | Medium |
| Morris Inorder Traversal | Thread right pointers, `O(1)` space | Hard |

---

## When to use / avoid

- Use **inorder** when you need sorted output from a BST.
- Use **preorder** for tree serialisation or copying.
- Use **BFS (level order)** for shortest-path in unweighted trees or level-by-level processing.
- Avoid deep recursion on skewed trees (`n` deep) — switch to the iterative stack version.

**Next:** [Binary Tree — Views & Paths →](./02-binary-tree-views-paths.md)
