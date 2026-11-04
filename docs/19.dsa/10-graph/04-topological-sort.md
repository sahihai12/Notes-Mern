---
id: graph-topological-sort
title: Topological Sort
sidebar_label: 4. Topological Sort
---

# 🔢 Topological Sort

> **Definition:** Topological sort orders the vertices of a **Directed Acyclic Graph (DAG)** such that for every directed edge `u → v`, vertex `u` appears before `v` in the ordering. It only exists if the graph has no cycles.

**Real-world analogy:** A university course schedule — you must take Calculus before Differential Equations, and Algebra before Calculus. Topological sort gives a valid order to take all courses.

---

## How it works

**Kahn's Algorithm (BFS, in-degree)**
1. Compute in-degree for every vertex.
2. Enqueue all vertices with in-degree 0.
3. Dequeue a vertex, add it to the result, decrement in-degree of each neighbour.
4. If a neighbour's in-degree drops to 0, enqueue it.
5. If result length equals V, it's a valid topological order; otherwise a cycle exists.

**DFS-based**
1. Run DFS from every unvisited vertex.
2. After all neighbours are processed, push the current vertex to a stack.
3. Pop the stack to get the topological order.

---

## Visual flow

```mermaid
flowchart LR
    A((5)) --> C((2))
    A --> D((0))
    B((4)) --> D
    B --> E((1))
    C --> E
    D --> E
```

In-degree: `{5:0, 4:0, 2:1, 0:2, 1:3}` → start with 5 and 4

Kahn's output: `5 → 4 → 2 → 0 → 1` (one valid order)

---

## Easy JavaScript code

```js
// Kahn's algorithm — BFS topological sort
function kahnTopSort(numNodes, edges) {
  // edges: [[from, to], ...]
  const graph = new Map();
  const inDegree = new Array(numNodes).fill(0);

  for (let i = 0; i < numNodes; i++) graph.set(i, []);

  for (const [u, v] of edges) {
    graph.get(u).push(v);
    inDegree[v]++;
  }

  // Enqueue all nodes with in-degree 0
  const queue = [];
  let head = 0;
  for (let i = 0; i < numNodes; i++) {
    if (inDegree[i] === 0) queue.push(i);
  }

  const order = [];
  while (head < queue.length) {
    const node = queue[head++];
    order.push(node);
    for (const neighbour of graph.get(node)) {
      inDegree[neighbour]--;
      if (inDegree[neighbour] === 0) queue.push(neighbour);
    }
  }

  if (order.length !== numNodes) return null; // cycle detected
  return order;
}

// Course schedule: 4 courses, prereqs [[1,0],[2,0],[3,1],[3,2]]
console.log(kahnTopSort(4, [[1,0],[2,0],[3,1],[3,2]]));
// [0, 1, 2, 3] or [0, 2, 1, 3]
```

---

## Dry run — Kahn's on 4 courses

| Step | Dequeue | in-degree after | Queue |
|---|---|---|---|
| start | — | `{0:0,1:1,2:1,3:2}` | [0] |
| 1 | 0 | `{1:0,2:0,3:2}` | [1,2] |
| 2 | 1 | `{3:1}` | [2] |
| 3 | 2 | `{3:0}` | [3] |
| 4 | 3 | — | [] done ✅ |

---

## Complexity

| Algorithm | Time | Space | Notes |
|---|---|---|---|
| Kahn's (BFS) | O(V+E) | O(V) | Also detects cycles |
| DFS-based | O(V+E) | O(V) stack | Stack reversal gives order |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Course Schedule | Kahn's — detect cycle | Medium |
| Course Schedule II | Kahn's — return order | Medium |
| Alien Dictionary | Build graph from word pairs + topo sort | Hard |
| Sequence Reconstruction | Verify unique topo order | Medium |
| Minimum Height Trees | Iteratively remove leaves (reverse Kahn's) | Medium |
| Longest Path in a DAG | DP on topological order | Medium |
| Parallel Courses | Kahn's + level tracking | Medium |

---

## When to use / avoid

- ✅ Any problem involving dependency resolution, task scheduling, or ordering with prerequisites.
- ✅ Detect cycles in directed graphs — if Kahn's result is shorter than V, a cycle exists.
- ❌ Only valid on DAGs — cycles make topological sort impossible.
- ❌ Undirected graphs do not have a topological ordering.

**Next:** [Connectivity →](./05-connectivity.md)
