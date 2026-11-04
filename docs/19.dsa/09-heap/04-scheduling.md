---
id: heap-scheduling
title: Scheduling
sidebar_label: 4. Scheduling
---

# 🗓️ Scheduling

> **Definition:** Scheduling problems assign tasks to resources (CPU slots, rooms, workers) subject to constraints like cooldown periods or non-overlap. A **min-heap on end-times** lets you greedily match freed resources to the next task in O(log n) per event, giving overall **O(n log n)** solutions.

**Real-world analogy:** A hotel booking desk. A new guest needs a room. Rather than checking every room, the desk keeps a priority queue of "next checkout time." It peeks at the earliest checkout — if it's before the new arrival, that room is reused. Otherwise, open a new room.

---

## How it works

1. **Meeting Rooms II (minimum rooms):** Sort meetings by start time. Use a min-heap of end-times for rooms in use. For each meeting, if the heap's min end-time `<=` current start, pop it (room reused). Push the new end-time. Answer is the heap's maximum size ever reached.
2. **Task Scheduler (cooldown):** Count task frequencies. Always process the most-frequent idle task next. Use a max-heap of `(count, task)`. After executing, cool it down — put it in a "waiting" queue for `n` cycles, then re-add to the heap.
3. **CPU Scheduling (shortest job first):** Min-heap on job duration. Always pick the shortest available job to minimize average wait time.

---

## Visual flow

```mermaid
flowchart TD
    Sort["Sort meetings by start time"] --> ForEach["For each meeting m"]
    ForEach --> Peek{"Min end-time in heap\n<= m.start ?"}
    Peek -->|Yes| Reuse["Pop: reuse that room"]
    Peek -->|No| NewRoom["Allocate new room"]
    Reuse --> PushEnd["Push m.end into heap"]
    NewRoom --> PushEnd
    PushEnd --> More{"More meetings?"}
    More -->|Yes| ForEach
    More -->|No| Answer["Answer = heap.size()"]
```

---

## Easy JavaScript code

```js
// Meeting Rooms II — minimum number of rooms needed
// intervals[i] = [start, end]
function minMeetingRooms(intervals) {
  if (!intervals.length) return 0;

  // sort by start time
  intervals.sort((a, b) => a[0] - b[0]);

  // min-heap of room end-times (simulate with sorted array for clarity)
  const endTimes = new MinHeap();

  for (const [start, end] of intervals) {
    // if the earliest-ending room is free, reuse it
    if (endTimes.size() > 0 && endTimes.peek() <= start) {
      endTimes.pop();
    }
    endTimes.push(end); // assign this meeting to a room
  }

  return endTimes.size(); // rooms in use = answer
}

// MinHeap (same 30-line class as in 01-core.md)
class MinHeap {
  constructor() { this.h = []; }
  peek() { return this.h[0]; }
  size() { return this.h.length; }
  push(v) {
    this.h.push(v);
    let i = this.h.length - 1;
    while (i > 0) {
      const p = Math.floor((i - 1) / 2);
      if (this.h[p] <= this.h[i]) break;
      [this.h[p], this.h[i]] = [this.h[i], this.h[p]]; i = p;
    }
  }
  pop() {
    if (this.h.length === 1) return this.h.pop();
    const m = this.h[0]; this.h[0] = this.h.pop();
    let i = 0;
    while (true) {
      let s = i, l = 2*i+1, r = 2*i+2;
      if (l < this.h.length && this.h[l] < this.h[s]) s = l;
      if (r < this.h.length && this.h[r] < this.h[s]) s = r;
      if (s === i) break;
      [this.h[s], this.h[i]] = [this.h[i], this.h[s]]; i = s;
    }
    return m;
  }
}

console.log(minMeetingRooms([[0,30],[5,10],[15,20]])); // 2
console.log(minMeetingRooms([[7,10],[2,4]]));           // 1
```

---

## Dry run — `[[0,30],[5,10],[15,20]]`

| Meeting | Heap before | Reuse? | Heap after |
|---|---|---|---|
| `[0,30]` | `[]` | No | `[30]` |
| `[5,10]` | `[30]` | No (30 > 5) | `[10, 30]` |
| `[15,20]` | `[10, 30]` | Yes `(10 <= 15)`, pop 10 | `[20, 30]` |

Result: heap size = **2** rooms needed.

---

## Complexity

| Problem | Time | Space |
|---|---|---|
| Meeting Rooms II | **O(n log n)** | O(n) |
| Task Scheduler | **O(n log n)** | O(n) |
| CPU Scheduling (SJF) | **O(n log n)** | O(n) |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Meeting Rooms II (LC 253) | Min-heap of end-times | Medium |
| Task Scheduler (LC 621) | Max-heap + cooldown queue | Medium |
| Reorganize String (LC 767) | Max-heap, alternate most-frequent chars | Medium |
| Course Schedule III (LC 630) | Max-heap of durations, greedy swap | Hard |
| Find Minimum Time to Finish All Jobs (LC 1723) | Heap-based backtracking | Hard |
| Single-Threaded CPU (LC 1834) | Min-heap, sort by enqueue time | Medium |

---

## When to use / avoid

- Use for any problem asking "minimum resources" or "earliest possible completion."
- The heap tracks **resource availability** (end-times) — not the tasks themselves.
- Avoid if the schedule is fixed (no choices) — a simple scan or diff-array is faster.

**Next:** [Running Statistics →](./05-running-statistics.md)
