---
id: trees-binary-tree-views-paths
title: Binary Tree — Views & Paths
sidebar_label: 2. Views & Paths
---

# 👁️ Binary Tree — Views & Paths

> **Definition:** View and path problems ask you to extract a specific *projection* of the tree — the nodes visible from a particular angle — or to find a path (sequence of connected nodes) that satisfies some condition such as maximum sum.

**Real-world analogy:** A building photographed from the left, right, top, or front — only certain floors are visible depending on angle. The "max path sum" is like choosing the route through the building with the most windows.

---

## How it works

1. **Left / Right view** — BFS, pick the first / last node per level.
2. **Top view** — vertical-order BFS using a `(node, col)` queue; record the first node per column.
3. **Bottom view** — same as top view but overwrite, so the last node per column wins.
4. **Vertical order** — BFS with `(node, row, col)`; group by column, sort by row.
5. **Root-to-leaf paths** — DFS backtracking, collect path when `left == null` and `right == null`.
6. **Max path sum** — post-order DFS; at each node compute `left gain + val + right gain`; update global max.
7. **LCA (Lowest Common Ancestor)** — post-order DFS; node is LCA when both `p` and `q` are found in different subtrees.
8. **Serialize / Deserialize** — preorder DFS with `null` markers, reconstruct by consuming the sequence.

---

## Visual flow

```mermaid
flowchart TD
    R["1"] --> L["2"]
    R --> Ri["3"]
    L --> LL["4"]
    L --> LR["5"]
    Ri --> RL["6"]
    note["Right view: 1, 3, 6\nLeft view:  1, 2, 4\nMax path:   4-2-1-3-6 = 16"]
```

---

## Easy JavaScript code

```js
const node = (val, left = null, right = null) => ({ val, left, right });

// Tree:  1 -> (2 -> 4,5), (3 -> 6)
const tree = node(1, node(2, node(4), node(5)), node(3, node(6)));

// --- Lowest Common Ancestor (DFS post-order) ---
function lca(root, p, q) {
  if (!root || root.val === p || root.val === q) return root;
  const left  = lca(root.left,  p, q); // search left subtree
  const right = lca(root.right, p, q); // search right subtree
  // if both sides returned a result, current node is the LCA
  if (left && right) return root;
  return left || right;             // pass the found node upward
}

// --- Maximum Path Sum (any node to any node) ---
let globalMax = -Infinity;

function maxGain(root) {
  if (!root) return 0;
  // only take positive contributions from children
  const leftGain  = Math.max(maxGain(root.left),  0);
  const rightGain = Math.max(maxGain(root.right), 0);
  // price of the path passing through this node
  globalMax = Math.max(globalMax, root.val + leftGain + rightGain);
  // return max single-branch gain to parent
  return root.val + Math.max(leftGain, rightGain);
}

maxGain(tree);
console.log("LCA of 4 and 5:", lca(tree, 4, 5).val);  // 2
console.log("Max path sum:", globalMax);               // 16  (4-2-1-3-6)
```

---

## Dry run — LCA(4, 5)

| Call | Left result | Right result | Returns |
|---|---|---|---|
| `lca(1, 4, 5)` | `lca(2,4,5)` | `lca(3,4,5)` | both non-null → node 1? No — left=2 right=null |
| `lca(2, 4, 5)` | node 4 | node 5 | **both** non-null → return node 2 |
| `lca(3, 4, 5)` | null | null | null |

Final answer: node **2**.

---

## Complexity

| Operation | Time | Space |
|---|---|---|
| Left / Right view (BFS) | `O(n)` | `O(w)` |
| Top / Bottom view | `O(n log n)` | `O(n)` |
| Max path sum | `O(n)` | `O(h)` |
| LCA (DFS) | `O(n)` | `O(h)` |
| Serialize / Deserialize | `O(n)` | `O(n)` |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Binary Tree Right Side View | BFS, last node per level | Medium |
| Binary Tree Left Side View | BFS, first node per level | Easy |
| Top View of Binary Tree | Vertical BFS, first node per column | Medium |
| Bottom View of Binary Tree | Vertical BFS, last node per column | Medium |
| Path Sum II | DFS backtracking, collect all root-to-leaf paths | Medium |
| Binary Tree Maximum Path Sum | Post-order, track global max | Hard |
| Lowest Common Ancestor of BT | Post-order DFS, both-found check | Medium |
| Serialize and Deserialize BT | Preorder with null markers | Hard |
| Construct from Inorder + Preorder | Divide on root index | Medium |

---

## When to use / avoid

- Use **BFS with column tracking** for top/bottom/vertical views.
- Use **post-order DFS** for LCA and max path sum — you need child results before deciding at parent.
- Avoid building parent-pointer maps unless the problem requires multiple LCA queries.

**Next:** [Binary Search Tree →](./03-bst.md)
