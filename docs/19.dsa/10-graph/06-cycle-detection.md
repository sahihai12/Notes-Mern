---
id: graph-cycle-detection
title: Cycle Detection
sidebar_label: 6. Cycle Detection
---

# 🔁 Cycle Detection

> **Definition:** A cycle exists in a graph when there is a path that starts and ends at the same vertex. Undirected graphs need parent-tracking to avoid false positives; directed graphs use DFS color marking to distinguish back edges.

**Real-world analogy:** A circular dependency in a build system — Module A needs B, B needs C, C needs A. This deadlock is exactly a cycle in the dependency graph.

---

## How it works

**Undirected — DFS with parent tracking**
1. DFS from an unvisited node, tracking the node you came from.
2. If you encounter a visited neighbour that is NOT the parent, you found a cycle.

**Undirected — DSU**
- For each edge `(u, v)`, if `find(u) === find(v)` they are already connected → cycle.

**Directed — DFS color marking**
- **White (0):** unvisited
- **Grey (1):** currently in the recursion stack
- **Black (2):** fully processed
- If you visit a **grey** node, you've found a back edge → cycle.

---

## Visual flow

```mermaid
flowchart LR
    A((0)) --> B((1))
    B --> C((2))
    C --> D((3))
    D --> B
```

Directed cycle: `1 → 2 → 3 → 1`
DFS colours: 0(grey)→1(grey)→2(grey)→3(grey)→1 is grey → **cycle!**

---

## Easy JavaScript code

```js
// Directed cycle detection via DFS color marking (white/grey/black)
function hasCycleDirected(n, edges) {
  const graph = new Map();
  for (let i = 0; i < n; i++) graph.set(i, []);
  for (const [u, v] of edges) graph.get(u).push(v);

  const color = new Array(n).fill(0); // 0=white, 1=grey, 2=black

  function dfs(node) {
    color[node] = 1; // mark grey — currently on stack
    for (const nb of graph.get(node)) {
      if (color[nb] === 1) return true;  // back edge → cycle
      if (color[nb] === 0 && dfs(nb)) return true;
    }
    color[node] = 2; // mark black — fully done
    return false;
  }

  for (let i = 0; i < n; i++) {
    if (color[i] === 0 && dfs(i)) return true;
  }
  return false;
}

// Undirected cycle detection via DFS parent tracking
function hasCycleUndirected(n, edges) {
  const graph = new Map();
  for (let i = 0; i < n; i++) graph.set(i, []);
  for (const [u, v] of edges) {
    graph.get(u).push(v);
    graph.get(v).push(u);
  }
  const visited = new Set();

  function dfs(node, parent) {
    visited.add(node);
    for (const nb of graph.get(node)) {
      if (!visited.has(nb)) {
        if (dfs(nb, node)) return true;
      } else if (nb !== parent) {
        return true; // visited but not parent → cycle
      }
    }
    return false;
  }

  for (let i = 0; i < n; i++) {
    if (!visited.has(i) && dfs(i, -1)) return true;
  }
  return false;
}

console.log(hasCycleDirected(4, [[0,1],[1,2],[2,3],[3,1]])); // true
console.log(hasCycleUndirected(4, [[0,1],[1,2],[2,3]]));     // false
```

---

## Dry run — Directed cycle `0→1→2→3→1`

| Visit | Color before | Action | Color after |
|---|---|---|---|
| dfs(0) | white | mark grey | grey |
| dfs(1) | white | mark grey | grey |
| dfs(2) | white | mark grey | grey |
| dfs(3) | white | mark grey | grey |
| nb=1 | **grey** | back edge! → return true | cycle ✅ |

---

## Complexity

| Method | Time | Space | Graph type |
|---|---|---|---|
| DFS parent tracking | O(V+E) | O(V) | Undirected |
| DSU | O(E · α(V)) | O(V) | Undirected |
| DFS color marking | O(V+E) | O(V) | Directed |
| Kahn's (no cycle = topo sort succeeds) | O(V+E) | O(V) | Directed |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Detect Cycle in Undirected Graph | DFS parent / DSU | Easy |
| Detect Cycle in Directed Graph | DFS color marking | Medium |
| Course Schedule (can finish?) | Kahn's or DFS color | Medium |
| Find Eventual Safe States | Reverse graph + DFS colors | Medium |
| Redundant Connection | DSU — first edge forming a cycle | Medium |
| Redundant Connection II | Directed DSU + in-degree check | Hard |
| Longest Cycle in a Graph | DFS timestamps on directed graph | Hard |

---

## When to use / avoid

- ✅ DSU is the fastest cycle check for undirected graphs when edges arrive online.
- ✅ DFS color marking naturally combines cycle detection with topological sort.
- ✅ Kahn's algorithm: if the topological order is shorter than V, a cycle exists.
- ❌ DFS parent tracking breaks for directed graphs — use color marking there.
- ❌ Do not confuse undirected "visited and not parent" with directed "back edge" logic.

**Next:** [Advanced Graph →](./07-advanced.md)
