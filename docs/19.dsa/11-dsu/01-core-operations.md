---
id: dsu-core-operations
title: DSU Core Operations
sidebar_label: 1. Core Operations
---

# 🧩 Core Operations

> **Definition:** The two fundamental DSU operations are **find** — which returns the representative (root) of a set — and **union** — which merges the sets containing two elements. With **path compression** in `find` and **union by rank** (or size), both run in amortized ~O(1) time.

**Real-world analogy:** Imagine a corporate org-chart. Each employee knows their direct manager. To find the CEO (root), you walk up the chain. Path compression means: after you find the CEO, you update everyone along the path to report *directly* to the CEO — so the next query is instant. Union by rank means: when merging two companies, the smaller one reports to the bigger one's CEO, keeping the tree flat.

---

## How it works

1. Initialise: every element is its own parent (`parent[i] = i`) and has rank 0 (`rank[i] = 0`).
2. **`find(x)`** — walk up the parent pointers until you reach a root (`parent[x] === x`). Apply **path compression**: set every visited node's parent directly to the root.
3. **`union(x, y)`** — call `find` on both. If they already share a root, they are in the same set (stop). Otherwise, attach the root with lower rank under the root with higher rank (**union by rank**). If ranks are equal, increment the winner's rank.
4. **`connected(x, y)`** — simply return `find(x) === find(y)`.

---

## Visual flow

```mermaid
flowchart TD
    A["find(x)"] --> B{"parent[x] === x ?"}
    B -->|"Yes — x is root"| C["return x"]
    B -->|"No"| D["parent[x] = find(parent[x])\n(path compression)"]
    D --> C

    U["union(x, y)"] --> UF1["rx = find(x)"]
    UF1 --> UF2["ry = find(y)"]
    UF2 --> UC{"rx === ry ?"}
    UC -->|"Same set"| Skip["return — already merged"]
    UC -->|"Different sets"| Rank{"rank[rx] vs rank[ry]"}
    Rank -->|"rx higher"| A1["parent[ry] = rx"]
    Rank -->|"ry higher"| A2["parent[rx] = ry"]
    Rank -->|"Equal"| A3["parent[ry] = rx\nrank[rx]++"]
```

---

## Easy JavaScript code

```js
class DSU {
  constructor(n) {
    // each node starts as its own parent (n disjoint sets)
    this.parent = Array.from({ length: n }, (_, i) => i);
    // rank is used to keep the tree shallow
    this.rank = new Array(n).fill(0);
  }

  // find with path compression
  find(x) {
    if (this.parent[x] !== x) {
      // recursively find the root and compress the path
      this.parent[x] = this.find(this.parent[x]);
    }
    return this.parent[x];
  }

  // union by rank
  union(x, y) {
    const rx = this.find(x);
    const ry = this.find(y);

    if (rx === ry) return false; // already in the same set

    if (this.rank[rx] < this.rank[ry]) {
      this.parent[rx] = ry;      // attach smaller-rank tree under bigger
    } else if (this.rank[rx] > this.rank[ry]) {
      this.parent[ry] = rx;
    } else {
      this.parent[ry] = rx;      // equal rank: pick either, bump winner
      this.rank[rx]++;
    }
    return true; // union happened
  }

  connected(x, y) {
    return this.find(x) === this.find(y);
  }
}

// --- demo ---
const dsu = new DSU(6); // nodes 0..5
dsu.union(0, 1);
dsu.union(1, 2);
dsu.union(3, 4);

console.log(dsu.connected(0, 2)); // true  — same component
console.log(dsu.connected(0, 3)); // false — different components
console.log(dsu.connected(3, 4)); // true  — same component
```

---

## Dry run — `union(0,1), union(1,2), find(0)`

| Step | Action | `parent` array | `rank` array |
|---|---|---|---|
| Init | — | `[0,1,2,3,4,5]` | `[0,0,0,0,0,0]` |
| `union(0,1)` | ranks equal → root of 1 becomes 0, rank[0]++ | `[0,0,2,3,4,5]` | `[1,0,0,0,0,0]` |
| `union(1,2)` | find(1)=0, find(2)=2 → rank[0]>rank[2] → parent[2]=0 | `[0,0,0,3,4,5]` | `[1,0,0,0,0,0]` |
| `find(0)` | parent[0]=0 → return 0 (root) | unchanged | — |
| `find(2)` | parent[2]=0 → already compressed | unchanged | — |

---

## Complexity

| Operation | Time | Why |
|---|---|---|
| `find(x)` | ~O(1) amortized | Path compression flattens the tree |
| `union(x, y)` | ~O(1) amortized | Union by rank keeps height ≤ log n |
| Initialisation | O(n) | Fill parent + rank arrays |
| Space | O(n) | Two arrays of length n |

> The precise bound is **O(α(n))** per operation — α is the inverse Ackermann function, which is ≤ 4 for any n you will ever encounter.

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| [Number of Provinces (LC 547)](https://leetcode.com/problems/number-of-provinces/) | Count roots after all unions | Easy |
| [Find if Path Exists in Graph (LC 1971)](https://leetcode.com/problems/find-if-path-exists-in-graph/) | `connected(source, destination)` | Easy |
| [Union Find — basic implementation](https://leetcode.com/problems/graph-valid-tree/) | Build DSU from edge list | Medium |
| [Smallest String With Swaps (LC 1202)](https://leetcode.com/problems/smallest-string-with-swaps/) | Group indices by component | Medium |
| [Lexicographically Smallest Equivalent String (LC 1061)](https://leetcode.com/problems/lexicographically-smallest-equivalent-string/) | Union by min-char, not rank | Medium |

---

## When to use / avoid

- Use when you need to repeatedly **merge groups** and answer **same-group?** queries efficiently.
- Use when the number of elements is known upfront and elements are integer-indexed (or mappable to integers).
- Avoid when you need to **split** a set back into two — DSU is union-only (no efficient undo without rollback tricks).
- Avoid for very small, one-off queries — a simple BFS/DFS may be cleaner.

**Next:** [Applications →](./02-applications.md)
