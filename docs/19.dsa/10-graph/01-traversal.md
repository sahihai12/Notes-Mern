---
id: graph-traversal
title: Traversal (DFS & BFS)
sidebar_label: 1. Traversal (DFS & BFS)
---

# 🧭 Traversal (DFS & BFS)

import GraphViz from '@site/src/components/dsa-viz/GraphViz';

> **Definition:** Graph traversal visits every reachable vertex exactly once starting from a source. **DFS** follows a path as deep as possible before backtracking; **BFS** visits all neighbours at the current depth before going deeper.

**Real-world analogy:** DFS is like exploring a maze by always turning left until you hit a dead end, then backing up. BFS is like ripples spreading outward from a stone dropped in water — all cells at distance 1, then 2, then 3.

---

## 🎬 Watch it work

<GraphViz demo="bfs" />

---

## How it works

**DFS (recursive)**
1. Mark the current node visited.
2. For each unvisited neighbour, recurse.
3. Backtrack when no unvisited neighbours remain.

**BFS (iterative)**
1. Enqueue the source; mark it visited.
2. Dequeue a node; process it.
3. Enqueue every unvisited neighbour.
4. Repeat until the queue is empty.

---

## Visual flow

```mermaid
flowchart LR
    A((0)) --> B((1))
    A --> C((2))
    B --> D((3))
    B --> E((4))
    C --> F((5))
```

BFS from `0`: `0 → 1 → 2 → 3 → 4 → 5`
DFS from `0`: `0 → 1 → 3 → 4 → 2 → 5`

---

## Easy JavaScript code

```js
// Adjacency list using Map
const graph = new Map([
  [0, [1, 2]],
  [1, [0, 3, 4]],
  [2, [0, 5]],
  [3, [1]],
  [4, [1]],
  [5, [2]],
]);

// DFS — recursive
function dfs(node, visited = new Set()) {
  if (visited.has(node)) return;
  visited.add(node);
  console.log('DFS visit:', node);
  for (const neighbour of graph.get(node) || []) {
    dfs(neighbour, visited);
  }
}

// BFS — head-index queue (no shift(), O(1) dequeue)
function bfs(start) {
  const visited = new Set([start]);
  const queue = [start];
  let head = 0; // pointer instead of shift()
  while (head < queue.length) {
    const node = queue[head++];
    console.log('BFS visit:', node);
    for (const neighbour of graph.get(node) || []) {
      if (!visited.has(neighbour)) {
        visited.add(neighbour);
        queue.push(neighbour);
      }
    }
  }
}

dfs(0);   // 0 1 3 4 2 5
bfs(0);   // 0 1 2 3 4 5
```

---

## Dry run — BFS from `0`

| Step | Dequeue | Queue after | Visited |
|---|---|---|---|
| 1 | 0 | [1, 2] | `{0,1,2}` |
| 2 | 1 | [2, 3, 4] | `{0,1,2,3,4}` |
| 3 | 2 | [3, 4, 5] | `{0,1,2,3,4,5}` |
| 4 | 3 | [4, 5] | — |
| 5 | 4 | [5] | — |
| 6 | 5 | [] | done ✅ |

---

## Complexity

| Algorithm | Time | Space | Notes |
|---|---|---|---|
| DFS | O(V+E) | O(V) stack | V vertices, E edges |
| BFS | O(V+E) | O(V) queue | Finds shortest path (unweighted) |
| Multi-source BFS | O(V+E) | O(V) | Start with multiple sources enqueued |
| 0-1 BFS (deque) | O(V+E) | O(V) | Edges cost 0 or 1; use deque |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Number of Islands | Multi-source DFS/BFS on grid | Easy |
| Flood Fill | DFS from start cell | Easy |
| Clone Graph | DFS + hash map for clones | Medium |
| Word Ladder | BFS on implicit graph | Medium |
| Shortest Path in Binary Matrix | BFS (unweighted) | Medium |
| 0-1 Matrix | Multi-source BFS from all 0s | Medium |
| 01 BFS — Minimum Cost Path | 0-1 BFS with deque | Hard |

---

## When to use / avoid

- ✅ Use DFS for connectivity checks, path existence, cycle detection, and when recursion depth is manageable.
- ✅ Use BFS for shortest hop count, level-order processing, and multi-source expansion.
- ❌ Avoid DFS for shortest weighted paths — use Dijkstra instead.
- ❌ Avoid BFS on very wide graphs where the queue can hold O(V) nodes simultaneously.

**Next:** [Shortest Path →](./02-shortest-path.md)
