---
id: advds-centroid-decomposition
title: Centroid Decomposition
sidebar_label: 3. Centroid Decomposition
---

# 🎯 Centroid Decomposition

> **Definition:** Centroid Decomposition recursively finds the **centroid** of a tree (the node whose removal splits the tree into components each with at most `n/2` nodes), processes all paths passing through it, then recurses on each resulting subtree. Because each centroid halves the remaining size, the recursion depth is at most `O(log n)`.

**Real-world analogy:** A military strategist divides a territory by finding the central supply depot, handles all operations passing through it, then independently manages each sub-region. No region is ever more than half the original size, so the recursion ends quickly.

---

## How it works

1. **Find centroid** of the current tree — compute subtree sizes from any root; walk greedily toward any child with `subtree_size > n/2`.
2. **Mark centroid as removed** (keep a `removed[]` boolean array).
3. **Process all paths through the centroid** — for your specific problem (e.g. count paths of length `k`), gather distances from the centroid to every node in all its subtrees.
4. **Recurse** on each subtree formed after removing the centroid. The new subtrees each have size at most `n/2`.
5. **Depth is `O(log n)`** — at each level of recursion you touch each node at most once, giving `O(n log n)` total work for the build phase.

Common use: count pairs of nodes `(u, v)` in a tree such that the path from `u` to `v` satisfies some property (length = `k`, sum = `s`, etc.).

---

## Visual flow

```mermaid
flowchart TD
    A["Original tree T"] --> B["Find centroid C of T"]
    B --> C["Process all paths passing through C"]
    C --> D["Mark C as removed"]
    D --> E["Subtrees T1 T2 Tk after removing C"]
    E --> F1["Recurse on T1"]
    E --> F2["Recurse on T2"]
    E --> F3["... Recurse on Tk"]
    F1 --> G["Each subtree has size at most n/2"]
    G --> H["Recursion depth O(log n)"]
    H --> I["Total work O(n log n)"]
```

---

## Easy JavaScript code

```js
// Centroid Decomposition — structural sketch
// Shows: finding the centroid and the recursive decomposition loop.
// "Process paths" is a placeholder; fill in your problem logic there.

function centroidDecomposition(n, adj) {
  const subsize  = new Int32Array(n);
  const removed  = new Uint8Array(n);  // removed from current component

  // Compute subtree sizes within the current component (respecting removed[])
  function computeSize(v, par) {
    subsize[v] = 1;
    for (const u of adj[v]) {
      if (u !== par && !removed[u]) {
        computeSize(u, v);
        subsize[v] += subsize[u];
      }
    }
  }

  // Find centroid: node where all components after removal have size <= treeSize/2
  function findCentroid(v, par, treeSize) {
    for (const u of adj[v]) {
      if (u !== par && !removed[u]) {
        // If child subtree is too large, centroid is deeper
        if (subsize[u] > treeSize / 2) return findCentroid(u, v, treeSize);
      }
    }
    // Check the "parent component" size: treeSize - subsize[v]
    if (treeSize - subsize[v] > treeSize / 2) return findCentroid(par, v, treeSize);
    return v; // v is the centroid
  }

  function decompose(v) {
    computeSize(v, -1);
    const treeSize = subsize[v];
    const centroid = findCentroid(v, -1, treeSize);

    removed[centroid] = 1;

    // --- YOUR PROBLEM LOGIC HERE ---
    // e.g. collect distances from centroid to all reachable nodes,
    // then count pairs satisfying your constraint.
    // processCentroid(centroid);
    // --------------------------------

    for (const u of adj[centroid]) {
      if (!removed[u]) {
        decompose(u);   // recurse on each subtree
      }
    }
  }

  decompose(0); // start from any node
}

// Example call:
const n = 7;
const adj = [
  [1, 2],        // 0
  [0, 3, 4],     // 1
  [0, 5, 6],     // 2
  [1], [1],      // 3, 4
  [2], [2],      // 5, 6
];
centroidDecomposition(n, adj);
console.log("Centroid decomposition complete — O(n log n) build.");
```

---

## Complexity

| Operation | Time | Space | Notes |
|---|---|---|---|
| Build decomposition | `O(n log n)` | `O(n)` | `O(log n)` levels, `O(n)` work each |
| Find centroid | `O(n)` per component | — | Linear walk with size checks |
| Process paths through centroid | Problem-dependent | — | Often `O(n log n)` total |
| Recursion depth | `O(log n)` | `O(log n)` stack | Each subtree at most `n/2` |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Count pairs with path length exactly K | Centroid + distance frequency map | Medium |
| Count paths with sum divisible by K | Centroid + modular distance counting | Medium |
| Closest leaf in tree for each node | Centroid + global distance map | Medium |
| Count pairs with path XOR = 0 | Centroid + XOR prefix frequencies | Hard |
| Distance queries in offline batch | Centroid + merge distance sets | Hard |
| All paths shorter than D | Centroid + sorted distances + two-pointer | Hard |

---

## When to use / avoid

- Use when the problem asks to **count or find paths in a tree** satisfying a global property — centroid decomposition turns an `O(n^2)` brute-force into `O(n log n)`.
- It is the go-to technique for "count pairs `(u, v)` such that `path(u, v)` has property P" in competitive programming.
- Avoid if the tree changes dynamically — centroid decomposition is typically built once on a static tree.
- Avoid when HLD already solves the problem (HLD is for queries along a fixed path from `u` to `v`; centroid is for aggregating over all paths).

**Next:** [Skip List, B-Tree and van Emde Boas →](./04-probabilistic-and-disk.md)
