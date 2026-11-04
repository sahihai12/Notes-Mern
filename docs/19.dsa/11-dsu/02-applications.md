---
id: dsu-applications
title: DSU Applications
sidebar_label: 2. Applications
---

# 🔌 Applications

> **Definition:** DSU shines wherever you need to group elements, detect merging cycles, or build minimum spanning trees. The common thread: iterate over edges (or relationships), call `union`, then query connectivity or count remaining components.

**Real-world analogy:** A social network clustering friend groups. Every "A and B are friends" is a `union`. "Are A and C in the same friend circle?" is a `find`. At the end, counting distinct roots tells you how many isolated groups exist.

---

## How it works

1. Build a `DSU(n)` — one slot per node (or unique element).
2. Iterate over every edge / relationship and call `union(u, v)`.
3. For **cycle detection**: if `find(u) === find(v)` *before* calling `union`, the edge `(u, v)` creates a cycle.
4. For **connected components**: count how many nodes satisfy `find(i) === i` (i.e. are their own root).
5. For **Kruskal's MST**: sort edges by weight; greedily add an edge only when `union` returns `true` (the two endpoints were in different trees).
6. For **accounts merge**: map each email to an index; union all emails under the same account; group by root.

---

## Visual flow

```mermaid
flowchart TD
    Start["Edges or relationships list"] --> Loop["For each edge u-v"]
    Loop --> Check{"find(u) === find(v) ?"}
    Check -->|"Yes — cycle detected"| CycleOut["Report cycle or skip edge"]
    Check -->|"No — safe to merge"| DoUnion["union(u, v)"]
    DoUnion --> MST{"Building MST ?"}
    MST -->|"Yes"| AddEdge["Add edge to MST result"]
    MST -->|"No"| Loop
    CycleOut --> Loop
    Loop --> Done["Count distinct roots\n= number of components"]
```

---

## Easy JavaScript code

```js
class DSU {
  constructor(n) {
    this.parent = Array.from({ length: n }, (_, i) => i);
    this.rank   = new Array(n).fill(0);
  }
  find(x) {
    if (this.parent[x] !== x) this.parent[x] = this.find(this.parent[x]);
    return this.parent[x];
  }
  union(x, y) {
    const rx = this.find(x), ry = this.find(y);
    if (rx === ry) return false;
    if (this.rank[rx] < this.rank[ry]) this.parent[rx] = ry;
    else if (this.rank[rx] > this.rank[ry]) this.parent[ry] = rx;
    else { this.parent[ry] = rx; this.rank[rx]++; }
    return true;
  }
}

// ── Application 1: Count connected components ──────────────────────────────
function countComponents(n, edges) {
  const dsu = new DSU(n);
  for (const [u, v] of edges) dsu.union(u, v);
  // count nodes that are their own root
  let components = 0;
  for (let i = 0; i < n; i++) if (dsu.find(i) === i) components++;
  return components;
}

console.log(countComponents(5, [[0,1],[1,2],[3,4]])); // 2

// ── Application 2: Detect cycle in undirected graph ────────────────────────
function hasCycle(n, edges) {
  const dsu = new DSU(n);
  for (const [u, v] of edges) {
    if (!dsu.union(u, v)) return true;  // union returned false → already same set → cycle
  }
  return false;
}

console.log(hasCycle(4, [[0,1],[1,2],[2,3],[3,0]])); // true  (0-1-2-3-0)
console.log(hasCycle(4, [[0,1],[1,2],[2,3]]));        // false (just a path)

// ── Application 3: Kruskal's MST (greedy + DSU) ────────────────────────────
function kruskalMST(n, edges) {
  // edges: [weight, u, v]  — sort ascending by weight
  edges.sort((a, b) => a[0] - b[0]);
  const dsu = new DSU(n);
  let totalWeight = 0;
  const mstEdges = [];
  for (const [w, u, v] of edges) {
    if (dsu.union(u, v)) {          // different components → safe to add
      mstEdges.push([u, v, w]);
      totalWeight += w;
    }
    if (mstEdges.length === n - 1) break; // MST complete
  }
  return { totalWeight, mstEdges };
}

const graph = [[1,0,1],[4,0,2],[3,1,2],[2,1,3],[5,2,4],[1,3,4]];
console.log(kruskalMST(5, graph));
// { totalWeight: 7, mstEdges: [[0,1,1],[1,3,2],[1,2,3],[3,4,1]] }
```

---

## Dry run — cycle detection on `[[0,1],[1,2],[2,0]]`

| Edge | `find(u)` | `find(v)` | Same root? | Action |
|---|---|---|---|---|
| `(0,1)` | 0 | 1 | No | `union` → parent[1]=0 |
| `(1,2)` | 0 | 2 | No | `union` → parent[2]=0 |
| `(2,0)` | 0 | 0 | **Yes** | **Cycle detected** |

---

## Complexity

| Scenario | Time | Notes |
|---|---|---|
| Build DSU from `E` edges | ~O(E) | Each `union`/`find` is ~O(1) |
| Count components | O(n) | One pass to count roots |
| Kruskal's MST | O(E log E) | Dominated by sorting edges |
| Accounts merge (`N` accounts, `M` total emails) | O(M α(M)) | DSU on emails |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| [Number of Connected Components (LC 323)](https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/) | Count distinct roots | Medium |
| [Graph Valid Tree (LC 261)](https://leetcode.com/problems/graph-valid-tree/) | Cycle detection + single component | Medium |
| [Redundant Connection (LC 684)](https://leetcode.com/problems/redundant-connection/) | Return the edge that creates a cycle | Medium |
| [Accounts Merge (LC 721)](https://leetcode.com/problems/accounts-merge/) | Union emails per account, group by root | Medium |
| [Min Cost to Connect All Points (LC 1584)](https://leetcode.com/problems/min-cost-to-connect-all-points/) | Kruskal's on Manhattan-distance edges | Medium |
| [Satisfiability of Equality Equations (LC 990)](https://leetcode.com/problems/satisfiability-of-equality-equations/) | Union `==` pairs, then check `!=` pairs | Medium |
| [Most Stones Removed (LC 947)](https://leetcode.com/problems/most-stones-removed-with-same-row-or-column/) | Union stones sharing row or column | Medium |

---

## When to use / avoid

- Use when the problem involves **grouping**, **merging**, or asking "are X and Y connected?" after a series of edge additions.
- Use for **Kruskal's MST** — it is the canonical application of DSU in graph algorithms.
- Avoid if you need to **remove edges** or **split components** — DSU only supports merging (not splitting) without rollback.
- Avoid for dense graphs where BFS/DFS on an adjacency list is clearer and equally fast.

**Next:** [Offline Algorithms →](./03-offline-algorithms.md)
