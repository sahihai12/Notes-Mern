---
id: stack-design
title: Stack Design
sidebar_label: 3. Stack Design
---

# 🎛️ Stack Design

> **Definition:** Stack design problems ask you to build a stack that supports extra operations — like `getMin()` or `getMax()` — all in **O(1)** time, or to simulate a stack using other data structures (queues).

**Real-world analogy:** A spring-loaded plate dispenser in a cafeteria is a plain stack. Now imagine one that also has a small digital display showing the lightest plate available at all times, without looking through every plate — that is a Min Stack.

---

## How it works — Min Stack

The trick is to maintain a **second "min stack"** in parallel:

1. On `push(x)`: push `x` to the main stack. Push `min(x, minStack.top)` to the min stack.
2. On `pop()`: pop from both stacks simultaneously.
3. On `getMin()`: return the top of the min stack — it always reflects the minimum of the current main stack.

The second stack shadows every state of the main stack, so `getMin` is always O(1).

---

## Visual flow

```mermaid
flowchart TD
    Push["push(x)"] --> PushMain["mainStack.push(x)"]
    PushMain --> CalcMin["newMin = min(x, top of minStack)"]
    CalcMin --> PushMin["minStack.push(newMin)"]

    Pop["pop()"] --> PopMain["mainStack.pop()"]
    PopMain --> PopMin["minStack.pop()"]

    GetMin["getMin()"] --> ReturnMin["return top of minStack"]
```

---

## Easy JavaScript code

```js
class MinStack {
  constructor() {
    this.stack = [];    // main stack
    this.minStack = []; // parallel stack tracking the running minimum
  }

  push(val) {
    this.stack.push(val);
    // the new minimum is either val itself or whatever the current min is
    const currentMin = this.minStack.length > 0
      ? this.minStack.at(-1)
      : Infinity;
    this.minStack.push(Math.min(val, currentMin));
  }

  pop() {
    this.stack.pop();
    this.minStack.pop(); // keep both stacks in sync
  }

  top() {
    return this.stack.at(-1);
  }

  getMin() {
    return this.minStack.at(-1); // O(1) — always ready at the top
  }
}

const ms = new MinStack();
ms.push(5);
ms.push(3);
ms.push(7);
console.log(ms.getMin()); // 3
ms.pop();                 // remove 7
console.log(ms.getMin()); // 3
ms.pop();                 // remove 3
console.log(ms.getMin()); // 5
```

---

## Dry run — `push(5), push(3), push(7), pop()`

| Operation | mainStack | minStack | getMin() |
|---|---|---|---|
| `push(5)` | `[5]` | `[5]` | 5 |
| `push(3)` | `[5, 3]` | `[5, 3]` | 3 |
| `push(7)` | `[5, 3, 7]` | `[5, 3, 3]` | 3 |
| `pop()` | `[5, 3]` | `[5, 3]` | 3 |
| `pop()` | `[5]` | `[5]` | 5 |

---

## Complexity

| Operation | Time | Space | Why |
|---|---|---|---|
| `push` | O(1) | — | Simple array push on two stacks |
| `pop` | O(1) | — | Simple array pop on two stacks |
| `top` | O(1) | — | Read last element |
| `getMin` | **O(1)** | — | Read top of minStack |
| Total space | — | O(n) | Two arrays of size n |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Min Stack (LC 155) | Parallel min-tracking stack | Medium |
| Max Stack (LC 716) | Parallel max-tracking stack; same idea | Hard |
| Implement Stack using Queues (LC 225) | Push: enqueue then rotate n-1 times | Easy |
| Implement Queue using Stacks (LC 232) | Two stacks: input + output; lazy transfer | Easy |

---

## 💡 Full Solutions

### Min Stack (LC 155)

**Problem.** Design a stack supporting `push`, `pop`, `top`, and retrieving the minimum element (`getMin`), all in constant time.

**Approach.**
- Keep a second parallel stack that stores the running minimum at each level.
- On `push(x)`, push `min(x, currentMin)` onto the min stack.
- On `pop`, pop both stacks together so `minStack` always mirrors the current state; `getMin` just reads its top.

```js
class MinStack {
  constructor() {
    this.stack = [];
    this.minStack = []; // running minimum, one entry per element
  }
  push(val) {
    this.stack.push(val);
    const curMin = this.minStack.length ? this.minStack.at(-1) : Infinity;
    this.minStack.push(Math.min(val, curMin)); // shadow the min
  }
  pop() {
    this.stack.pop();
    this.minStack.pop(); // keep both in sync
  }
  top() {
    return this.stack.at(-1);
  }
  getMin() {
    return this.minStack.at(-1); // O(1) read
  }
}

const ms = new MinStack();
ms.push(-2); ms.push(0); ms.push(-3);
console.log(ms.getMin()); // expected: -3
ms.pop();
console.log(ms.top(), ms.getMin()); // expected: 0 -2
```

