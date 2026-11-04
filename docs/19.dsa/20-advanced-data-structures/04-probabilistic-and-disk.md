---
id: advds-probabilistic-and-disk
title: Skip List, B-Tree & van Emde Boas
sidebar_label: 4. Skip List / B-Tree / vEB
---

# 🎲 Skip List, B-Tree & van Emde Boas

> **Definition:** Three specialised structures that each break through a different barrier — the Skip List replaces a balanced BST with probabilistic multi-level linked lists achieving `O(log n)` expected time; the B-Tree minimises disk I/O with wide nodes and `O(log n)` page reads; the van Emde Boas tree exploits a fixed integer universe to reach `O(log log U)` for all dictionary operations.

**Real-world analogy:** Imagine three express-train systems. The **Skip List** is a city metro with random express lanes — you might skip 1, 2, or 4 stations at random, and on average you arrive in `log n` hops. The **B-Tree** is a long-distance train with wide carriages (many keys per node) — each stop is expensive (a disk read) so you want as few stops as possible. The **van Emde Boas tree** is a fractal highway that halves the number of exits at every level, reaching any destination in `log log U` steps regardless of how many cars are on the road.

---

## How each one works

### Skip List

1. Bottom layer is a plain sorted linked list of all elements.
2. Each element is promoted to higher layers with probability `p` (typically `0.5`).
3. **Search**: start at the top-left; move right while next key `<= target`; drop down a level when next key `> target`. Repeat until found or bottom layer exhausted.
4. **Insert**: generate a random height; insert at each layer up to that height; update forward pointers.
5. Expected `O(log n)` levels → expected `O(log n)` hops per operation.

### B-Tree

1. Each node holds up to `t - 1` keys and up to `t` child pointers (`t` = minimum degree, often 100–1000 for disk).
2. All leaves are at the same depth — the tree stays perfectly balanced automatically.
3. **Search**: binary-search within a node, then follow the right child pointer. One node = one disk page read.
4. **Insert / Delete**: split or merge nodes to maintain the fill invariant.
5. Height is `O(log_t n)` — with `t = 1000`, a B-Tree over a billion keys is only 3 levels deep.

### van Emde Boas Tree

1. Universe `U` covers integers `0` to `U-1` (fixed, e.g. all 32-bit integers).
2. Split universe into `sqrt(U)` clusters of size `sqrt(U)`.
3. Each cluster is itself a vEB tree of universe size `sqrt(U)`; a `summary` vEB tracks which clusters are non-empty.
4. **Insert / Delete / Successor** all reduce to two sub-problems of universe `sqrt(U)` → recurrence `T(U) = T(sqrt U) + O(1)` → `T(U) = O(log log U)`.
5. Space: `O(U)` — only practical for bounded universes (e.g. `U = 2^20`).

---

## Visual flow

```mermaid
flowchart TD
    SL["Skip List search for key K"]
    SL --> SL1["Start at top-left sentinel"]
    SL1 --> SL2{"next.key <= K ?"}
    SL2 -->|Yes| SL3["Move right"]
    SL3 --> SL2
    SL2 -->|No| SL4["Drop one level down"]
    SL4 --> SL5{"At bottom level?"}
    SL5 -->|No| SL2
    SL5 -->|Yes| SL6["Check current node — found or missing"]
```

---

## Easy JavaScript code

```js
// Skip List — search and insert sketch
// Uses probability 0.5 for level promotion.

const MAX_LEVEL = 16;
const P = 0.5;

function createNode(key, level) {
  return { key, forward: new Array(level + 1).fill(null) };
}

function randomLevel() {
  let lvl = 0;
  while (Math.random() < P && lvl < MAX_LEVEL) lvl++;
  return lvl;
}

function createSkipList() {
  const head = createNode(-Infinity, MAX_LEVEL);
  return { head, level: 0 };
}

function skipSearch(list, key) {
  let cur = list.head;
  for (let i = list.level; i >= 0; i--) {
    while (cur.forward[i] && cur.forward[i].key < key) {
      cur = cur.forward[i];   // move right on level i
    }
    // drop to level i-1
  }
  cur = cur.forward[0];       // bottom level: the candidate
  return cur && cur.key === key ? cur : null;
}

function skipInsert(list, key) {
  const update = new Array(MAX_LEVEL + 1).fill(null);
  let cur = list.head;

  for (let i = list.level; i >= 0; i--) {
    while (cur.forward[i] && cur.forward[i].key < key) cur = cur.forward[i];
    update[i] = cur;           // last node at level i before insertion point
  }

  const lvl = randomLevel();
  if (lvl > list.level) {
    for (let i = list.level + 1; i <= lvl; i++) update[i] = list.head;
    list.level = lvl;
  }

  const node = createNode(key, lvl);
  for (let i = 0; i <= lvl; i++) {
    node.forward[i] = update[i].forward[i];
    update[i].forward[i] = node;
  }
}

// --- demo ---
const sl = createSkipList();
[5, 10, 3, 7, 1].forEach(k => skipInsert(sl, k));
console.log(skipSearch(sl, 7)?.key);  // 7
console.log(skipSearch(sl, 4));       // null
```

---

## Complexity

| Structure | Search | Insert | Delete | Space | Notes |
|---|---|---|---|---|---|
| Skip List | `O(log n)` expected | `O(log n)` expected | `O(log n)` expected | `O(n)` expected | Probabilistic; simple to implement |
| B-Tree | `O(log n)` disk pages | `O(log n)` | `O(log n)` | `O(n)` | Each "step" = one disk read; `t`-way branching |
| van Emde Boas | `O(log log U)` | `O(log log U)` | `O(log log U)` | `O(U)` | Fixed integer universe; beats all comparison sorts |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Design a sorted set with O(log n) ops | Skip list | Medium |
| Find floor / ceiling for a key | Skip list traversal | Medium |
| Explain why databases use B-Trees not BSTs | Disk page model, branching factor | Conceptual |
| Count keys in range in a B-Tree | Range scan on B-Tree | Medium |
| Successor query in O(log log U) | van Emde Boas successor | Hard |
| Predecessor in a set of 32-bit integers | vEB or x-fast trie | Hard |

---

## When to use / avoid

- **Skip List**: use when you want a simpler alternative to a balanced BST (AVL/Red-Black) and can tolerate probabilistic guarantees. Redis uses skip lists for sorted sets.
- **B-Tree**: use for **disk-based storage** (databases, file systems) — every node fits a disk page and minimises I/O. PostgreSQL, SQLite, and most RDBMS use B+ Trees as their primary index.
- **van Emde Boas**: use when keys are bounded integers and you need faster-than-`O(log n)` dictionary operations. Practical only when `U` is at most a few million (RAM fits `O(U)` space).
- Avoid vEB when keys are arbitrary objects (strings, floats) — it strictly requires integer universes.
- Avoid skip lists in latency-critical systems where worst-case guarantees matter; use a red-black tree instead.
