---
id: advds-heavy-light-decomposition
title: Heavy-Light Decomposition
sidebar_label: 2. Heavy-Light Decomposition
---

# 🌲 Heavy-Light Decomposition

> **Definition:** Heavy-Light Decomposition (HLD) partitions a rooted tree into a set of vertical chains so that any root-to-leaf path crosses at most `O(log n)` chains. Each chain is laid out on a contiguous segment of a flat array, allowing a segment tree (or BIT) to answer path queries in `O(log^2 n)`.

**Real-world analogy:** Think of a company org-chart. HLD finds the "main spine" of each department subtree and lines those spines up on a single timeline. To query the path from any employee to the CEO, you hop along at most `log n` spines, running a fast range query on each.

---

## How it works

1. **First DFS** — compute `subtree_size[v]` for every node `v`.
2. **Mark heavy edges** — for each node, the child with the largest subtree is the *heavy child*; the edge to it is a *heavy edge*. All other edges are *light edges*.
3. **Chains** — following heavy edges top-down forms maximal chains. A node with no heavy child starts a new chain of length 1.
4. **Flatten** — assign each node a position `pos[v]` in a flat array via a second DFS that follows heavy edges first. Nodes on the same chain occupy a contiguous range.
5. **Segment tree** — build a segment tree over the flat array.
6. **Path query `u → v`** — while `u` and `v` are on different chains, query the top of the deeper chain up to its current node, then jump to the parent of the chain top. Repeat until same chain, then query the remaining segment.

Key insight: each light-edge jump at least **doubles** the subtree size, so there are at most `O(log n)` light-edge jumps per path.

---

## Visual flow

```mermaid
flowchart TD
    A["Rooted tree"] --> B["DFS 1: compute subtree sizes"]
    B --> C["Mark heavy child per node\n(largest subtree)"]
    C --> D["DFS 2: flatten chains\ninto contiguous positions"]
    D --> E["Build segment tree over flat array"]
    E --> F{"Path query u to v?"}
    F -->|"Same chain"| G["Single range query on segment tree"]
    F -->|"Different chains"| H["Query deeper chain's top segment\nJump to parent of chain top\nRepeat"]
    H --> F
    G --> I["Combine results — O(log^2 n) total"]
```

---

## Easy JavaScript code

```js
// Heavy-Light Decomposition — structural sketch
// Full implementation pairs this with a segment tree.
// Here we show the decomposition phase clearly.

function hld(n, adj, root = 0) {
  const parent   = new Int32Array(n).fill(-1);
  const depth    = new Int32Array(n);
  const subsize  = new Int32Array(n).fill(1);
  const heavy    = new Int32Array(n).fill(-1); // heavy child
  const head     = new Int32Array(n);          // chain head
  const pos      = new Int32Array(n);          // flat array position

  // DFS 1: sizes and parents
  const order = [];
  const stack = [root];
  const visited = new Uint8Array(n);
  while (stack.length) {
    const v = stack.pop();
    if (visited[v]) {
      // post-order: accumulate subtree sizes
      if (parent[v] !== -1) {
        subsize[parent[v]] += subsize[v];
        if (heavy[parent[v]] === -1 || subsize[v] > subsize[heavy[parent[v]]]) {
          heavy[parent[v]] = v;              // mark heavy child
        }
      }
      continue;
    }
    visited[v] = 1;
    stack.push(v);   // push again for post-order
    order.push(v);
    for (const u of adj[v]) {
      if (u !== parent[v]) {
        parent[u] = v;
        depth[u] = depth[v] + 1;
        stack.push(u);
      }
    }
  }

  // DFS 2: assign positions, following heavy edge first
  let cur = 0;
  const dfsStack = [[root, root]]; // [node, chainHead]
  while (dfsStack.length) {
    const [v, h] = dfsStack.pop();
    head[v] = h;
    pos[v] = cur++;
    // push light children first so heavy child is processed first (LIFO)
    for (const u of adj[v]) {
      if (u !== parent[v] && u !== heavy[v]) {
        dfsStack.push([u, u]);   // light edge => new chain
      }
    }
    if (heavy[v] !== -1) {
      dfsStack.push([heavy[v], h]); // heavy edge => same chain
    }
  }

  return { pos, head, parent, depth };
}

// Path query using the decomposition (pseudocode-style, pairs with segTree):
function pathQuery(u, v, { pos, head, parent, depth }, segTree) {
  let result = 0; // or identity for your operation
  while (head[u] !== head[v]) {
    if (depth[head[u]] < depth[head[v]]) [u, v] = [v, u]; // ensure u is deeper
    result += segTree.query(pos[head[u]], pos[u]);         // query chain segment
    u = parent[head[u]];                                   // jump to parent of chain top
  }
  if (depth[u] > depth[v]) [u, v] = [v, u];
  result += segTree.query(pos[u], pos[v]);                 // same chain, final segment
  return result;
}

console.log("HLD structure built — pair with a segment tree for O(log^2 n) path queries.");
```

---

## Complexity

| Operation | Time | Space | Notes |
|---|---|---|---|
| Build HLD | `O(n)` | `O(n)` | Two DFS passes |
| Segment tree build | `O(n)` | `O(n)` | Over flat array |
| Path query | `O(log^2 n)` | — | `O(log n)` chains x `O(log n)` seg tree |
| Path update | `O(log^2 n)` | — | Same chain-jumping logic |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Sum of values on a tree path | HLD + segment tree range sum | Medium |
| Maximum edge weight on a path | HLD + segment tree range max | Medium |
| Update all values on a path | HLD + lazy segment tree | Hard |
| LCA using HLD | Use chain heads and depth | Medium |
| Path query on weighted edges | Map edge weight to the deeper node | Hard |
| Subtree sum queries | Single contiguous range in flat array | Medium |

---

## When to use / avoid

- Use when you need to answer **path queries on a tree** (sum, max, min, updates) and need `O(log^2 n)` per query.
- HLD is the standard competitive-programming answer for tree-path problems when `n` is up to `~10^5`.
- Avoid for simple LCA problems — binary lifting alone (`O(log n)`) is sufficient and simpler.
- Avoid when the tree is highly dynamic (edges added/removed) — HLD requires a static tree.

**Next:** [Centroid Decomposition →](./03-centroid-decomposition.md)
