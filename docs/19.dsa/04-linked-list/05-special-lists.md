---
id: ll-special-lists
title: Special Lists
sidebar_label: 5. Special Lists
---

# 🗃️ Special Lists

> **Definition:** A family of advanced list problems that combine linked list pointer manipulation with other data structures (hash maps, doubly-linked lists) to achieve specific performance contracts — most famously the **O(1) get/put** LRU cache.

**Real-world analogy:** A browser's back/forward history (doubly linked list) combined with a search index (hash map) — you can jump to any page instantly (map) and evict the oldest tab in O(1) (list head/tail).

---

## How it works — LRU Cache

1. Keep a **doubly-linked list** ordered by recency (most-recent at tail, least-recent at head).
2. Keep a **hash map** from key → node for O(1) lookup.
3. `get(key)`: find node in map, move it to tail (most recently used), return value.
4. `put(key, val)`: if key exists, update and move to tail. If at capacity, evict the head node (LRU), then insert new node at tail.

---

## Visual flow

```mermaid
flowchart LR
    M["Map: key → node"] --> DLL["DLL: LRU-head ↔ ... ↔ MRU-tail"]
    DLL --> E["Evict head on capacity overflow"]
    DLL --> A["Move accessed node to tail"]
```

---

## Easy JavaScript code

```js
// ── LRU Cache using Map (insertion-order preserved) ──────────────────
// JS Map iterates in insertion order, so the oldest key is map.keys().next().value
class LRUCache {
  constructor(capacity) {
    this.cap = capacity;
    this.map = new Map(); // key → value, in insertion/access order
  }

  get(key) {
    if (!this.map.has(key)) return -1;

    const val = this.map.get(key);
    // refresh: delete and re-insert to move to "most recently used" end
    this.map.delete(key);
    this.map.set(key, val);
    return val;
  }

  put(key, val) {
    if (this.map.has(key)) {
      this.map.delete(key); // remove old entry so we can re-insert at end
    } else if (this.map.size >= this.cap) {
      // evict least-recently-used: the first key in the Map
      const lruKey = this.map.keys().next().value;
      this.map.delete(lruKey);
    }

    this.map.set(key, val); // insert / refresh at most-recently-used end
  }
}

// Demo
const cache = new LRUCache(2);
cache.put(1, 1);   // cache: {1=1}
cache.put(2, 2);   // cache: {1=1, 2=2}
console.log(cache.get(1)); // 1   — key 1 is now MRU
cache.put(3, 3);   // evicts key 2 (LRU), cache: {1=1, 3=3}
console.log(cache.get(2)); // -1  — not found
cache.put(4, 4);   // evicts key 1 (LRU), cache: {3=3, 4=4}
console.log(cache.get(1)); // -1
console.log(cache.get(3)); // 3
console.log(cache.get(4)); // 4
```

---

## Dry run — capacity 2

| Operation | Map state (LRU → MRU) | Return |
|---|---|---|
| `put(1,1)` | `{1}` | — |
| `put(2,2)` | `{1, 2}` | — |
| `get(1)` | `{2, 1}` (1 refreshed) | `1` |
| `put(3,3)` | `{1, 3}` (2 evicted) | — |
| `get(2)` | `{1, 3}` | `-1` |

---

## Complexity

| Case | Time | Why |
|---|---|---|
| `get` | **O(1)** | Map lookup + delete + re-insert are all O(1) |
| `put` | **O(1)** | Same as get, plus optional eviction of first key |

Space: **O(capacity)** — the Map holds at most `capacity` entries.

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| LRU Cache (LC 146) | DLL + HashMap or Map trick | Medium |
| LFU Cache (LC 460) | Two maps + frequency DLL | Hard |
| Flatten a Multilevel Doubly Linked List (LC 430) | DFS / iterative pointer fix | Medium |
| Clone List with Random Pointer (LC 138) | Map old → new node | Medium |
| Design Browser History (LC 1472) | DLL with curr pointer | Medium |
| All O'one Data Structure (LC 432) | Frequency DLL + HashMap | Hard |

---

## 💡 Full Solutions

### LRU Cache (LC 146)

