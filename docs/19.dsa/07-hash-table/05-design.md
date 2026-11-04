---
id: hash-design
title: HashMap Design
sidebar_label: 5. HashMap Design
---

# 🏗️ HashMap Design

> **Definition:** A HashMap is an array of **buckets**. A hash function maps each key to a bucket index. Collisions — two keys hashing to the same index — are resolved by **chaining** (a linked list / array per bucket) or **open addressing** (probe to the next free slot).

**Real-world analogy:** A coat-check room with numbered hooks. Your ticket number (hash) tells the attendant which hook to look at. If that hook is full, a small chain hangs extra coats (chaining) — or the attendant walks to the next free hook (open addressing).

---

## How it works — Chaining

1. Allocate an array of `SIZE` buckets (each an empty array).
2. `hash(key)` — convert the key to an integer, mod by `SIZE`.
3. **set(key, val):** look in `buckets[hash(key)]` for an existing `[key, val]` pair; update it or push a new one.
4. **get(key):** scan the bucket for a matching key; return its value or `undefined`.
5. **remove(key):** filter the matching pair out of the bucket.

---

## Visual flow

```mermaid
flowchart TD
    K["key"] --> H["hash(key) mod SIZE\n→ index"]
    H --> B["buckets[index]"]
    B --> C{Pair with key exists?}
    C -->|set - yes| U["Update value"]
    C -->|set - no| P["Push new pair"]
    C -->|get - yes| R["Return value"]
    C -->|get - no| N["Return undefined"]
```

---

## Easy JavaScript code

```js
// Simple HashMap with separate chaining.
class HashMap {
  constructor(size = 53) {
    this.buckets = new Array(size).fill(null).map(() => []);
    this.size = size;
  }

  // convert key string to a bucket index
  hash(key) {
    let total = 0;
    const PRIME = 31;
    for (let i = 0; i < Math.min(key.length, 100); i++) {
      total = (total * PRIME + key.charCodeAt(i)) % this.size;
    }
    return total;
  }

  set(key, value) {
    const idx = this.hash(key);
    const bucket = this.buckets[idx];
    const existing = bucket.find(([k]) => k === key);
    if (existing) {
      existing[1] = value; // update in place
    } else {
      bucket.push([key, value]); // new entry
    }
  }

  get(key) {
    const bucket = this.buckets[this.hash(key)];
    return (bucket.find(([k]) => k === key) ?? [])[1];
  }

  remove(key) {
    const idx = this.hash(key);
    this.buckets[idx] = this.buckets[idx].filter(([k]) => k !== key);
  }
}

const map = new HashMap();
map.set("name", "Alice");
map.set("age", "30");
console.log(map.get("name")); // "Alice"
map.remove("age");
console.log(map.get("age"));  // undefined
```

---

## Dry run — set / get

| Operation | Key | hash index | Bucket after |
|---|---|---|---|
| `set("name","Alice")` | "name" | 42 | `[["name","Alice"]]` |
| `set("mane","Bob")` | "mane" | 42 (collision!) | `[["name","Alice"],["mane","Bob"]]` |
| `get("mane")` | "mane" | 42 | scan → "Bob" ✅ |

---

## Complexity

| Operation | Average | Worst (all in one bucket) |
|---|---|---|
| set | O(1) | O(n) |
| get | O(1) | O(n) |
| remove | O(1) | O(n) |
| Space | O(n) | O(n) |

A good hash function and load factor `< 0.75` keeps average case O(1).

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Design HashMap (LeetCode 706) | Chaining or open addressing | Easy |
| Design HashSet (LeetCode 705) | Same structure, boolean value | Easy |
| Consistent Hashing | Virtual nodes on a ring, sorted map | System Design |
| LRU Cache | HashMap + doubly linked list | Medium |
| Insert Delete GetRandom O(1) | HashMap + array for O(1) random | Medium |

---

## 💡 Full Solutions

### Design HashMap (LeetCode 706)

**Problem.** Implement a `MyHashMap` supporting `put(key, value)`, `get(key)` returning `-1` if the key is absent, and `remove(key)`, using integer keys and values without any built-in hash table.

**Approach.**
- Keep an array of `SIZE` buckets, each a list of `[key, value]` pairs (separate chaining).
- `hash(key)` is `key % SIZE`; collisions live in the same bucket list.
- `put` updates an existing pair or pushes a new one; `remove` filters the pair out.

