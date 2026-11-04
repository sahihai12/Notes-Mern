---
id: graph-advanced
title: Advanced Graph
sidebar_label: 7. Advanced Graph
---

# 🧠 Advanced Graph

> **Definition:** Advanced graph techniques tackle specialised structural properties — checking if a graph is **bipartite** (2-colorable), finding **Euler paths/circuits**, computing **maximum flow** through a network, and **graph coloring** for resource allocation.

**Real-world analogy:** Bipartite check — can students and classes be matched without conflict? Network flow — how much water can flow through pipes from a source to a sink given capacity constraints?

---

## How it works

**Bipartite Check (2-coloring, BFS)**
1. Assign colour 0 to the source; enqueue it.
2. For each dequeued node, assign the opposite colour to each uncoloured neighbour.
3. If a neighbour already has the same colour → not bipartite.

**Euler Path / Circuit (Hierholzer)**
- **Euler circuit** exists iff all vertices have even degree (undirected) or equal in/out degree (directed).
- **Euler path** exists iff exactly 2 vertices have odd degree.
- Hierholzer: start DFS, push to result only when backtracking (no more edges).

**Network Flow — Edmonds-Karp (BFS-based Ford-Fulkerson)**
1. BFS on residual graph to find an augmenting path from source to sink.
2. Push flow equal to the bottleneck (minimum capacity on path).
3. Update residual capacities; repeat until no augmenting path.
4. Max-flow = total pushed; min-cut follows by reachable vertices in final residual graph.

---

## Visual flow

```mermaid
flowchart LR
    A((L1)) --- C((R1))
    A --- D((R2))
    B((L2)) --- D
    B --- E((R3))
```

Bipartite: Left `{L1, L2}` coloured 0; Right `{R1, R2, R3}` coloured 1 — valid 2-colouring ✅

---

## Easy JavaScript code

```js
// Bipartite check — BFS 2-coloring
function isBipartite(graph) {
  // graph: number[][] adjacency list (array of arrays)
  const n = graph.length;
  const color = new Array(n).fill(-1); // -1 = uncoloured

  for (let start = 0; start < n; start++) {
    if (color[start] !== -1) continue; // already processed

    const queue = [start];
    let head = 0;
    color[start] = 0;

    while (head < queue.length) {
      const node = queue[head++];
      for (const nb of graph[node]) {
        if (color[nb] === -1) {
          color[nb] = 1 - color[node]; // flip colour
          queue.push(nb);
        } else if (color[nb] === color[node]) {
          return false; // same colour on both ends of an edge
        }
      }
    }
  }
  return true;
}

// Example: 4 nodes, edges form a square (bipartite)
console.log(isBipartite([[1,3],[0,2],[1,3],[0,2]])); // true

// Example: odd cycle (triangle)
console.log(isBipartite([[1,2],[0,2],[0,1]]));        // false

// Euler circuit existence check (undirected)
function hasEulerCircuit(n, adj) {
  // All vertices must have even degree
  for (let i = 0; i < n; i++) {
    if (adj[i].length % 2 !== 0) return false;
  }
  return true;
}

// Greedy graph coloring (approx — not always optimal)
function greedyColoring(n, edges) {
  const graph = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) { graph[u].push(v); graph[v].push(u); }
  const colors = new Array(n).fill(-1);
  colors[0] = 0;
  for (let u = 1; u < n; u++) {
    const forbidden = new Set(graph[u].filter(v => colors[v] !== -1).map(v => colors[v]));
    let c = 0;
    while (forbidden.has(c)) c++;
    colors[u] = c;
  }
  return colors;
}

console.log(greedyColoring(4, [[0,1],[1,2],[2,3],[3,0]])); // [0,1,0,1]
```

---

## Dry run — Bipartite BFS on square `0-1-2-3-0`

| Step | Node | Colour assigned | Neighbours coloured |
|---|---|---|---|
| start | 0 | 0 | — |
| 1 | 1 | 1 | from 0 |
| 2 | 3 | 1 | from 0 |
| 3 | 2 | 0 | from 1 |
| check | 3→2 | 0 ≠ 1 ✅ | no conflict |

Result: bipartite ✅

---

## Complexity

| Algorithm | Time | Space | Notes |
|---|---|---|---|
| Bipartite BFS | O(V+E) | O(V) | Also works with DFS |
| Hierholzer Euler | O(E) | O(E) | Path reconstruction |
| Edmonds-Karp max flow | `O(V · E^2)` | O(V+E) | BFS-based |
| Greedy coloring | O(V+E) | O(V) | Not always optimal |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Is Graph Bipartite? | BFS 2-coloring | Medium |
| Possible Bipartition | BFS 2-color on people graph | Medium |
| Reconstruct Itinerary | Euler path (Hierholzer) DFS | Hard |
| Maximum Flow (generic) | Edmonds-Karp | Hard |
| Minimum Cut | Max-flow min-cut theorem | Hard |
| Network Flow — Bipartite Matching | Max flow on bipartite graph | Hard |
| Graph Valid Tree | Connected + V-1 edges | Medium |

---

## When to use / avoid

- ✅ Bipartite check: conflict-free matching problems (job assignments, exam scheduling).
- ✅ Euler path: problems where every edge must be visited exactly once (route planning, Chinese Postman).
- ✅ Max flow: capacity allocation, matching, and min-cut problems.
- ❌ Greedy coloring does not guarantee the chromatic number — it is an approximation.
- ❌ Hierholzer requires all vertices to have even degree for a circuit; odd-degree vertices need special handling for paths.
