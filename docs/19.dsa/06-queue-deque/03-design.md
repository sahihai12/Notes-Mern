---
id: queue-design
title: Queue Design
sidebar_label: 3. Queue Design
---

# 🎡 Queue Design

> **Definition:** Designing a queue from scratch tests your understanding of memory layout and amortised complexity. Three classic patterns appear in interviews: the **circular (ring) buffer**, the **two-stack queue**, and **priority queue** usage.

**Real-world analogy:** A circular conveyor belt at a sushi restaurant — the belt wraps around so no slot is ever wasted, new plates are added at the back, and diners take from the front.

---

## How it works

**Circular queue (ring buffer)**

1. Maintain `head`, `tail`, and `size` pointers inside a fixed-length array.
2. Enqueue: write to `arr[tail]`, advance `tail = (tail + 1) % capacity`.
3. Dequeue: read `arr[head]`, advance `head = (head + 1) % capacity`.
4. Full when `size === capacity`; empty when `size === 0`.

**Queue using two stacks**

1. `inbox` receives all enqueues.
2. `outbox` serves all dequeues. When `outbox` is empty, pour all of `inbox` into `outbox` (reversing order). Each element crosses once → O(1) amortised dequeue.

---

## Visual flow

```mermaid
flowchart TD
    Enq["enqueue(val)"] --> Full{"size == capacity?"}
    Full -->|Yes| Err["Return false (full)"]
    Full -->|No| Write["arr[tail] = val"]
    Write --> AdvT["tail = (tail+1) % cap, size++"]
    AdvT --> Done1(["Done ✅"])

    Deq["dequeue()"] --> Empty{"size == 0?"}
    Empty -->|Yes| Err2["Return -1 (empty)"]
    Empty -->|No| Read["val = arr[head]"]
    Read --> AdvH["head = (head+1) % cap, size--"]
    AdvH --> Done2(["Return val ✅"])
```

---

## Easy JavaScript code

```js
// Circular Queue — fixed-size ring buffer
class CircularQueue {
  constructor(capacity) {
    this.cap  = capacity;
    this.buf  = new Array(capacity); // fixed array — no resizing
    this.head = 0; // index of next dequeue
    this.tail = 0; // index of next enqueue
    this.size = 0;
  }

  // Add element to back — O(1)
  enqueue(val) {
    if (this.size === this.cap) return false; // full
    this.buf[this.tail] = val;
    this.tail = (this.tail + 1) % this.cap;  // wrap around
    this.size++;
    return true;
  }

  // Remove element from front — O(1)
  dequeue() {
    if (this.size === 0) return -1; // empty
    const val = this.buf[this.head];
    this.head = (this.head + 1) % this.cap;  // wrap around
    this.size--;
    return val;
  }

  // Peek front without removing — O(1)
  front() {
    return this.size === 0 ? -1 : this.buf[this.head];
  }

  isEmpty() { return this.size === 0; }
  isFull()  { return this.size === this.cap; }
}

const q = new CircularQueue(3);
q.enqueue(1); // true
q.enqueue(2); // true
q.enqueue(3); // true
q.enqueue(4); // false — full
console.log(q.dequeue()); // 1
q.enqueue(4);             // true — slot freed
console.log(q.front());   // 2
```

---

## Dry run — capacity 3

| Operation | head | tail | size | Buffer |
|-----------|------|------|------|--------|
| start | 0 | 0 | 0 | `[_,_,_]` |
| enqueue(1) | 0 | 1 | 1 | `[1,_,_]` |
| enqueue(2) | 0 | 2 | 2 | `[1,2,_]` |
| enqueue(3) | 0 | 0 | 3 | `[1,2,3]` — full |
| dequeue() → 1 | 1 | 0 | 2 | `[_,2,3]` |
| enqueue(4) | 1 | 1 | 3 | `[4,2,3]` — wraps ✅ |

---

## Complexity

| Structure | Enqueue | Dequeue | Space |
|-----------|---------|---------|-------|
| Circular Queue | O(1) | O(1) | O(capacity) |
| Two-Stack Queue | O(1) | O(1) amortised | O(n) |
| Priority Queue (min-heap) | O(log n) | O(log n) | O(n) |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---------|---------------|------------|
| Design Circular Queue (LeetCode 622) | Ring buffer with head/tail/size | Medium |
| Implement Queue using Stacks (LeetCode 232) | Two-stack, lazy transfer to outbox | Easy |
| Implement Stack using Queues (LeetCode 225) | Rotate queue after each push | Easy |
| Design Hit Counter | Sliding-window queue, evict old timestamps | Medium |
| Task Scheduler | Frequency counting + greedy with priority queue | Medium |
| Find Median from Data Stream | Two heaps (max-heap + min-heap) | Hard |

---

## 💡 Full Solutions

### Design Circular Queue (LeetCode 622)

**Problem.** Implement a fixed-capacity FIFO queue supporting `enQueue`, `deQueue`, `Front`, `Rear`, `isEmpty`, and `isFull`, all in `O(1)`.