**Problem.** Design a cache with fixed capacity that supports `get(key)` and `put(key, val)` in `O(1)`. When capacity is exceeded, evict the least-recently-used key.

**Approach.**
- A JS `Map` iterates keys in insertion order, so the first key is the LRU one.
- On `get`, delete and re-insert the key to move it to the most-recently-used end.
- On `put`, refresh the key if present; otherwise evict `map.keys().next().value` when full, then insert.

```js
class LRUCache {
  constructor(capacity) {
    this.cap = capacity;
    this.map = new Map(); // key -> value, ordered LRU..MRU
  }
  get(key) {
    if (!this.map.has(key)) return -1;
    const val = this.map.get(key);
    this.map.delete(key);   // move to MRU end
    this.map.set(key, val);
    return val;
  }
  put(key, val) {
    if (this.map.has(key)) {
      this.map.delete(key);
    } else if (this.map.size >= this.cap) {
      const lru = this.map.keys().next().value; // oldest key
      this.map.delete(lru);
    }
    this.map.set(key, val);
  }
}

const c = new LRUCache(2);
c.put(1, 1); c.put(2, 2);
console.log(c.get(1)); // expected: 1
c.put(3, 3);           // evicts key 2
console.log(c.get(2)); // expected: -1
```

**Complexity.** Time `O(1)` per op, Space `O(capacity)`.

---

### LFU Cache (LC 460)

**Problem.** Design a cache with `get`/`put` in `O(1)` that evicts the least-frequently-used key; ties are broken by evicting the least-recently-used among the minimum frequency.

**Approach.**
- `keyToVal` and `keyToFreq` map each key to its value and access count.
- `freqToKeys` maps each frequency to an ordered `Set` of keys (insertion order gives LRU-within-freq).
- Track `minFreq`; on eviction remove the first key of `freqToKeys[minFreq]`.
- Any access bumps the key's frequency, moving it between the frequency buckets.

```js
class LFUCache {
  constructor(capacity) {
    this.cap = capacity;
    this.minFreq = 0;
    this.keyToVal = new Map();
    this.keyToFreq = new Map();
    this.freqToKeys = new Map(); // freq -> Set of keys (LRU..MRU)
  }
  _bump(key) {
    const f = this.keyToFreq.get(key);
    this.keyToFreq.set(key, f + 1);
    this.freqToKeys.get(f).delete(key);
    if (this.freqToKeys.get(f).size === 0) {
      this.freqToKeys.delete(f);
      if (this.minFreq === f) this.minFreq++;
    }
    if (!this.freqToKeys.has(f + 1)) this.freqToKeys.set(f + 1, new Set());
    this.freqToKeys.get(f + 1).add(key);
  }
  get(key) {
    if (!this.keyToVal.has(key)) return -1;
    this._bump(key);
    return this.keyToVal.get(key);
  }
  put(key, val) {
    if (this.cap === 0) return;
    if (this.keyToVal.has(key)) {
      this.keyToVal.set(key, val);
      this._bump(key);
      return;
    }
    if (this.keyToVal.size >= this.cap) {
      const keys = this.freqToKeys.get(this.minFreq);
      const evict = keys.values().next().value; // LRU at min freq
      keys.delete(evict);
      if (keys.size === 0) this.freqToKeys.delete(this.minFreq);
      this.keyToVal.delete(evict);
      this.keyToFreq.delete(evict);
    }
    this.keyToVal.set(key, val);
    this.keyToFreq.set(key, 1);
    if (!this.freqToKeys.has(1)) this.freqToKeys.set(1, new Set());
    this.freqToKeys.get(1).add(key);
    this.minFreq = 1;
  }
}

const lfu = new LFUCache(2);
lfu.put(1, 1); lfu.put(2, 2);
console.log(lfu.get(1)); // expected: 1  (freq of 1 becomes 2)
lfu.put(3, 3);           // evicts key 2 (freq 1, least frequent)
console.log(lfu.get(2)); // expected: -1
console.log(lfu.get(3)); // expected: 3
```

**Complexity.** Time `O(1)` per op, Space `O(capacity)`.

