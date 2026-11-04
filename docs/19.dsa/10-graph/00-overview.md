---
id: graph-overview
title: Graph — Overview
sidebar_label: 0. Overview
---

# 🕸️ Graph — Overview

> **Definition:** A graph is a collection of **vertices** (nodes) connected by **edges**. Edges can be directed or undirected, weighted or unweighted. Graphs model any pairwise relationship — networks, maps, dependencies, and more.

---

## Patterns in this topic

```mermaid
flowchart LR
    G["🕸️ Graph"] --> T["🧭 Traversal\nDFS & BFS"]
    G --> S["🛣️ Shortest Path\nDijkstra · Bellman-Ford"]
    G --> M["🌉 MST\nKruskal · Prim"]
    G --> O["🔢 Topological Sort\nKahn · DFS"]
    G --> C["🔗 Connectivity\nComponents · Bridges · SCC"]
    G --> D["🔁 Cycle Detection\nUndirected · Directed"]
    G --> A["🧠 Advanced\nBipartite · Flow · Euler"]
```

---

## Patterns at a glance

| # | Pattern | Key Algorithm | Typical Problem |
|---|---|---|---|
| 1 | [Traversal (DFS & BFS)](./01-traversal.md) | DFS / BFS | Reachability, shortest hops |
| 2 | [Shortest Path](./02-shortest-path.md) | Dijkstra, Bellman-Ford | Weighted shortest routes |
| 3 | [Minimum Spanning Tree](./03-mst.md) | Kruskal, Prim | Min cost to connect all nodes |
| 4 | [Topological Sort](./04-topological-sort.md) | Kahn's (BFS in-degree) | Task scheduling, course order |
| 5 | [Connectivity](./05-connectivity.md) | DSU, Tarjan | Islands, bridges, SCCs |
| 6 | [Cycle Detection](./06-cycle-detection.md) | DFS coloring | Detect deadlocks |
| 7 | [Advanced Graph](./07-advanced.md) | 2-color, Edmonds-Karp | Bipartite, max flow, Euler |

---

## JavaScript notes

> Represent as an adjacency list — `Map<node, number[]>`. BFS with a head-index queue; DFS recursively or with a stack.

```js
// Build an undirected adjacency list
const graph = new Map();
function addEdge(u, v) {
  if (!graph.has(u)) graph.set(u, []);
  if (!graph.has(v)) graph.set(v, []);
  graph.get(u).push(v);
  graph.get(v).push(u);
}
addEdge(0, 1); addEdge(0, 2); addEdge(1, 3);
console.log(graph); // Map { 0 => [1,2], 1 => [0,3], 2 => [0], 3 => [1] }
```

---

**Start:** [Traversal →](./01-traversal.md)