**Approach.**

- Store elements in a fixed array with `head`, `tail`, and `count`.
- `enQueue` writes at `tail` then advances `tail = (tail + 1) % cap`.
- `deQueue` advances `head = (head + 1) % cap`; `Rear` reads index `(tail - 1 + cap) % cap`.

```js
class MyCircularQueue {
  constructor(k) {
    this.cap = k;
    this.buf = new Array(k);
    this.head = 0;   // index of front element
    this.tail = 0;   // index where next element is written
    this.count = 0;
  }
  enQueue(val) {
    if (this.isFull()) return false;
    this.buf[this.tail] = val;
    this.tail = (this.tail + 1) % this.cap; // wrap around
    this.count++;
    return true;
  }
  deQueue() {
    if (this.isEmpty()) return false;
    this.head = (this.head + 1) % this.cap; // drop front
    this.count--;
    return true;
  }
  Front() { return this.isEmpty() ? -1 : this.buf[this.head]; }
  Rear()  { return this.isEmpty() ? -1 : this.buf[(this.tail - 1 + this.cap) % this.cap]; }
  isEmpty() { return this.count === 0; }
  isFull()  { return this.count === this.cap; }
}

const cq = new MyCircularQueue(3);
console.log(cq.enQueue(1)); // true
console.log(cq.enQueue(2)); // true
console.log(cq.enQueue(3)); // true
console.log(cq.enQueue(4)); // false — full
console.log(cq.Rear());     // 3
console.log(cq.isFull());   // true
console.log(cq.deQueue());  // true
console.log(cq.enQueue(4)); // true
console.log(cq.Rear());     // 4
```

**Complexity.** Time `O(1)` per operation, Space `O(k)`.

---

### Implement Queue using Stacks (LeetCode 232)

**Problem.** Implement a FIFO queue (`push`, `pop`, `peek`, `empty`) using only two LIFO stacks.

**Approach.**

- `push` always lands in the `inbox` stack.
- `pop`/`peek` read from `outbox`; when `outbox` is empty, pour all of `inbox` into it (reversing order).
- Each element is moved at most once, so dequeue is `O(1)` amortised.

```js
class MyQueue {
  constructor() {
    this.inbox = [];  // newest pushes
    this.outbox = []; // reversed order, ready to pop
  }
  push(x) { this.inbox.push(x); }
  _shift() {
    if (this.outbox.length === 0) {
      while (this.inbox.length) this.outbox.push(this.inbox.pop());
    }
  }
  pop() { this._shift(); return this.outbox.pop(); }
  peek() { this._shift(); return this.outbox[this.outbox.length - 1]; }
  empty() { return this.inbox.length === 0 && this.outbox.length === 0; }
}

const q = new MyQueue();
q.push(1);
q.push(2);
console.log(q.peek());  // 1
console.log(q.pop());   // 1
console.log(q.empty()); // false
console.log(q.pop());   // 2
console.log(q.empty()); // true
```

**Complexity.** Time `O(1)` amortised per operation, Space `O(n)`.

---

### Implement Stack using Queues (LeetCode 225)

**Problem.** Implement a LIFO stack (`push`, `pop`, `top`, `empty`) using a single FIFO queue.

**Approach.**

- Push the new value, then rotate the queue so the newest element moves to the front.
- After rotation the front of the queue is always the top of the stack, making `pop`/`top` `O(1)`.
- Push costs `O(n)` because of the rotation.

```js
class MyStack {
  constructor() { this.q = []; } // used as a FIFO queue (push=enqueue, shift=dequeue)
  push(x) {
    this.q.push(x);
    // rotate everything before x to the back so x sits at the front
    for (let i = this.q.length - 1; i > 0; i--) this.q.push(this.q.shift());
  }
  pop() { return this.q.shift(); }
  top() { return this.q[0]; }
  empty() { return this.q.length === 0; }
}

const s = new MyStack();
s.push(1);
s.push(2);
console.log(s.top());   // 2
console.log(s.pop());   // 2
console.log(s.pop());   // 1
console.log(s.empty()); // true
```

**Complexity.** Time `O(n)` push, `O(1)` pop/top, Space `O(n)`.

---

### Design Hit Counter

**Problem.** Design a counter that records hits by timestamp and, given a time `t`, returns how many hits occurred in the past 300 seconds (window `(t - 300, t]`).

**Approach.**

- Keep a queue of timestamps in arrival order.
- On `hit(t)`, push `t`. On `getHits(t)`, evict every timestamp `<= t - 300` from the front.
- Because timestamps are monotonic, each hit is enqueued and dequeued once — `O(1)` amortised.

