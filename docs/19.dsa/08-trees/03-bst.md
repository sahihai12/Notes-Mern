---
id: trees-bst
title: Binary Search Tree (BST)
sidebar_label: 3. Binary Search Tree
---

# 🔎 Binary Search Tree (BST)

import TreeViz from '@site/src/components/dsa-viz/TreeViz';

> **Definition:** A BST is a binary tree where every node satisfies the **BST property**: all values in the left subtree are strictly less than the node's value, and all values in the right subtree are strictly greater. This ordering makes search, insert, and delete run in `O(log n)` on a balanced tree.

**Real-world analogy:** A phone book — you open to the middle, decide if the name comes before or after, and recurse into the relevant half. You never need to scan every page.

---

## 🎬 Watch it work

<TreeViz demo="bstSearch" />

---

## How it works

1. **Search** — compare target with current node; go left if smaller, right if larger.
2. **Insert** — walk to the correct leaf position and attach a new node.
3. **Delete** — three cases: leaf (just remove), one child (splice out), two children (replace with inorder successor).
4. **Floor / Ceil** — track the last valid candidate as you walk left or right.
5. **Kth smallest** — inorder traversal; the k-th visited node is the answer.
6. **Validate BST** — pass `(min, max)` bounds down the recursion; reject if violated.
7. **Inorder successor / predecessor** — the leftmost node in the right subtree (successor).

---

## Visual flow

```mermaid
flowchart TD
    R["5"] --> L["3"]
    R --> Ri["7"]
    L --> LL["2"]
    L --> LR["4"]
    Ri --> RL["6"]
    Ri --> RR["8"]
    note["Inorder: 2 3 4 5 6 7 8 (sorted)"]
```

---

## Easy JavaScript code

```js
const node = (val, left = null, right = null) => ({ val, left, right });

// --- Insert ---
function insert(root, val) {
  if (!root) return node(val);          // found the right spot
  if (val < root.val) root.left  = insert(root.left,  val);
  else if (val > root.val) root.right = insert(root.right, val);
  return root; // val already exists — BST has no duplicates here
}

// --- Search ---
function search(root, val) {
  if (!root || root.val === val) return root; // found or not present
  return val < root.val
    ? search(root.left,  val)
    : search(root.right, val);
}

// --- Validate BST ---
function isValidBST(root, min = -Infinity, max = Infinity) {
  if (!root) return true;
  if (root.val <= min || root.val >= max) return false; // violates bound
  return isValidBST(root.left,  min, root.val) &&  // left must be < root
         isValidBST(root.right, root.val, max);    // right must be > root
}

// Build:  insert 5,3,7,2,4,6,8
let bst = null;
[5, 3, 7, 2, 4, 6, 8].forEach(v => { bst = insert(bst, v); });

console.log(search(bst, 4));         // { val: 4, left: null, right: null }
console.log(isValidBST(bst));        // true
console.log(isValidBST(node(5, node(6), null))); // false — 6 in left subtree
```

---

## Dry run — `search(bst, 6)`

| Step | Current node | Decision |
|---|---|---|
| 1 | 5 | 6 > 5 → go right |
| 2 | 7 | 6 < 7 → go left |
| 3 | 6 | 6 === 6 → **found** |

---

## Complexity

| Operation | Average (balanced) | Worst (skewed) |
|---|---|---|
| Search / Insert / Delete | `O(log n)` | `O(n)` |
| Validate BST | `O(n)` | `O(n)` |
| Kth smallest (inorder) | `O(h + k)` | `O(n)` |
| Floor / Ceil | `O(h)` | `O(n)` |
| Space (call stack) | `O(h)` | `O(n)` |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Search in a BST | Recursive compare and descend | Easy |
| Insert into a BST | Recurse to correct leaf | Medium |
| Delete Node in a BST | Three-case deletion, use successor | Medium |
| Validate Binary Search Tree | Bounds `(min, max)` down recursion | Medium |
| Kth Smallest Element in a BST | Inorder traversal count | Medium |
| Find Floor and Ceil in BST | Track candidate while walking | Medium |
| Recover Binary Search Tree | Morris inorder, find two swapped nodes | Hard |
| BST Iterator | Controlled inorder with explicit stack | Medium |
| Inorder Successor in BST | Go right then leftmost, or track candidate | Medium |

---

## When to use / avoid

- Use BST when you need **dynamic sorted order** — frequent inserts/deletes plus ordered queries.
- Prefer a **balanced BST** (AVL or Red-Black) for guaranteed `O(log n)`; a plain BST can degrade to `O(n)` on sorted input.
- Avoid BST when you only do lookups — a hash map is `O(1)` average.

**Next:** [Balanced BST (AVL & Red-Black) →](./04-balanced-bst.md)