**Complexity.** Time `O(1)` per operation, Space `O(n)`.

---

### Max Stack (LC 716)

**Problem.** Design a stack that also supports `peekMax` (return the max) and `popMax` (remove and return the max element; if there are ties, remove the topmost one).

**Approach.**
- `peekMax` is O(1) using a parallel max stack (same trick as Min Stack).
- `popMax` is the hard part: pop elements onto a temporary buffer until the max is on top, remove it, then push the buffered elements back (which recomputes their max entries). This makes `popMax` O(n) but keeps the code simple and correct.

```js
class MaxStack {
  constructor() {
    this.stack = [];
    this.maxStack = []; // running maximum, parallel to stack
  }
  push(x) {
    this.stack.push(x);
    const curMax = this.maxStack.length ? this.maxStack.at(-1) : -Infinity;
    this.maxStack.push(Math.max(x, curMax));
  }
  pop() {
    this.maxStack.pop();
    return this.stack.pop();
  }
  top() {
    return this.stack.at(-1);
  }
  peekMax() {
    return this.maxStack.at(-1); // O(1)
  }
  popMax() {
    const max = this.peekMax();
    const buffer = [];
    // unwind until the topmost occurrence of max is exposed
    while (this.top() !== max) buffer.push(this.pop());
    this.pop(); // remove the max itself
    // restore the buffered elements (order preserved) via push
    while (buffer.length) this.push(buffer.pop());
    return max;
  }
}

const s = new MaxStack();
s.push(5); s.push(1); s.push(5);
console.log(s.top());     // expected: 5
console.log(s.popMax());  // expected: 5 (removes the top 5)
console.log(s.top());     // expected: 1
console.log(s.peekMax()); // expected: 5
```

**Complexity.** Time `O(1)` for `push`/`pop`/`top`/`peekMax`, `O(n)` for `popMax`. Space `O(n)`. (An optimal O(log n) `popMax` uses a balanced BST + doubly linked list; omitted for readability.)

---

### Implement Stack using Queues (LC 225)

**Problem.** Implement a LIFO stack (`push`, `pop`, `top`, `empty`) using only standard FIFO queue operations.

**Approach.**
- Use a single queue. On `push(x)`, enqueue `x`, then rotate the queue by dequeuing and re-enqueuing the previous `n-1` elements.
- After rotation the newest element sits at the front, so `pop`/`top`/`empty` become trivial O(1) FIFO reads. This is the "push-heavy" design.

```js
class MyStack {
  constructor() {
    this.q = []; // used as a FIFO: push() enqueues, shift() dequeues
  }
  push(x) {
    this.q.push(x);
    // rotate so the new element moves to the front
    let n = this.q.length - 1;
    while (n-- > 0) this.q.push(this.q.shift());
  }
  pop() {
    return this.q.shift(); // front is the most-recently pushed
  }
  top() {
    return this.q[0];
  }
  empty() {
    return this.q.length === 0;
  }
}

const st = new MyStack();
st.push(1); st.push(2);
console.log(st.top());   // expected: 2
console.log(st.pop());   // expected: 2
console.log(st.empty()); // expected: false
```

**Complexity.** Time `O(n)` for `push`, `O(1)` for `pop`/`top`/`empty`. Space `O(n)`.

---

### Implement Queue using Stacks (LC 232)

**Problem.** Implement a FIFO queue (`push`, `pop`, `peek`, `empty`) using only two LIFO stacks.

**Approach.**
- Keep an `input` stack and an `output` stack.
- `push` always goes onto `input`. For `pop`/`peek`, if `output` is empty, pour all of `input` into `output`, which reverses the order so the oldest element ends up on top.
- Each element is moved at most once, giving amortized O(1) per operation.

```js
class MyQueue {
  constructor() {
    this.input = [];  // newest elements land here
    this.output = []; // reversed order; oldest on top
  }
  push(x) {
    this.input.push(x);
  }
  _transfer() {
    if (this.output.length === 0) {
      while (this.input.length) this.output.push(this.input.pop());
    }
  }
  pop() {
    this._transfer();
    return this.output.pop(); // oldest element
  }
  peek() {
    this._transfer();
    return this.output.at(-1);
  }
  empty() {
    return this.input.length === 0 && this.output.length === 0;
  }
}

const q = new MyQueue();
q.push(1); q.push(2);
console.log(q.peek());  // expected: 1
console.log(q.pop());   // expected: 1
console.log(q.empty()); // expected: false
```

**Complexity.** Time amortized `O(1)` per operation (worst case `O(n)` on a `pop`/`peek` that triggers a transfer). Space `O(n)`.

---

## When to use / avoid

- Use the parallel-stack trick any time you need O(1) auxiliary queries (min, max, median snapshot) on a stack.
- Use "stack from queues" / "queue from stacks" patterns when a system gives you only one primitive (common in systems design interviews).
- Avoid the naive approach of scanning the whole stack for min/max — that is O(n) per query and will TLE.