```js
class MyHashMap {
  constructor(size = 769) {              // a prime reduces clustering
    this.size = size;
    this.buckets = Array.from({ length: size }, () => []);
  }

  hash(key) {
    return key % this.size;
  }

  put(key, value) {
    const bucket = this.buckets[this.hash(key)];
    const pair = bucket.find((p) => p[0] === key);
    if (pair) pair[1] = value;           // update existing
    else bucket.push([key, value]);      // insert new
  }

  get(key) {
    const bucket = this.buckets[this.hash(key)];
    const pair = bucket.find((p) => p[0] === key);
    return pair ? pair[1] : -1;          // -1 signals "not found"
  }

  remove(key) {
    const idx = this.hash(key);
    this.buckets[idx] = this.buckets[idx].filter((p) => p[0] !== key);
  }
}

const m = new MyHashMap();
m.put(1, 1);
m.put(2, 2);
console.log(m.get(1));  // 1
console.log(m.get(3));  // -1  (not present)
m.put(2, 1);            // overwrite key 2
console.log(m.get(2));  // 1
m.remove(2);
console.log(m.get(2));  // -1  (removed)
```

**Complexity.** Time `O(1)` average, `O(n)` worst per op. Space `O(n)`.

---

### Design HashSet (LeetCode 705)

**Problem.** Implement a `MyHashSet` supporting `add(key)`, `contains(key)` returning a boolean, and `remove(key)`, using integer keys and no built-in set.

**Approach.**
- Same bucket-chaining structure as the HashMap, but each bucket stores keys only (no value).
- `add` skips duplicates; `contains` scans the bucket; `remove` filters the key out.

```js
class MyHashSet {
  constructor(size = 769) {
    this.size = size;
    this.buckets = Array.from({ length: size }, () => []);
  }

  hash(key) {
    return key % this.size;
  }

  add(key) {
    const bucket = this.buckets[this.hash(key)];
    if (!bucket.includes(key)) bucket.push(key); // avoid duplicates
  }

  contains(key) {
    return this.buckets[this.hash(key)].includes(key);
  }

  remove(key) {
    const idx = this.hash(key);
    this.buckets[idx] = this.buckets[idx].filter((k) => k !== key);
  }
}

const s = new MyHashSet();
s.add(1);
s.add(2);
console.log(s.contains(1)); // true
console.log(s.contains(3)); // false
s.add(2);                   // duplicate ignored
s.remove(2);
console.log(s.contains(2)); // false
```

**Complexity.** Time `O(1)` average, `O(n)` worst per op. Space `O(n)`.

---

### Consistent Hashing

**Problem.** Distribute keys across a changing set of nodes so that adding or removing a node only remaps a small fraction of keys, using a hash ring with virtual nodes.

**Approach.**
- Place each node at several points (virtual nodes) on a circular hash space `[0, 2^32)`, kept in a sorted array of ring positions.
- To look up a key, hash it and walk clockwise to the first ring position at or after it (binary search, wrapping to index `0`).
- Adding/removing a node only affects keys between adjacent ring points, so remapping stays proportional to `1 / numberOfNodes`.

```js
// Simplified 32-bit string hash (FNV-1a style) — good enough to demo the ring.
function hash32(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;   // keep it unsigned 32-bit
  }
  return h >>> 0;
}

class ConsistentHash {
  constructor(vnodes = 3) {
    this.vnodes = vnodes;               // virtual nodes per physical node
    this.ring = [];                     // sorted array of { pos, node }
  }

  // insert a { pos, node } entry keeping this.ring sorted by pos
  _insert(entry) {
    let lo = 0, hi = this.ring.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (this.ring[mid].pos < entry.pos) lo = mid + 1;
      else hi = mid;
    }
    this.ring.splice(lo, 0, entry);
  }

  addNode(node) {
    for (let i = 0; i < this.vnodes; i++) {
      this._insert({ pos: hash32(`${node}#${i}`), node });
    }
  }

  removeNode(node) {
    this.ring = this.ring.filter((e) => e.node !== node);
  }

  // find the first ring position clockwise from hash(key); wrap to 0
  getNode(key) {
    if (this.ring.length === 0) return null;
    const h = hash32(key);
    let lo = 0, hi = this.ring.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (this.ring[mid].pos < h) lo = mid + 1;
      else hi = mid;
    }
    return this.ring[lo % this.ring.length].node; // wrap around the circle
  }
}

