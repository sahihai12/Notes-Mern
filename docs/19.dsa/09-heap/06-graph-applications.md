---
id: heap-graph-applications
title: Graph Applications
sidebar_label: 6. Graph Applications
---

# 🗺️ Graph Applications

> **Definition:** Heap-based graph algorithms expand nodes greedily by cost. **Dijkstra's** finds the shortest path from a source to all vertices in **O((V + E) log V)**. **Prim's MST** grows a minimum spanning tree edge by edge in the same complexity. Both rely on a min-heap to always process the cheapest unvisited node next.

**Real-world analogy:** Planning a road trip with a GPS. The GPS always explores the cheapest next turn first — never an expensive detour — until it reaches the destination. That is Dijkstra. Prim is the same idea but for wiring up a set of cities with the least total cable.

---

## How it works

### Dijkstra's Shortest Path

1. Initialize `dist[src] = 0`, all others = `Infinity`. Push `(0, src)` into a min-heap.
2. Pop the node `u` with the smallest tentative distance.
3. If `dist[u]` was already finalized (visited), skip.
4. For each neighbor `v` with edge weight `w`: if `dist[u] + w < dist[v]`, update `dist[v]` and push `(dist[v], v)`.
5. Repeat until heap is empty.

### Prim's MST

1. Start from any node. Push all its edges `(weight, from, to)` into a min-heap.
2. Pop the cheapest edge. If `to` is already in the MST, skip.
3. Add `to` to the MST, record the edge. Push all edges of `to` into the heap.
4. Repeat until all vertices are in the MST.

---

## Visual flow

```mermaid
flowchart TD
    Init["dist source = 0\nPush 0 source into min-heap"] --> Loop{"Heap empty?"}
    Loop -->|No| Pop["Pop min-cost node u"]
    Pop --> Visited{"u already visited?"}
    Visited -->|Yes| Loop
    Visited -->|No| Mark["Mark u visited"]
    Mark --> Relax["For each neighbor v:\nif dist u + w lt dist v\n  update dist v\n  push to heap"]
    Relax --> Loop
    Loop -->|Yes| Done["dist array = shortest paths"]
```

---

## Easy JavaScript code

```js
// Dijkstra's shortest path on an adjacency list
// graph[u] = [[v, weight], ...]
function dijkstra(graph, src) {
  const n = graph.length;
  const dist = new Array(n).fill(Infinity);
  dist[src] = 0;

  const heap = new MinHeap(); // [cost, node]
  heap.push([0, src]);

  while (heap.size() > 0) {
    const [cost, u] = heap.pop();

    // stale entry — a better path to u was already processed
    if (cost > dist[u]) continue;

    for (const [v, w] of graph[u]) {
      if (dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w;
        heap.push([dist[v], v]);
      }
    }
  }

  return dist; // dist[i] = shortest distance from src to i
}

// MinHeap on first element of pair
class MinHeap {
  constructor() { this.h = []; }
  peek() { return this.h[0]; }
  size() { return this.h.length; }
  push(v) {
    this.h.push(v); let i = this.h.length - 1;
    while (i > 0) {
      const p = Math.floor((i-1)/2);
      if (this.h[p][0] <= this.h[i][0]) break;
      [this.h[p], this.h[i]] = [this.h[i], this.h[p]]; i = p;
    }
  }
  pop() {
    if (this.h.length === 1) return this.h.pop();
    const top = this.h[0]; this.h[0] = this.h.pop(); let i = 0;
    while (true) {
      let s=i, l=2*i+1, r=2*i+2;
      if (l < this.h.length && this.h[l][0] < this.h[s][0]) s = l;
      if (r < this.h.length && this.h[r][0] < this.h[s][0]) s = r;
      if (s === i) break;
      [this.h[s], this.h[i]] = [this.h[i], this.h[s]]; i = s;
    }
    return top;
  }
}

// Example: 4 nodes, edges as adjacency list
// 0 --(1)--> 1, 0 --(4)--> 2, 1 --(2)--> 2, 1 --(5)--> 3, 2 --(1)--> 3
const graph = [
  [[1, 1], [2, 4]],       // node 0
  [[2, 2], [3, 5]],       // node 1
  [[3, 1]],               // node 2
  []                      // node 3
];

console.log(dijkstra(graph, 0)); // [0, 1, 3, 4]
```

---

## Dry run — `dijkstra(graph, 0)`

| Step | Popped | dist updated | Heap |
|---|---|---|---|
| start | — | `[0,inf,inf,inf]` | `[(0,0)]` |
| 1 | `(0,0)` | dist[1]=1, dist[2]=4 | `[(1,1),(4,2)]` |
| 2 | `(1,1)` | dist[2]=3, dist[3]=6 | `[(3,2),(4,2),(6,3)]` |
| 3 | `(3,2)` | dist[3]=4 | `[(4,2),(6,3),(4,3)]` |
| 4 | `(4,2)` | stale — dist[2]=3, skip | `[(4,3),(6,3)]` |
| 5 | `(4,3)` | no neighbors | `[(6,3)]` |
| 6 | `(6,3)` | stale — dist[3]=4, skip | `[]` |

Result: `[0, 1, 3, 4]`

---

## Complexity

| Algorithm | Time | Space | Notes |
|---|---|---|---|
| Dijkstra (binary heap) | **O((V + E) log V)** | O(V + E) | No negative weights |
| Dijkstra (Fibonacci heap) | O(E + V log V) | O(V + E) | Theory only; hard to implement |
| Prim's MST (binary heap) | **O((V + E) log V)** | O(V + E) | Dense graphs prefer Kruskal |
| Bellman-Ford (no heap) | O(V * E) | O(V) | Handles negative weights |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Network Delay Time (LC 743) | Dijkstra from source node | Medium |
| Path with Minimum Effort (LC 1631) | Dijkstra on grid, cost = max diff | Medium |
| Swim in Rising Water (LC 778) | Dijkstra / binary search on grid | Hard |
| Min Cost to Connect All Points (LC 1584) | Prim MST on complete graph | Medium |
| Cheapest Flights Within K Stops (LC 787) | Modified Dijkstra with stop count | Medium |
| Find the City With the Smallest Number of Neighbors (LC 1334) | All-pairs Dijkstra or Floyd-Warshall | Medium |

---

## When to use / avoid

- Use Dijkstra when edge weights are **non-negative** and you need single-source shortest paths.
- Use Prim (or Kruskal) for **minimum spanning tree** — Prim is better on dense graphs (adjacency matrix), Kruskal on sparse.
- Avoid Dijkstra with **negative weights** — use Bellman-Ford (O(VE)) instead.
- Avoid Prim when the graph is a forest or the number of edges E `<<` V log V — sorting edges for Kruskal is simpler.
