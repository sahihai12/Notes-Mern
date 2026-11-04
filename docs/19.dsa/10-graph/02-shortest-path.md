---
id: graph-shortest-path
title: Shortest Path
sidebar_label: 2. Shortest Path
---

# 🛣️ Shortest Path

> **Definition:** Find the minimum-cost path between vertices in a weighted graph. The right algorithm depends on whether weights are non-negative, can be negative, or whether you need all-pairs distances.

**Real-world analogy:** A GPS app finding the fastest route. Road lengths are edge weights; intersections are vertices. Dijkstra is the engine under most GPS routing.

---

## How it works

**Dijkstra** (non-negative weights)
1. Push `(0, source)` onto a min-heap.
2. Pop the smallest-distance node.
3. For each neighbour, if `dist[node] + weight < dist[neighbour]`, relax and push.
4. Repeat until the heap is empty.

**Bellman-Ford** (handles negative weights)
1. Initialise all distances to infinity; `dist[source] = 0`.
2. Repeat V-1 times: relax every edge.
3. One more pass — if any distance decreases, a negative cycle exists.

---

## Visual flow

```mermaid
flowchart LR
    A((A)) -- "4" --> B((B))
    A -- "2" --> C((C))
    C -- "1" --> B
    B -- "3" --> D((D))
    C -- "5" --> D
```

Dijkstra from A: `A=0, C=2, B=3, D=6`

---

## Easy JavaScript code

```js
// Dijkstra with a min-heap (manual binary heap via sorted array for clarity)
// graph: Map<node, Array<[neighbour, weight]>>
function dijkstra(graph, source) {
  const dist = new Map();
  for (const node of graph.keys()) dist.set(node, Infinity);
  dist.set(source, 0);

  // [distance, node] — sort ascending by distance each time we push
  const heap = [[0, source]];

  while (heap.length) {
    heap.sort((a, b) => a[0] - b[0]);          // O(n log n) — use a real heap in prod
    const [d, u] = heap.shift();

    if (d > dist.get(u)) continue;             // stale entry, skip

    for (const [v, w] of (graph.get(u) || [])) {
      const nd = d + w;
      if (nd < dist.get(v)) {
        dist.set(v, nd);
        heap.push([nd, v]);
      }
    }
  }
  return dist;
}

const g = new Map([
  ['A', [['B', 4], ['C', 2]]],
  ['B', [['D', 3]]],
  ['C', [['B', 1], ['D', 5]]],
  ['D', []],
]);

console.log(dijkstra(g, 'A'));
// Map { A => 0, B => 3, C => 2, D => 6 }
```

---

## Dry run — Dijkstra from A

| Iteration | Pop | Relax edges | dist update |
|---|---|---|---|
| 1 | (0, A) | A→B=4, A→C=2 | B=4, C=2 |
| 2 | (2, C) | C→B=3, C→D=7 | B=3, D=7 |
| 3 | (3, B) | B→D=6 | D=6 |
| 4 | (6, D) | none | done ✅ |

---

## Complexity

| Algorithm | Time | Space | Handles negatives? |
|---|---|---|---|
| Dijkstra (binary heap) | `O((V+E) log V)` | O(V) | ❌ No |
| Bellman-Ford | O(VE) | O(V) | ✅ Yes |
| Floyd-Warshall | `O(V^3)` | `O(V^2)` | ✅ Yes (all pairs) |
| Johnson's | `O(VE + V^2 log V)` | `O(V^2)` | ✅ Yes (all pairs) |
| A-star | `O((V+E) log V)` | O(V) | ❌ (heuristic guided) |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Network Delay Time | Dijkstra single source | Medium |
| Cheapest Flights Within K Stops | Bellman-Ford (K relaxations) | Medium |
| Path With Minimum Effort | Dijkstra on grid | Medium |
| Find the City With the Smallest Number of Neighbors | Floyd-Warshall | Medium |
| Swim in Rising Water | Dijkstra / binary search | Hard |
| Minimum Cost to Reach Destination | Dijkstra with state | Hard |
| Shortest Path in a Grid with Obstacles Elimination | BFS with state | Hard |

---

## When to use / avoid

- ✅ Dijkstra: non-negative weights, single source — the default for road/network routing.
- ✅ Bellman-Ford: negative weights or detecting negative cycles.
- ✅ Floyd-Warshall: small dense graphs needing all-pairs distances (`V ≤ 400`).
- ❌ Dijkstra with negative edges — it will give wrong answers.
- ❌ Floyd-Warshall on large sparse graphs — cubic time is too slow.

**Next:** [Minimum Spanning Tree →](./03-mst.md)