---

### Flatten a Multilevel Doubly Linked List (LC 430)

**Problem.** A doubly linked list where nodes also have a `child` pointer to another such list. Flatten it into a single-level doubly linked list, splicing each child list right after its parent node.

**Approach.**
- Walk the list. When a node has a `child`, splice the entire child list between the node and `node.next`.
- Connect `node.next = child`, `child.prev = node`, then find the tail of the child list and connect it to the original `node.next`.
- Clear `node.child` and continue. Iterative traversal handles arbitrary nesting because spliced children are visited in place.

```js
// Node model: { val, prev, next, child }
function flatten(head) {
  let curr = head;
  while (curr) {
    if (curr.child) {
      const next = curr.next;
      const child = curr.child;
      curr.next = child;
      child.prev = curr;
      curr.child = null;
      let tail = child;
      while (tail.next) tail = tail.next; // end of child list
      tail.next = next;
      if (next) next.prev = tail;
    }
    curr = curr.next;
  }
  return head;
}

// Build: 1 - 2 - 3, with 2.child = (7 - 8)
const n1 = { val: 1, prev: null, next: null, child: null };
const n2 = { val: 2, prev: n1, next: null, child: null };
const n3 = { val: 3, prev: n2, next: null, child: null };
n1.next = n2; n2.next = n3;
const c7 = { val: 7, prev: null, next: null, child: null };
const c8 = { val: 8, prev: c7, next: null, child: null };
c7.next = c8;
n2.child = c7;

let out = [], p = flatten(n1);
while (p) { out.push(p.val); p = p.next; }
console.log(out.join(' ')); // expected: 1 2 7 8 3
```

**Complexity.** Time `O(n)` over all nodes, Space `O(1)`.

---

### Clone List with Random Pointer (LC 138)

**Problem.** Deep-copy a linked list where each node has a `next` pointer and a `random` pointer that may point to any node or `null`.

**Approach.**
- First pass: create a clone of every node and store the mapping `original -> clone` in a `Map`.
- Second pass: wire up each clone's `next` and `random` by looking up the mapped clones.
- Using the map handles arbitrary `random` targets, including `null` and self-references.

```js
// Node model: { val, next, random }
function copyRandomList(head) {
  if (!head) return null;
  const map = new Map();
  let curr = head;
  while (curr) {
    map.set(curr, { val: curr.val, next: null, random: null });
    curr = curr.next;
  }
  curr = head;
  while (curr) {
    const clone = map.get(curr);
    clone.next = curr.next ? map.get(curr.next) : null;
    clone.random = curr.random ? map.get(curr.random) : null;
    curr = curr.next;
  }
  return map.get(head);
}

// Build: A -> B, A.random = B, B.random = B
const A = { val: 'A', next: null, random: null };
const B = { val: 'B', next: null, random: null };
A.next = B; A.random = B; B.random = B;

const copy = copyRandomList(A);
console.log(copy.val, copy.random.val);           // expected: A B
console.log(copy.next.val, copy.next.random.val); // expected: B B
console.log(copy !== A, copy.next !== B);         // expected: true true
```

**Complexity.** Time `O(n)`, Space `O(n)`.

---

### Design Browser History (LC 1472)

**Problem.** Implement browser history supporting `visit(url)`, `back(steps)`, and `forward(steps)`. Visiting clears all forward history.

**Approach.**
- Store visited URLs in an array with a `curr` index pointer.
- `visit` truncates any forward entries, pushes the new URL, and moves `curr` to it.
- `back`/`forward` clamp the index within valid bounds and return the current URL.

```js
class BrowserHistory {
  constructor(homepage) {
    this.stack = [homepage];
    this.curr = 0;
  }
  visit(url) {
    this.stack.length = this.curr + 1; // drop forward history
    this.stack.push(url);
    this.curr++;
  }
  back(steps) {
    this.curr = Math.max(0, this.curr - steps);
    return this.stack[this.curr];
  }
  forward(steps) {
    this.curr = Math.min(this.stack.length - 1, this.curr + steps);
    return this.stack[this.curr];
  }
}

const bh = new BrowserHistory('leetcode.com');
bh.visit('google.com');
bh.visit('facebook.com');
console.log(bh.back(1));    // expected: google.com
console.log(bh.back(1));    // expected: leetcode.com
console.log(bh.forward(1)); // expected: google.com
bh.visit('linkedin.com');   // clears forward history
console.log(bh.forward(2)); // expected: linkedin.com
console.log(bh.back(2));    // expected: leetcode.com
```

