---
id: graph-connectivity
title: Connectivity
sidebar_label: 5. Connectivity
---

# 🔗 Connectivity

> **Definition:** Connectivity analysis answers "which vertices can reach each other?" — counting connected components, finding bridges (edges whose removal splits the graph), articulation points (vertices whose removal splits it), and Strongly Connected Components (SCCs) in directed graphs.

**Real-world analogy:** A bridge in a city road network is a road that, if closed, disconnects two parts of the city. SCCs in a social network are groups where every person can reach every other person through follows.

---

## How it works

**Connected Components (undirected)**
- DFS or BFS from every unvisited node, incrementing a counter each time you start fresh.
- DSU (Union-Find) works too: union edges, count unique roots.

**Bridges — Tarjan's algorithm**
1. Track `disc[u]` (discovery time) and `low[u]` (earliest back-reachable time).
2. Edge `(u, v)` is a bridge if `low[v] > disc[u]` (no back edge from v's subtree to u or above).

**Strongly Connected Components — Kosaraju**
1. DFS on original graph; push finish order to a stack.
2. Transpose (reverse) the graph.
3. Pop from stack; DFS on transposed graph — each DFS tree is one SCC.

---

## Visual flow

```mermaid
flowchart LR
    A((0)) --- B((1))
    B --- C((2))
    A --- C
    D((3)) --- E((4))
```

Two components: `{0,1,2}` and `{3,4}`

---

## Easy JavaScript code

```js
// Count connected components + Tarjan SCC (directed)

// 1. Connected components — DFS
function countComponents(n, edges) {
  const graph = new Map();
  for (let i = 0; i < n; i++) graph.set(i, []);
  for (const [u, v] of edges) {
    graph.get(u).push(v);
    graph.get(v).push(u);
  }
  const visited = new Set();
  let count = 0;
  function dfs(node) {
    visited.add(node);
    for (const nb of graph.get(node)) {
      if (!visited.has(nb)) dfs(nb);
    }
  }
  for (let i = 0; i < n; i++) {
    if (!visited.has(i)) { dfs(i); count++; }
  }
  return count;
}

// 2. Tarjan SCC (directed graph)
function tarjanSCC(n, edges) {
  const graph = new Map();
  for (let i = 0; i < n; i++) graph.set(i, []);
  for (const [u, v] of edges) graph.get(u).push(v);

  const disc = new Array(n).fill(-1);
  const low  = new Array(n).fill(0);
  const onStack = new Array(n).fill(false);
  const stack = [];
  const sccs = [];
  let timer = 0;

  function dfs(u) {
    disc[u] = low[u] = timer++;
    stack.push(u); onStack[u] = true;
    for (const v of graph.get(u)) {
      if (disc[v] === -1) { dfs(v); low[u] = Math.min(low[u], low[v]); }
      else if (onStack[v]) low[u] = Math.min(low[u], disc[v]);
    }
    if (low[u] === disc[u]) { // root of SCC
      const scc = [];
      let w;
      do { w = stack.pop(); onStack[w] = false; scc.push(w); } while (w !== u);
      sccs.push(scc);
    }
  }
  for (let i = 0; i < n; i++) if (disc[i] === -1) dfs(i);
  return sccs;
}

console.log(countComponents(5, [[0,1],[1,2],[3,4]])); // 2
console.log(tarjanSCC(4, [[0,1],[1,2],[2,0],[1,3]])); // [[3],[0,2,1]] or similar
```

---

## Dry run — Component counting

| Node | Visited before? | Action | Count |
|---|---|---|---|
| 0 | No | DFS → marks 0,1,2 | 1 |
| 1 | Yes | skip | 1 |
| 2 | Yes | skip | 1 |
| 3 | No | DFS → marks 3,4 | 2 |
| 4 | Yes | skip | 2 ✅ |

---

## Complexity

| Algorithm | Time | Space | Use |
|---|---|---|---|
| DFS/BFS components | O(V+E) | O(V) | Undirected |
| DSU (union-find) | O(E · α(V)) | O(V) | Online / dynamic |
| Tarjan bridges | O(V+E) | O(V) | Find bridges |
| Kosaraju SCC | O(V+E) | O(V) | Two-pass DFS |
| Tarjan SCC | O(V+E) | O(V) | One-pass, stack |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Number of Connected Components in Undirected Graph | DFS / DSU | Easy |
| Number of Provinces | DFS on adjacency matrix | Medium |
| Critical Connections in a Network | Tarjan bridges | Hard |
| Strongly Connected Components | Kosaraju or Tarjan | Hard |
| Accounts Merge | DSU on emails | Medium |
| Redundant Connection | DSU cycle detection | Medium |
| Making a Large Island | DFS label + merge | Hard |

---

## When to use / avoid

- ✅ DSU for dynamic merging / online queries (union then find).
- ✅ Tarjan for bridges and articulation points in a single DFS pass.
- ✅ Kosaraju when you need SCCs and a transpose graph is easy to build.
- ❌ Bridges algorithm applies only to undirected graphs; for directed use SCC.
- ❌ DSU does not directly give SCC in directed graphs.

**Next:** [Cycle Detection →](./06-cycle-detection.md)
