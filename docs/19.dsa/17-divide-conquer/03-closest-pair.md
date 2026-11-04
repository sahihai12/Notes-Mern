---
id: dc-closest-pair
title: Closest Pair of Points
sidebar_label: 3. Closest Pair of Points
---

# 📍 Closest Pair of Points

> **Definition:** Given `n` points in the 2-D plane, find the pair with the **smallest Euclidean distance** between them. A brute-force check of all pairs is `O(n²)`; the divide & conquer approach achieves `O(n log n)`.

**Real-world analogy:** You have a map of cell towers. You want to find the two towers closest to each other to identify potential radio-frequency interference. Brute-force checks every pair; D&C cleverly limits comparisons by exploiting spatial locality.

---

## How it works

1. **Sort** points by x-coordinate (once, before recursion).
2. **Divide** at the median x — left half and right half of points.
3. **Conquer** recursively on each half; let `d` = `min(leftMin, rightMin)`.
4. **Combine** — only points within a vertical strip of width `2d` around the dividing line can beat `d`. Sort strip by y and check at most 7 neighbours per point.
5. Return `min(d, stripMin)`.

---

## Visual flow

```mermaid
flowchart TD
    A["closestPair(pts, lo, hi)"] --> B{"hi - lo < 3?"}
    B -->|Yes| BF["brute force — return min dist"]
    B -->|No| MID["mid = floor(lo+hi / 2), midX = pts[mid].x"]
    MID --> L["dL = closestPair(pts, lo, mid)"]
    MID --> R["dR = closestPair(pts, mid+1, hi)"]
    L --> D["d = min(dL, dR)"]
    R --> D
    D --> ST["build strip: pts where abs(x - midX) < d"]
    ST --> SC["sort strip by y, check up to 7 neighbours"]
    SC --> RET["return min(d, stripMin)"]
```

---

## Easy JavaScript code

```js
// Euclidean distance between two points
function dist(p1, p2) {
  return Math.sqrt((p1.x - p2.x) ** 2 + (p1.y - p2.y) ** 2);
}

// Brute force for 2-3 points
function bruteForce(pts, lo, hi) {
  let min = Infinity;
  for (let i = lo; i <= hi; i++)
    for (let j = i + 1; j <= hi; j++)
      min = Math.min(min, dist(pts[i], pts[j]));
  return min;
}

// Check strip points sorted by y; at most 7 comparisons per point
function stripClosest(strip, d) {
  let min = d;
  strip.sort((a, b) => a.y - b.y); // sort strip by y

  for (let i = 0; i < strip.length; i++) {
    for (let j = i + 1; j < strip.length && strip[j].y - strip[i].y < min; j++) {
      min = Math.min(min, dist(strip[i], strip[j]));
    }
  }
  return min;
}

function closestPairRec(pts, lo, hi) {
  if (hi - lo < 3) return bruteForce(pts, lo, hi); // base case

  const mid  = Math.floor((lo + hi) / 2);
  const midX = pts[mid].x;

  const dL = closestPairRec(pts, lo, mid);       // closest in left half
  const dR = closestPairRec(pts, mid + 1, hi);   // closest in right half
  const d  = Math.min(dL, dR);

  // collect strip: points within d of the dividing vertical line
  const strip = pts.slice(lo, hi + 1).filter(p => Math.abs(p.x - midX) < d);

  return Math.min(d, stripClosest(strip, d));
}

function closestPair(points) {
  // sort by x once before recursion
  const pts = [...points].sort((a, b) => a.x - b.x);
  return closestPairRec(pts, 0, pts.length - 1);
}

const points = [
  { x: 2, y: 3 }, { x: 12, y: 30 }, { x: 40, y: 50 },
  { x: 5, y: 1 }, { x: 12, y: 10 }, { x: 3, y: 4 }
];
console.log(closestPair(points).toFixed(4)); // 1.4142 (between (2,3) and (3,4))
```

---

## Dry run — 4 points

Points sorted by x: `(2,3), (3,4), (12,10), (12,30)`

| Step | Sub-problem | Min distance |
|---|---|---|
| Left half | `(2,3)` and `(3,4)` | `1.414` |
| Right half | `(12,10)` and `(12,30)` | `20.0` |
| d so far | — | `1.414` |
| Strip | Points with `abs(x - 3) < 1.414` → `(2,3),(3,4)` | Already found `1.414` |
| Final answer | — | **1.414** ✅ |

---

## Complexity

| Case | Time | Why |
|---|---|---|
| All cases | `O(n log n)` | Sort once `O(n log n)`, strip check is `O(n)` per level |
| Space | `O(n)` | Strip array + recursion stack |

**Master Theorem note:** Ignoring the strip sort the recurrence is `T(n) = 2·T(n/2) + O(n)` — case 2, giving `Θ(n log n)`. Re-sorting the strip each level adds `O(n log n)` per level which still lands at `O(n log² n)`; pre-sorting by y and merging keeps it at `O(n log n)`.

> The key geometric insight is that inside a `d × 2d` rectangle centred on the strip boundary, at most **8 points** can exist with pairwise distances `≥ d`, so the inner loop runs at most 7 iterations per point.

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Closest Pair of Points (GFG / SPOJ CLOPPAIR) | Direct D&C implementation | Hard |
| K Closest Points to Origin (LC 973) | Quickselect on distance | Medium |
| Find K Closest Elements (LC 658) | Binary search + sliding window | Medium |
| Meeting Rooms II (LC 253) | Sort by start, sweep line | Medium |
| Rectangle Area II (LC 850) | Coordinate compression + sweep | Hard |
| Minimum Distance Between BST Nodes (LC 783) | In-order traversal | Easy |

---

## When to use / avoid

- ✅ Computational geometry problems requiring `O(n log n)` pair proximity.
- ✅ Basis for more advanced geo-algorithms (Voronoi, Delaunay triangulation).
- ❌ When `n < 50` — brute force is simpler and fast enough.
- ❌ Higher dimensions — the strip trick breaks; KD-trees are better.

**Next:** [Maximum Subarray & Skyline →](./04-maximum-subarray-and-skyline.md)
