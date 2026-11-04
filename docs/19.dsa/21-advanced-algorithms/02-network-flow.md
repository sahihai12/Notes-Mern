---
id: advalgo-network-flow
title: Network Flow
sidebar_label: 2. Network Flow
---

# 🌊 Network Flow

> **Definition:** Network flow algorithms find the maximum amount of "flow" that can be pushed from a source node `s` to a sink node `t` through a directed graph where each edge has a capacity. The max-flow equals the min-cut — the smallest total capacity of edges whose removal disconnects `s` from `t` (Max-Flow Min-Cut theorem).

**Real-world analogy:** Water pipes between a reservoir (source) and a city (sink). Each pipe has a maximum flow rate. Network flow tells you the maximum water the city can receive.

---

## How it works

1. **Ford-Fulkerson** — repeatedly find any augmenting path from `s` to `t` in the residual graph and push flow along it. Simple but can be slow with irrational capacities.
2. **Edmonds-Karp** — Ford-Fulkerson using BFS to always pick the *shortest* augmenting path. Runs in `O(VE^2)` regardless of capacity values.
3. **Dinic's Algorithm** — build a layered graph (BFS), then push blocking flows repeatedly. Runs in `O(V^2 E)`, much faster in practice for unit-capacity graphs.
4. **Min-Cost Max-Flow** — find max flow while minimising total cost (each edge has a cost per unit of flow). Uses Bellman-Ford or SPFA for shortest-path augmentation.
5. **Bipartite Matching (König's theorem)** — maximum matching in a bipartite graph equals max flow through a simple unit-capacity network. König's theorem: max matching = min vertex cover.

---

## Visual flow

```mermaid
flowchart TD
    S(["Source s"]) -->|"cap 10"| A["Node A"]
    S -->|"cap 8"| B["Node B"]
    A -->|"cap 5"| T(["Sink t"])
    A -->|"cap 7"| B
    B -->|"cap 9"| T
    style S fill:#4ade80
    style T fill:#f87171
```

---

## Easy JavaScript code

```js
// Edmonds-Karp: max flow via BFS augmenting paths
// graph[u] = list of { to, cap, rev } where rev is index of reverse edge
function edmondsKarp(graph, source, sink, n) {
  let maxFlow = 0;

  while (true) {
    // BFS to find shortest augmenting path
    const parent = new Array(n).fill(-1);
    const parentEdge = new Array(n).fill(-1);
    const visited = new Array(n).fill(false);
    const queue = [source];
    visited[source] = true;

    bfs: while (queue.length > 0) {
      const u = queue.shift();
      for (let i = 0; i < graph[u].length; i++) {
        const { to, cap } = graph[u][i];
        if (!visited[to] && cap > 0) {
          visited[to] = true;
          parent[to] = u;
          parentEdge[to] = i;
          if (to === sink) break bfs;
          queue.push(to);
        }
      }
    }

    if (!visited[sink]) break; // no augmenting path found

    // find bottleneck capacity along the path
    let flow = Infinity;
    let v = sink;
    while (v !== source) {
      const u = parent[v];
      flow = Math.min(flow, graph[u][parentEdge[v]].cap);
      v = u;
    }

    // update residual capacities
    v = sink;
    while (v !== source) {
      const u = parent[v];
      const edgeIdx = parentEdge[v];
      graph[u][edgeIdx].cap -= flow;                        // forward edge
      graph[v][graph[u][edgeIdx].rev].cap += flow;          // reverse edge
      v = u;
    }

    maxFlow += flow;
  }

  return maxFlow;
}

// Helper: add directed edge with residual back-edge
function addEdge(graph, u, v, cap) {
  graph[u].push({ to: v, cap, rev: graph[v].length });
  graph[v].push({ to: u, cap: 0, rev: graph[u].length - 1 });
}

// Example: 4-node graph, source=0, sink=3
const n = 4;
const graph = Array.from({ length: n }, () => []);
addEdge(graph, 0, 1, 10);
addEdge(graph, 0, 2, 8);
addEdge(graph, 1, 3, 5);
addEdge(graph, 1, 2, 7);
addEdge(graph, 2, 3, 9);

console.log(edmondsKarp(graph, 0, 3, n)); // 14
```

---

## Complexity

| Algorithm | Time | Space | Notes |
|---|---|---|---|
| Ford-Fulkerson (DFS) | `O(E * maxFlow)` | `O(V+E)` | Bad with large irrational capacities |
| Edmonds-Karp (BFS) | `O(VE^2)` | `O(V+E)` | Polynomial, practical for medium graphs |
| Dinic's | `O(V^2 E)` | `O(V+E)` | Best general-purpose; `O(E sqrt(V))` for unit graphs |
| Min-Cost Max-Flow | `O(VE * flow)` | `O(V+E)` | SPFA-based augmentation |
| Bipartite Matching | `O(VE)` | `O(V+E)` | Special case of unit-capacity flow |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Maximum flow in a network | Edmonds-Karp or Dinic's | Medium |
| Minimum cut between two nodes | Max-flow equals min-cut | Medium |
| Bipartite matching (assign tasks to workers) | Unit-capacity max flow | Medium |
| Baseball elimination | Max-flow feasibility check | Hard |
| Minimum-cost job assignment | Min-cost max-flow | Hard |
| Circulation with lower bounds | Flow with demands transform | Hard |

---

## When to use / avoid

- Use Edmonds-Karp for correctness and simplicity in interviews; use Dinic's when performance matters.
- Use bipartite matching via flow whenever you need to pair up two disjoint sets optimally.
- Avoid Ford-Fulkerson with DFS on graphs with large capacities — it can take exponential time.
- Min-cost max-flow is niche: reach for it only when the problem explicitly mentions minimising cost while maximising throughput.

**Next:** [Game Theory →](./03-game-theory.md)
