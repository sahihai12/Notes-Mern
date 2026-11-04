---
id: dsu-offline-algorithms
title: DSU Offline Algorithms
sidebar_label: 3. Offline Algorithms
---

# ⏪ Offline Algorithms

> **Definition:** Offline algorithms read **all queries upfront**, reorder or batch them, then answer each in a single DFS/traversal pass. DSU is the engine that records ancestry and connectivity as the traversal progresses, letting us answer queries that would otherwise require repeated tree walks.

**Real-world analogy:** A postal sorting centre that holds all letters for the day, batches them by destination city, and then dispatches every batch on a single truck — far cheaper than sending one truck per letter.

---

## How it works

### Tarjan's Offline LCA (Lowest Common Ancestor)

1. Gather **all LCA queries** `(u, v)` upfront, indexed by node.
2. Run a DFS from the root. When you **enter** node `x`, create a DSU set `{x}`.
3. When you **finish** a child subtree, `union(child, x)` — the child's set is now absorbed into the parent.
4. When you **finish** node `x` (after all children), mark `x` as **visited**.
5. For every query `(x, v)` where `v` is already **visited**: `LCA(x, v) = find(v)`.
   - `find(v)` returns the highest ancestor of `v` that has been processed — which is exactly the LCA.

### Dynamic Connectivity (offline)

1. Collect all edge **insertions** and **deletions** with their time intervals.
2. Build a **segment tree over time**; insert each edge into all time-segments it spans.
3. Walk the segment tree with DSU and **rollback** (union by rank only — no path compression, so rank stays correct when rolled back via a stack).

---

## Visual flow

```mermaid
flowchart TD
    Queries["All queries loaded"] --> DFS["DFS from root"]
    DFS --> Enter["Enter node x\nDSU.makeSet(x)"]
    Enter --> Child["Recurse into each child c"]
    Child --> Union["union(c, x) after child DFS done"]
    Union --> Mark["Mark x as visited"]
    Mark --> QCheck{"Any query (x,v)\nwhere v is visited?"}
    QCheck -->|"Yes"| Ans["LCA = find(v)"]
    QCheck -->|"No"| NextNode["Continue DFS"]
    Ans --> NextNode
```

---

## Easy JavaScript code

```js
// ── Tarjan's Offline LCA ────────────────────────────────────────────────────

function tarjanLCA(root, tree, queries) {
  // tree: adjacency list  { node: [children] }
  // queries: array of [u, v] pairs

  const n = Object.keys(tree).length;
  const parent = {};  // DSU parent map
  const rank   = {};  // DSU rank map
  const visited = new Set();
  const answers = new Array(queries.length).fill(-1);

  // build query lookup: node -> list of { partner, queryIndex }
  const queryMap = {};
  for (let i = 0; i < queries.length; i++) {
    const [u, v] = queries[i];
    (queryMap[u] = queryMap[u] || []).push({ partner: v, idx: i });
    (queryMap[v] = queryMap[v] || []).push({ partner: u, idx: i });
  }

  // DSU helpers (no path compression — needed for rollback variants)
  function makeSet(x) { parent[x] = x; rank[x] = 0; }
  function find(x)    { return parent[x] === x ? x : find(parent[x]); }
  function union(x, y) {
    const rx = find(x), ry = find(y);
    if (rx === ry) return;
    if ((rank[rx] || 0) < (rank[ry] || 0)) parent[rx] = ry;
    else if ((rank[rx] || 0) > (rank[ry] || 0)) parent[ry] = rx;
    else { parent[ry] = rx; rank[rx] = (rank[rx] || 0) + 1; }
  }

  function dfs(node) {
    makeSet(node);

    for (const child of (tree[node] || [])) {
      dfs(child);
      union(child, node);   // after child subtree is done, merge up
      parent[find(node)] = node; // ensure node is the representative
    }

    visited.add(node);

    // answer all queries involving this node where the partner is already done
    for (const { partner, idx } of (queryMap[node] || [])) {
      if (visited.has(partner)) {
        answers[idx] = find(partner); // LCA = current ancestor of partner
      }
    }
  }

  dfs(root);
  return answers;
}

// Example tree (0-indexed, root = 0):
//       0
//      / \
//     1   2
//    / \
//   3   4
const tree = { 0: [1, 2], 1: [3, 4], 2: [], 3: [], 4: [] };
const queries = [[3, 4], [3, 2], [1, 2]];
console.log(tarjanLCA(0, tree, queries));
// LCA(3,4) = 1,  LCA(3,2) = 0,  LCA(1,2) = 0  →  [1, 0, 0]
```

---

## Dry run — `LCA(3, 4)` on the example tree

| DFS step | Action | `parent` state | `visited` |
|---|---|---|---|
| Enter 0 | makeSet(0) | `{0:0}` | `{}` |
| Enter 1 | makeSet(1) | `{0:0,1:1}` | `{}` |
| Enter 3 | makeSet(3), no children | `{...,3:3}` | `{3}` |
| Back at 1 | `union(3,1)` → parent[3]=1 | `{...,3:1}` | `{3}` |
| Enter 4 | makeSet(4), no children | `{...,4:4}` | `{3,4}` |
| Query `(4,3)` | `find(3)=1` → **LCA=1** | — | — |
| Back at 1 | `union(4,1)`, mark 1 visited | `{...,4:1}` | `{3,4,1}` |

---

## Complexity

| Algorithm | Time | Space | Notes |
|---|---|---|---|
| Tarjan Offline LCA | O((N + Q) α(N)) | O(N + Q) | N = nodes, Q = queries |
| Dynamic connectivity (offline) | O((N + Q) log Q) | O(N + Q) | Segment tree on time + DSU with rollback |
| Naive LCA (online, per query) | O(N) per query | O(N) | Use binary lifting for O(log N) online |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| [LCA of a Binary Tree (LC 236)](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/) | Online LCA — compare with Tarjan's offline approach | Medium |
| [LCA of a BST (LC 235)](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/) | BST property shortcut — simpler than offline LCA | Easy |
| [Critical Connections in a Network (LC 1192)](https://leetcode.com/problems/critical-connections-in-a-network/) | Tarjan bridge-finding (related DFS concept) | Hard |
| [Remove Max Number of Edges to Keep Graph Fully Traversable (LC 1579)](https://leetcode.com/problems/remove-max-number-of-edges-to-keep-graph-fully-traversable/) | Two DSUs (Alice + Bob) offline edge processing | Hard |
| [Checking Existence of Edge Length Limited Paths (LC 1697)](https://leetcode.com/problems/checking-existence-of-edge-length-limited-paths/) | Sort queries + edges offline, union as threshold rises | Hard |

---

## When to use / avoid

- Use Tarjan's offline LCA when you have **many LCA queries on a fixed tree** and can afford to read all queries before answering any — it beats online methods in total work.
- Use offline dynamic connectivity when edges have finite lifetimes and you need connectivity at each moment — the segment-tree-plus-rollback-DSU pattern is the standard tool.
- Avoid offline methods when queries arrive in a **streaming / online** fashion and you must answer each before seeing the next — switch to binary lifting (LCA) or link-cut trees (dynamic connectivity).
- Rollback DSU must use **union by rank only** (no path compression) so that rank values stay consistent when you undo a union from a stack.