```js
class HitCounter {
  constructor() { this.q = []; this.head = 0; } // head avoids costly shift()
  hit(timestamp) { this.q.push(timestamp); }
  getHits(timestamp) {
    // drop hits that are 300+ seconds old
    while (this.head < this.q.length && this.q[this.head] <= timestamp - 300) {
      this.head++;
    }
    return this.q.length - this.head;
  }
}

const hc = new HitCounter();
hc.hit(1);
hc.hit(2);
hc.hit(3);
console.log(hc.getHits(4));   // 3 — all within window
hc.hit(300);
console.log(hc.getHits(300)); // 4 — hits at 1,2,3,300 all in (0, 300]
console.log(hc.getHits(301)); // 3 — hit at 1 expired
```

**Complexity.** Time `O(1)` amortised per call, Space `O(n)` hits in the window.

---

### Task Scheduler

**Problem.** Given task labels and a cooldown `n`, identical tasks must be at least `n` intervals apart. Return the minimum number of intervals (including idle slots) to finish all tasks.

**Approach.**

- Only the most frequent task drives the schedule length.
- Let `maxFreq` be the highest frequency and `maxCount` how many tasks share it. Arrange `maxFreq - 1` blocks of size `n + 1`, then append the `maxCount` tail tasks.
- The answer is `max(tasks.length, (maxFreq - 1) * (n + 1) + maxCount)` — the `tasks.length` term covers the case where there are enough distinct tasks to fill every idle slot.

```js
function leastInterval(tasks, n) {
  const freq = new Map();
  for (const t of tasks) freq.set(t, (freq.get(t) || 0) + 1);

  let maxFreq = 0;
  for (const f of freq.values()) maxFreq = Math.max(maxFreq, f);

  let maxCount = 0; // how many tasks hit that max frequency
  for (const f of freq.values()) if (f === maxFreq) maxCount++;

  const slots = (maxFreq - 1) * (n + 1) + maxCount;
  return Math.max(tasks.length, slots);
}

console.log(leastInterval(['A','A','A','B','B','B'], 2)); // 8 -> A B _ A B _ A B
console.log(leastInterval(['A','A','A','B','B','B'], 0)); // 6 -> no cooldown
console.log(leastInterval(['A','A','A','A','A','A','B','C','D','E','F','G'], 2)); // 16
```

**Complexity.** Time `O(n)` over the tasks, Space `O(1)` (at most 26 distinct labels).

---

### Find Median from Data Stream

**Problem.** Support `addNum(x)` on a growing stream and `findMedian()` returning the current median in better than linear time per query.

**Approach.**

- Keep two heaps: a max-heap `lo` for the smaller half and a min-heap `hi` for the larger half.
- Always push to `lo`, move its top to `hi`, then rebalance so `lo.size` is `hi.size` or one more.
- Median is `lo.top()` when sizes differ, else the average of both tops. A compact binary heap is implemented inline below.

```js
// Minimal binary heap; pass a comparator (a,b) => negative if a has higher priority.
class Heap {
  constructor(cmp) { this.a = []; this.cmp = cmp; }
  size() { return this.a.length; }
  peek() { return this.a[0]; }
  push(v) {
    const a = this.a; a.push(v);
    let i = a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.cmp(a[i], a[p]) < 0) { [a[i], a[p]] = [a[p], a[i]]; i = p; }
      else break;
    }
  }
  pop() {
    const a = this.a, top = a[0], last = a.pop();
    if (a.length) {
      a[0] = last;
      let i = 0;
      for (;;) {
        let l = 2 * i + 1, r = 2 * i + 2, best = i;
        if (l < a.length && this.cmp(a[l], a[best]) < 0) best = l;
        if (r < a.length && this.cmp(a[r], a[best]) < 0) best = r;
        if (best === i) break;
        [a[i], a[best]] = [a[best], a[i]]; i = best;
      }
    }
    return top;
  }
}

class MedianFinder {
  constructor() {
    this.lo = new Heap((x, y) => y - x); // max-heap: largest of small half on top
    this.hi = new Heap((x, y) => x - y); // min-heap: smallest of large half on top
  }
  addNum(num) {
    this.lo.push(num);
    this.hi.push(this.lo.pop());        // funnel largest small-half value across
    if (this.hi.size() > this.lo.size()) this.lo.push(this.hi.pop()); // keep lo >= hi
  }
  findMedian() {
    if (this.lo.size() > this.hi.size()) return this.lo.peek();
    return (this.lo.peek() + this.hi.peek()) / 2;
  }
}

const mf = new MedianFinder();
mf.addNum(1);
mf.addNum(2);
console.log(mf.findMedian()); // 1.5
mf.addNum(3);
console.log(mf.findMedian()); // 2
```

**Complexity.** Time `O(log n)` per `addNum`, `O(1)` per `findMedian`, Space `O(n)`.

---

## When to use / avoid

- Use a **circular queue** when you need a fixed-memory, constant-time FIFO (network buffers, OS job schedulers).
- Use a **two-stack queue** in interviews to show O(1) amortised dequeue without a linked list.
- Use a **priority queue** (min/max heap) when order matters by priority, not insertion time — scheduling, Dijkstra, top-K problems.
- Avoid a plain array with `shift()` for any queue that dequeues frequently — it is O(n) per call.
