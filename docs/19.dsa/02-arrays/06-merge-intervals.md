---
id: arrays-merge-intervals
title: Merge Intervals
sidebar_label: "6. Merge Intervals"
---

# 📅 Merge Intervals

> **Definition:** The merge-intervals pattern sorts a list of `[start, end]` pairs by start time, then makes a single greedy pass to collapse any overlapping spans into the minimum number of non-overlapping intervals.

**Real-world analogy:** Squeezing overlapping calendar events into a single busy block. If one meeting ends at 3 pm and another starts at 2 pm, they overlap — you mark yourself busy from the first start to the later end.

---

## How it works

1. Sort intervals by their start value.
2. Take the first interval as the current "open" interval.
3. For each subsequent interval:
   - If its start is **within** the open interval (i.e., `start <= open.end`), extend `open.end = max(open.end, end)`.
   - Otherwise, the open interval is closed — push it to results and open a new one.
4. After the loop, push the last open interval.

---

## Visual flow

```mermaid
flowchart TD
    Sort["Sort intervals by start"] --> Init["open = intervals[0]"]
    Init --> Loop["For each next interval"]
    Loop --> Overlap{"next.start <= open.end?"}
    Overlap -->|Yes| Extend["open.end = max(open.end, next.end)"]
    Overlap -->|No| Push["Push open to result, open = next"]
    Extend --> Loop
    Push --> Loop
    Loop --> Last["Push final open to result"]
    Last --> End(["Return result"])
```

---

## Easy JavaScript code

```js
function mergeIntervals(intervals) {
  if (intervals.length === 0) return [];

  // Step 1: sort by start time
  intervals.sort((a, b) => a[0] - b[0]);

  const result = [];
  let [openStart, openEnd] = intervals[0]; // current open interval

  for (let i = 1; i < intervals.length; i++) {
    const [start, end] = intervals[i];

    if (start <= openEnd) {
      // Overlap: extend the current interval if needed
      openEnd = Math.max(openEnd, end);
    } else {
      // No overlap: close the current interval, open a new one
      result.push([openStart, openEnd]);
      openStart = start;
      openEnd = end;
    }
  }

  result.push([openStart, openEnd]); // push the last open interval
  return result;
}

// Insert interval into a sorted, non-overlapping list
function insertInterval(intervals, newInterval) {
  const result = [];
  let i = 0;
  const n = intervals.length;

  // Add all intervals that end before the new one starts
  while (i < n && intervals[i][1] < newInterval[0]) {
    result.push(intervals[i++]);
  }

  // Merge all overlapping intervals with newInterval
  while (i < n && intervals[i][0] <= newInterval[1]) {
    newInterval[0] = Math.min(newInterval[0], intervals[i][0]);
    newInterval[1] = Math.max(newInterval[1], intervals[i][1]);
    i++;
  }
  result.push(newInterval);

  // Add the rest
  while (i < n) result.push(intervals[i++]);

  return result;
}

console.log(mergeIntervals([[1,3],[2,6],[8,10],[15,18]]));
// [[1,6],[8,10],[15,18]]
console.log(insertInterval([[1,3],[6,9]], [2,5]));
// [[1,5],[6,9]]
```

---

## Dry run — `mergeIntervals([[1,3],[2,6],[8,10],[15,18]])`

| i | interval | openStart | openEnd | result |
|---|---|---|---|---|
| - | - | 1 | 3 | `[]` |
| 1 | `[2,6]` | 1 | **6** (overlap) | `[]` |
| 2 | `[8,10]` | **8** | **10** (no overlap, push) | `[[1,6]]` |
| 3 | `[15,18]` | **15** | **18** (no overlap, push) | `[[1,6],[8,10]]` |
| end | - | - | - | `[[1,6],[8,10],[15,18]]` ✅ |

---

## Complexity

| Case | Time | Why |
|---|---|---|
| Sort | **O(n log n)** | standard comparison sort |
| Merge pass | O(n) | single linear scan |
| Total | **O(n log n)** | sort dominates |

**Space:** O(n) for the result array; O(log n) sort stack.

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Merge overlapping intervals | Sort by start, greedily extend `openEnd` when overlap detected | Medium |
| Insert interval | Three-phase scan: before, overlap, after; merge during the overlap phase | Medium |
| Non-overlapping intervals (min removals) | Greedy: sort by end, keep interval if it starts after previous end | Medium |
| Meeting rooms I — can attend all? | Sort by start, check if any `intervals[i].start < intervals[i-1].end` | Easy |
| Meeting rooms II — min rooms needed | Sort starts and ends separately, use two-pointer to count peak overlaps | Medium |

---

## When to use / avoid

- Use any time you have a list of ranges and need to find overlaps, gaps, or a merged timeline.
- Use for scheduling, calendar conflicts, and "minimum platforms/rooms" problems.
- Avoid when order of insertion must be preserved — sort destroys original order.

**Next:** [Matrix / 2D →](./07-matrix-2d.md)
