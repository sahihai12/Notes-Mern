---
id: greedy-classic-problems
title: Classic Greedy Problems
sidebar_label: 1. Classic Problems
---

# 🏆 Classic Greedy Problems

> **Definition:** A set of foundational greedy problems — activity selection, fractional knapsack, job sequencing, and Huffman coding — that appear in almost every algorithms course and coding interview. Each relies on a greedy choice justified by sorting or a priority queue.

**Real-world analogy:** A conference room coordinator books as many non-overlapping talks as possible by always picking the talk that finishes earliest — leaving maximum room for future talks.

---

## How it works

1. **Activity Selection / N meetings in one room** — sort activities by finish time; always pick the one that ends earliest and does not overlap the last picked.
2. **Fractional Knapsack** — sort items by `value/weight` ratio descending; take as much of the best-ratio item as fits, then the next, and so on.
3. **Job Sequencing with Deadlines** — sort jobs by profit descending; for each job, schedule it in the latest free slot at or before its deadline.
4. **Huffman Coding** — repeatedly merge the two lowest-frequency nodes from a min-heap; the resulting tree minimises total encoded length.

---

## Visual flow

```mermaid
flowchart TD
    Start(["Input: list of activities"]) --> Sort["Sort by finish time"]
    Sort --> Pick["Pick first activity"]
    Pick --> Loop{"More activities?"}
    Loop -->|Yes| Check{"Start >= last finish?"}
    Check -->|Yes| Add["Add to result, update last finish"]
    Check -->|No| Skip["Skip — overlaps"]
    Add --> Loop
    Skip --> Loop
    Loop -->|No| Done(["Output: max non-overlapping set"])
```

---

## Easy JavaScript code

```js
// Activity Selection — pick max number of non-overlapping activities
// Each activity: { start, end }
function activitySelection(activities) {
  // Step 1: sort by finish time (greedy key)
  activities.sort((a, b) => a.end - b.end);

  const result = [];
  let lastEnd = -Infinity; // tracks when the last selected activity ends

  for (const activity of activities) {
    // Step 2: take it only if it starts after the last one ended
    if (activity.start >= lastEnd) {
      result.push(activity);
      lastEnd = activity.end;
    }
  }

  return result;
}

const meetings = [
  { start: 1, end: 3 },
  { start: 2, end: 4 },
  { start: 3, end: 5 },
  { start: 0, end: 6 },
  { start: 5, end: 7 },
  { start: 8, end: 9 },
];

console.log(activitySelection(meetings));
// [{ start:1,end:3 }, { start:3,end:5 }, { start:5,end:7 }, { start:8,end:9 }]
```

---

## Dry run

Input sorted by end: `[1–3, 2–4, 3–5, 0–6, 5–7, 8–9]`

| Step | Activity | `start >= lastEnd`? | Action | `lastEnd` |
|------|----------|---------------------|--------|-----------|
| 1 | 1–3 | `1 >= -∞` ✅ | Pick | 3 |
| 2 | 2–4 | `2 >= 3` ❌ | Skip | 3 |
| 3 | 3–5 | `3 >= 3` ✅ | Pick | 5 |
| 4 | 0–6 | `0 >= 5` ❌ | Skip | 5 |
| 5 | 5–7 | `5 >= 5` ✅ | Pick | 7 |
| 6 | 8–9 | `8 >= 7` ✅ | Pick | 9 |

Result: 4 activities selected.

---

## Complexity

| Problem | Time | Space | Notes |
|---------|------|-------|-------|
| Activity Selection | O(n log n) | O(n) | Dominated by sort |
| Fractional Knapsack | O(n log n) | O(1) | Sort by ratio |
| Job Sequencing | O(n log n + n·d) | O(d) | `d` = max deadline |
| Huffman Coding | O(n log n) | O(n) | Min-heap of size `n` |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---------|---------------|------------|
| N meetings in one room | Sort by end, pick non-overlapping | Easy |
| Fractional knapsack | Sort by value/weight ratio | Easy |
| Job sequencing with deadlines | Sort by profit, fill latest slot | Medium |
| Huffman encoding | Min-heap merge, prefix-free codes | Medium |
| Minimum cost to connect ropes | Always merge two shortest (min-heap) | Medium |
| Task scheduler (CPU cooldown) | Frequency count + greedy fill | Medium |

---

## When to use / avoid

- Use when the problem has **optimal substructure** and a clear **greedy property** (e.g., "picking the earliest finish time never hurts").
- Avoid when future choices depend on past ones in a non-trivial way — reach for dynamic programming instead.

**Next:** [Array / String Greedy →](./02-array-string-greedy.md)
