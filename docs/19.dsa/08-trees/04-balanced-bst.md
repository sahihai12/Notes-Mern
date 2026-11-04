---
id: trees-balanced-bst
title: Balanced BST (AVL & Red-Black)
sidebar_label: 4. Balanced BST
---

# ⚖️ Balanced BST (AVL & Red-Black)

> **Definition:** A balanced BST automatically re-balances itself after insert or delete so the height stays `O(log n)`, guaranteeing `O(log n)` operations in the **worst case** — unlike a plain BST which degrades to `O(n)` on sorted input.

**Real-world analogy:** A self-organising filing cabinet — every time you add a folder, it repositions nearby folders so every drawer stays roughly equal depth. You never hunt through an entire drawer.

---

## How it works

### AVL Tree

1. Every node stores a **balance factor** = `height(left) - height(right)`.
2. A node is **unbalanced** if its factor falls outside `{-1, 0, 1}`.
3. Four rotation cases fix the imbalance after each insert/delete:
   - **LL** (left-left): single right rotation.
   - **RR** (right-right): single left rotation.
   - **LR** (left-right): left rotation on child, then right rotation on parent.
   - **RL** (right-left): right rotation on child, then left rotation on parent.
4. Rotations are `O(1)` pointer updates; height is recomputed bottom-up.

### Red-Black Tree (concept)

1. Each node is coloured **Red** or **Black**.
2. Root is always Black. Red nodes may not have Red children (no two reds in a row).
3. Every path from root to a null leaf has the same number of Black nodes.
4. On insert, fix violations with **recolour** or **rotations**. At most 2 rotations per insert.
5. Slightly less strict balance than AVL → fewer rotations on insert-heavy workloads (used by JS `Map`, Java `TreeMap`).

---

## Visual flow

```mermaid
flowchart TD
    I["Insert 30 into AVL\n(LL imbalance at 50)"] --> B["Detect: balance factor = 2"]
    B --> R["Right-rotate at 50"]
    R --> F["Balanced tree: 30 is new root of subtree"]
    F --> L["40 becomes right child of 30"]
    F --> Ri["50 becomes right child of 40"]
```

---

## Easy JavaScript code

```js
// AVL node factory
const avlNode = (val) => ({ val, left: null, right: null, height: 1 });

const height = (n) => (n ? n.height : 0);
const bf     = (n) => height(n.left) - height(n.right); // balance factor
const updateH = (n) => { n.height = 1 + Math.max(height(n.left), height(n.right)); };

// Right rotation (fixes LL imbalance)
function rotateRight(y) {
  const x  = y.left;
  const T2 = x.right;
  x.right = y;          // promote x
  y.left  = T2;         // rehang displaced subtree
  updateH(y);
  updateH(x);
  return x;             // x is the new root of this subtree
}

// Left rotation (fixes RR imbalance)
function rotateLeft(x) {
  const y  = x.right;
  const T2 = y.left;
  y.left  = x;
  x.right = T2;
  updateH(x);
  updateH(y);
  return y;
}

function avlInsert(root, val) {
  if (!root) return avlNode(val);
  if (val < root.val) root.left  = avlInsert(root.left,  val);
  else if (val > root.val) root.right = avlInsert(root.right, val);
  else return root; // duplicate

  updateH(root);
  const balance = bf(root);

  if (balance > 1 && val < root.left.val)   return rotateRight(root);       // LL
  if (balance < -1 && val > root.right.val) return rotateLeft(root);        // RR
  if (balance > 1 && val > root.left.val) { // LR
    root.left = rotateLeft(root.left);
    return rotateRight(root);
  }
  if (balance < -1 && val < root.right.val) { // RL
    root.right = rotateRight(root.right);
    return rotateLeft(root);
  }
  return root;
}

let avl = null;
[30, 20, 40, 10, 25, 35, 50].forEach(v => { avl = avlInsert(avl, v); });
console.log("AVL root:", avl.val);         // 30 (balanced)
console.log("AVL root height:", avl.height); // 3
```

---

## Dry run — inserting `[10, 20, 30]` (would skew plain BST)

| Step | Tree shape | BF at root | Action |
|---|---|---|---|
| Insert 10 | `10` | 0 | None |
| Insert 20 | `10 -> right=20` | -1 | None |
| Insert 30 | `10 -> right=20 -> right=30` | -2 (RR) | Left-rotate at 10 → `20` is new root |

Result: balanced tree `20 -> (10, 30)`.

---

## Complexity

| Operation | AVL | Red-Black |
|---|---|---|
| Insert | `O(log n)`, max 2 rotations | `O(log n)`, max 2 rotations |
| Delete | `O(log n)`, max `O(log n)` rotations | `O(log n)`, max 3 rotations |
| Search | `O(log n)` | `O(log n)` |
| Height guarantee | `1.44 log n` | `2 log n` |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Balanced Binary Tree (check) | Post-order, return height or -1 | Easy |
| Convert Sorted Array to BST | Mid-point as root, recursive | Easy |
| Convert Sorted List to BST | Slow-fast pointer to find mid | Medium |
| AVL Insert (implement) | Recursive insert + rotate on unbalance | Hard |
| Count of Smaller Numbers After Self | Balanced BST or BIT with coordinate compression | Hard |
| Design a data structure with O(log n) insert and median | Order-statistic tree concept | Hard |

---

## When to use / avoid

- Use **AVL** when the workload is read-heavy — stricter balance means faster lookups.
- Use **Red-Black** when the workload is write-heavy — fewer rotations per insert/delete.
- Avoid implementing from scratch in interviews unless asked — use language built-ins (`TreeMap` in Java, `SortedList` in Python) and explain the concept.

**Next:** [Segment Tree →](./05-segment-tree.md)
