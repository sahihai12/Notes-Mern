---
id: greedy-interval
title: Interval Greedy
sidebar_label: 3. Interval Greedy
---

# 📐 Interval Greedy

> **Definition:** Interval greedy problems operate on a list of `[start, end]` segments. The greedy key varies by goal: sort by **end** to maximise non-overlapping selections, sort by **start** to sweep and merge, or sort by **end** again to minimise arrows. All share the same skeleton — sort, then scan with one pointer tracking the last commitment.

**Real-world analogy:** A cinema scheduling manager who wants to show as many films as possible in a single hall — always commits to the film that ends soonest, leaving the most remaining screen time.

---

## How it works

1. **Non-overlapping Intervals (min removals)** — sort by end; greedily keep intervals that don't overlap the last kept one; every skipped interval is a removal.
2. **Partition Labels** — record the last occurrence of each character; scan left-to-right, extend the current partition boundary to `lastIndex[char]`; when `i == boundary`, close the partition.
3. **Minimum Arrows to Burst Balloons** — sort by end; one arrow bursts all balloons whose start is `<=` the current arrow position; advance the arrow when a balloon's start exceeds it.

---

## Visual flow

```mermaid
flowchart TD
    Start(["intervals sorted by end"]) --> Init["keep=0, lastEnd = -Infinity"]
    Init --> Loop{"more intervals?"}
    Loop -->|Yes| Check{"interval.start >= lastEnd?"}
    Check -->|Yes| Keep["keep++, lastEnd = interval.end"]
    Check -->|No| Remove["removals++"]
    Keep --> Loop
    Remove --> Loop
    Loop -->|No| Done(["return total - keep  =  min removals"])
```

---

## Easy JavaScript code

```js
// Non-overlapping Intervals — minimum number of intervals to remove
// so that the rest do not overlap.
// intervals[i] = [start, end]
function eraseOverlapIntervals(intervals) {
  if (intervals.length === 0) return 0;

  // Sort by end time — greedy key
  intervals.sort((a, b) => a[1] - b[1]);

  let keep = 1;           // always keep the first interval
  let lastEnd = intervals[0][1]; // end of last kept interval

  for (let i = 1; i < intervals.length; i++) {
    if (intervals[i][0] >= lastEnd) {
      // no overlap — keep this interval
      keep++;
      lastEnd = intervals[i][1];
    }
    // else: overlaps — skip it (counts as one removal)
  }

  // removals = total intervals − kept intervals
  return intervals.length - keep;
}

console.log(eraseOverlapIntervals([[1,2],[2,3],[3,4],[1,3]])); // 1
console.log(eraseOverlapIntervals([[1,2],[1,2],[1,2])));       // 2
```

---

## Dry run — `[[1,2],[1,3],[2,3],[3,4]]` (sorted by end)

Sorted: `[1–2, 1–3, 2–3, 3–4]`

| i | Interval | `start >= lastEnd`? | Action | `keep` | `lastEnd` |
|---|----------|---------------------|--------|--------|-----------|
| — | 1–2 | (initial) | Keep | 1 | 2 |
| 1 | 1–3 | `1 >= 2` ❌ | Remove | 1 | 2 |
| 2 | 2–3 | `2 >= 2` ✅ | Keep | 2 | 3 |
| 3 | 3–4 | `3 >= 3` ✅ | Keep | 3 | 4 |

Total = 4, kept = 3, **removals = 1**.

---

## Complexity

| Problem | Time | Space | Notes |
|---------|------|-------|-------|
| Non-overlapping Intervals | O(n log n) | O(1) | Sort + single scan |
| Partition Labels | O(n) | O(1) | 26-char last-index map |
| Min Arrows to Burst Balloons | O(n log n) | O(1) | Sort by end + scan |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---------|---------------|------------|
| Non-overlapping intervals | Sort by end, count removals | Medium |
| Minimum arrows to burst balloons | Sort by end, advance arrow | Medium |
| Partition labels | Last occurrence map + boundary | Medium |
| Merge intervals | Sort by start, extend last merged | Medium |
| Meeting rooms II (min rooms) | Sort arrivals/departures, min-heap | Medium |
| Insert interval | Binary search + merge | Medium |
| Video stitching | Sort by start, track max reach | Medium |

---

## When to use / avoid

- Use when intervals can be sorted and a single-pointer scan captures the optimal selection — the "sort by end" trick appears in at least three major LeetCode problems.
- Avoid when intervals have weights or dependencies that make the optimal selection non-greedy — those problems usually require DP on sorted intervals.

**Next:** [Proving Greedy Correctness →](./04-proving-correctness.md)
