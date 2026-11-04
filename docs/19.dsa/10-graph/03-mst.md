---
id: graph-mst
title: Minimum Spanning Tree
sidebar_label: 3. Minimum Spanning Tree
---

# 🌉 Minimum Spanning Tree

> **Definition:** A Minimum Spanning Tree (MST) is a subset of edges in a connected, undirected, weighted graph that connects all vertices with the **minimum total edge weight** and contains no cycle. It always has exactly V-1 edges for V vertices.

**Real-world analogy:** A cable company connecting every house in a city at the lowest possible wiring cost. No loops needed — just the cheapest tree that reaches everyone.

---

## How it works

**Kruskal's Algorithm**
1. Sort all edges by weight ascending.
2. For each edge `(u, v, w)`, if `u` and `v` are in different components, add it to the MST.
3. Use **Disjoint Set Union (DSU)** to check and merge components in near-O(1).
4. Stop when V-1 edges are added.

**Prim's Algorithm**
1. Start from any vertex; push its edges onto a min-heap.
2. Pop the cheapest edge whose other end is unvisited.
3. Add that edge to MST; push the new vertex's edges onto the heap.
4. Repeat until all vertices are included.

---

## Visual flow

```mermaid
flowchart LR
    A((A)) -- "1" --- B((B))
    A -- "4" --- C((C))
    B -- "2" --- C
    B -- "5" --- D((D))
    C -- "3" --- D
```

Kruskal picks: A-B(1), B-C(2), C-D(3) → total cost 6

---

## Easy JavaScript code

```js
// Kruskal with Union-Find (DSU)
function find(parent, x) {
  if (parent[x] !== x) parent[x] = find(parent, parent[x]); // path compression
  return parent[x];
}

function union(parent, rank, x, y) {
  const px = find(parent, x);
  const py = find(parent, y);
  if (px === py) return false; // already connected
  // union by rank
  if (rank[px] < rank[py]) parent[px] = py;
  else if (rank[px] > rank[py]) parent[py] = px;
  else { parent[py] = px; rank[px]++; }
  return true;
}

function kruskalMST(n, edges) {
  // edges: [[weight, u, v], ...]
  edges.sort((a, b) => a[0] - b[0]); // sort by weight
  const parent = Array.from({ length: n }, (_, i) => i);
  const rank = new Array(n).fill(0);
  let totalCost = 0;
  const mst = [];

  for (const [w, u, v] of edges) {
    if (union(parent, rank, u, v)) {
      mst.push([u, v, w]);
      totalCost += w;
      if (mst.length === n - 1) break; // MST complete
    }
  }
  return { mst, totalCost };
}

const edges = [[1,0,1],[4,0,2],[2,1,2],[5,1,3],[3,2,3]];
console.log(kruskalMST(4, edges));
// { mst: [[0,1,1],[1,2,2],[2,3,3]], totalCost: 6 }
```

---

## Dry run — Kruskal on 4 nodes

| Edge | Weight | Same component? | Include? | Total |
|---|---|---|---|---|
| A-B | 1 | No → merge | ✅ | 1 |
| B-C | 2 | No → merge | ✅ | 3 |
| C-D | 3 | No → merge | ✅ | 6 |
| A-C | 4 | Yes (A-B-C) | ❌ skip | 6 |

MST cost = **6** ✅

---

## Complexity

| Algorithm | Time | Space | Notes |
|---|---|---|---|
| Kruskal | `O(E log E)` | O(V) | Dominated by edge sort |
| Prim (binary heap) | `O(E log V)` | O(V) | Better for dense graphs |
| Prim (Fibonacci heap) | `O(E + V log V)` | O(V) | Theoretical best |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Min Cost to Connect All Points | Kruskal / Prim on point grid | Medium |
| Connecting Cities With Minimum Cost | Kruskal with DSU | Medium |
| Optimize Water Distribution in a Village | MST with virtual node | Hard |
| Remove Max Number of Edges to Keep Graph Fully Traversable | Dual DSU (Kruskal variant) | Hard |
| Find Critical and Pseudo-Critical Edges in MST | Kruskal + edge role check | Hard |

---

## When to use / avoid

- ✅ Use Kruskal when edges are pre-listed and E is not too large — easy to implement.
- ✅ Use Prim when the graph is dense (E close to `V^2`) — heap-based Prim is efficient.
- ❌ MST gives minimum cost to connect all; it does NOT give shortest paths between pairs — use Dijkstra for that.
- ❌ MST only applies to undirected connected graphs.

**Next:** [Topological Sort →](./04-topological-sort.md)