const ch = new ConsistentHash(3);
ch.addNode("A");
ch.addNode("B");
ch.addNode("C");
console.log(ch.getNode("user-42")); // one of "A" | "B" | "C" (stable)
const before = ch.getNode("user-42");
ch.removeNode("B");                 // only B's keys should move
console.log(ch.getNode("user-42") === before || before === "B"); // true
```

**Complexity.** Lookup `O(log V)` with `V` total ring points; add/remove node `O(V)` (insertion/filter). Space `O(V)`.

---

### LRU Cache

**Problem.** Build an `LRUCache(capacity)` where `get(key)` and `put(key, value)` run in `O(1)`, evicting the least-recently-used entry when capacity is exceeded.

**Approach.**
- A `Map` gives `O(1)` key lookup; a doubly linked list orders entries by recency.
- Use sentinel `head` (most recent side) and `tail` (least recent side) nodes to avoid null checks.
- On `get`/`put`, move the touched node next to `head`; on overflow, drop the node before `tail`.

```js
// Doubly linked list node: { key, val, prev, next }
class LRUCache {
  constructor(capacity) {
    this.cap = capacity;
    this.map = new Map();               // key -> node
    this.head = { key: null, val: null, prev: null, next: null }; // MRU sentinel
    this.tail = { key: null, val: null, prev: null, next: null }; // LRU sentinel
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  _remove(node) {                       // unlink a node
    node.prev.next = node.next;
    node.next.prev = node.prev;
  }

  _addFront(node) {                     // insert right after head (most recent)
    node.next = this.head.next;
    node.prev = this.head;
    this.head.next.prev = node;
    this.head.next = node;
  }

  get(key) {
    if (!this.map.has(key)) return -1;
    const node = this.map.get(key);
    this._remove(node);
    this._addFront(node);               // mark as most recently used
    return node.val;
  }

  put(key, value) {
    if (this.map.has(key)) {
      const node = this.map.get(key);
      node.val = value;
      this._remove(node);
      this._addFront(node);
      return;
    }
    if (this.map.size === this.cap) {   // evict LRU (node before tail)
      const lru = this.tail.prev;
      this._remove(lru);
      this.map.delete(lru.key);
    }
    const node = { key, val: value, prev: null, next: null };
    this._addFront(node);
    this.map.set(key, node);
  }
}

const cache = new LRUCache(2);
cache.put(1, 1);
cache.put(2, 2);
console.log(cache.get(1)); // 1  (1 is now most recent)
cache.put(3, 3);           // capacity full → evict key 2
console.log(cache.get(2)); // -1 (evicted)
cache.put(4, 4);           // evict key 1
console.log(cache.get(1)); // -1
console.log(cache.get(3)); // 3
console.log(cache.get(4)); // 4
```

**Complexity.** Time `O(1)` per `get`/`put`. Space `O(capacity)`.

---

### Insert Delete GetRandom O(1)

**Problem.** Design a `RandomizedSet` with `insert(val)`, `remove(val)`, and `getRandom()` all in average `O(1)`, where `getRandom` returns a uniformly random current element.

**Approach.**
- Keep a dynamic array `arr` of values plus a `Map` from value to its index in `arr`.
- `getRandom` picks a random array index directly — `O(1)`.
- To delete in `O(1)`, swap the target with the last element, pop the last, and fix the moved element's index in the map.

```js
class RandomizedSet {
  constructor() {
    this.arr = [];          // holds the values
    this.idx = new Map();   // value -> index in arr
  }

  insert(val) {
    if (this.idx.has(val)) return false;
    this.idx.set(val, this.arr.length);
    this.arr.push(val);
    return true;
  }

  remove(val) {
    if (!this.idx.has(val)) return false;
    const i = this.idx.get(val);
    const last = this.arr[this.arr.length - 1];
    this.arr[i] = last;         // move last value into the hole
    this.idx.set(last, i);      // update its index
    this.arr.pop();             // drop the duplicate tail
    this.idx.delete(val);
    return true;
  }

  getRandom() {
    const r = Math.floor(Math.random() * this.arr.length);
    return this.arr[r];         // uniform random element
  }
}

const rs = new RandomizedSet();
console.log(rs.insert(1));      // true
console.log(rs.remove(2));      // false (not present)
console.log(rs.insert(2));      // true
console.log([1, 2].includes(rs.getRandom())); // true
console.log(rs.remove(1));      // true
console.log(rs.insert(2));      // false (already present)
console.log(rs.getRandom());    // 2  (only element left)
```

**Complexity.** Time `O(1)` average per operation. Space `O(n)`.

---

## When to use / avoid

- Build a custom HashMap only in interviews that explicitly ask for it, or for system-design discussions (consistent hashing, distributed caches).
- In production code always use the language built-in `Map` — it handles resizing, load factor, and edge cases.
- Open addressing is cache-friendlier than chaining but harder to implement correctly under deletions (requires tombstone markers).