**Complexity.** Time `O(1)` per op (amortized), Space `O(n)`.

---

### All O'one Data Structure (LC 432)

**Problem.** Design a structure supporting `inc(key)`, `dec(key)`, `getMaxKey()`, and `getMinKey()`, all in `O(1)`. `inc` adds a key (from 0); `dec` removes the key when its count hits 0.

**Approach.**
- Maintain a doubly linked list of "count buckets" sorted by count; each bucket holds a `Set` of keys with that count.
- A `Map` from key to its bucket node gives `O(1)` access.
- `inc`/`dec` move a key to the adjacent (or newly created) bucket; empty buckets are unlinked. Max is the tail bucket, min is the head bucket.

```js
class Bucket {
  constructor(count) {
    this.count = count;
    this.keys = new Set();
    this.prev = null;
    this.next = null;
  }
}
class AllOne {
  constructor() {
    this.head = new Bucket(-Infinity); // sentinels
    this.tail = new Bucket(Infinity);
    this.head.next = this.tail;
    this.tail.prev = this.head;
    this.keyBucket = new Map();
  }
  _insertAfter(node, count) {
    const b = new Bucket(count);
    b.prev = node; b.next = node.next;
    node.next.prev = b; node.next = b;
    return b;
  }
  _remove(node) {
    node.prev.next = node.next;
    node.next.prev = node.prev;
  }
  inc(key) {
    if (!this.keyBucket.has(key)) {
      let first = this.head.next;
      if (first.count !== 1) first = this._insertAfter(this.head, 1);
      first.keys.add(key);
      this.keyBucket.set(key, first);
    } else {
      const cur = this.keyBucket.get(key);
      let next = cur.next;
      if (next.count !== cur.count + 1) next = this._insertAfter(cur, cur.count + 1);
      next.keys.add(key);
      this.keyBucket.set(key, next);
      cur.keys.delete(key);
      if (cur.keys.size === 0) this._remove(cur);
    }
  }
  dec(key) {
    if (!this.keyBucket.has(key)) return;
    const cur = this.keyBucket.get(key);
    if (cur.count === 1) {
      this.keyBucket.delete(key);
    } else {
      let prev = cur.prev;
      if (prev.count !== cur.count - 1) prev = this._insertAfter(cur.prev, cur.count - 1);
      prev.keys.add(key);
      this.keyBucket.set(key, prev);
    }
    cur.keys.delete(key);
    if (cur.keys.size === 0) this._remove(cur);
  }
  getMaxKey() {
    return this.tail.prev === this.head ? '' : this.tail.prev.keys.values().next().value;
  }
  getMinKey() {
    return this.head.next === this.tail ? '' : this.head.next.keys.values().next().value;
  }
}

const all = new AllOne();
all.inc('a'); all.inc('b'); all.inc('b');
console.log(all.getMaxKey()); // expected: b
console.log(all.getMinKey()); // expected: a
all.inc('a'); all.inc('a');   // a now has count 3
console.log(all.getMaxKey()); // expected: a
all.dec('a'); all.dec('a');   // a back to count 1
console.log(all.getMinKey()); // expected: a  (or b; both count 1, a returned)
```

**Complexity.** Time `O(1)` per op, Space `O(n)` in number of distinct keys.

---

## When to use / avoid

- Use DLL + HashMap whenever you need **O(1) ordered eviction** — it is the canonical cache pattern.
- Use JS's built-in `Map` for an elegant O(1) LRU without manually wiring `prev/next` pointers — valid in interviews if you explain insertion-order semantics.
- Avoid a plain object/array for LRU — eviction becomes O(n).
- For LFU, a plain `Map` is not enough; you need a secondary map keyed by frequency.
