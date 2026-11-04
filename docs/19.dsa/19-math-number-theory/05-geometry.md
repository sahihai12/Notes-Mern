---
id: math-geometry
title: Geometry Basics
sidebar_label: 5. Geometry Basics
---

# 📐 Geometry Basics

> **Definition:** Computational geometry solves spatial problems involving points, lines, and polygons. The **convex hull** is the smallest convex polygon enclosing a set of points. **Line sweep** processes events sorted by x-coordinate to solve intersection and area problems. **Point-in-polygon** determines whether a query point lies inside a given polygon.

**Real-world analogy:** The convex hull is the rubber band stretched around a scatter of nails on a board — it snaps to the outermost nails. Line sweep is like scanning a page left-to-right, processing only what the scanning line currently touches.

---

## How it works

1. **Cross product sign:** Given vectors `OA` and `OB`, `cross = (A.x - O.x) * (B.y - O.y) - (A.y - O.y) * (B.x - O.x)`. Positive = counter-clockwise turn, negative = clockwise, zero = collinear.
2. **Convex hull — Monotonic Chain (Andrew's algorithm):**
   - Sort points by `(x, y)`.
   - Build a lower hull left-to-right: pop while the last three points make a clockwise turn (cross product `<= 0`).
   - Build an upper hull right-to-left the same way.
   - Concatenate, remove duplicate endpoints.
3. **Point-in-polygon — Ray casting:** Cast a horizontal ray from the query point. Count intersections with polygon edges. Odd count = inside; even count = outside.
4. **Line sweep:** Sort events by x-coordinate. Maintain an active set of y-intervals. Process start/end events to detect intersections or compute areas.

---

## Visual flow

```mermaid
flowchart TD
    A["Convex Hull: Monotonic Chain"]
    A --> B["Sort points by x then y"]
    B --> C["Build lower hull left to right"]
    C --> D{"cross(prev2, prev1, curr) <= 0?"}
    D -->|Yes| E["Pop last point from hull"]
    E --> D
    D -->|No| F["Push curr onto hull"]
    F --> G["Repeat for upper hull right to left"]
    G --> H["Return lower + upper merged"]
```

---

## Easy JavaScript code

```js
// --- Cross product of vectors OA and OB ---
// Positive = counter-clockwise, Negative = clockwise, Zero = collinear
function cross(O, A, B) {
  return (A[0] - O[0]) * (B[1] - O[1]) - (A[1] - O[1]) * (B[0] - O[0]);
}

// --- Convex Hull: Monotonic Chain O(n log n) ---
function convexHull(points) {
  // sort by x, then by y for ties
  points.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const n = points.length;
  if (n < 3) return points;

  const lower = [];
  for (const p of points) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) {
      lower.pop(); // remove clockwise turn
    }
    lower.push(p);
  }

  const upper = [];
  for (let i = n - 1; i >= 0; i--) {
    const p = points[i];
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) {
      upper.pop();
    }
    upper.push(p);
  }

  // remove last point of each half (duplicate of start of the other)
  lower.pop();
  upper.pop();
  return lower.concat(upper);
}

// --- Point in Polygon: Ray casting ---
function pointInPolygon(point, polygon) {
  const [px, py] = point;
  let inside = false;
  const n = polygon.length;

  for (let i = 0, j = n - 1; i < n; j = i++) {
    const [xi, yi] = polygon[i];
    const [xj, yj] = polygon[j];
    // check if ray from (px, py) going right crosses this edge
    const intersects = yi > py !== yj > py &&
      px < ((xj - xi) * (py - yi)) / (yj - yi) + xi;
    if (intersects) inside = !inside;
  }
  return inside;
}

// Example usage
const pts = [[0,0],[1,1],[2,0],[1,3],[3,2],[-1,2]];
console.log("Hull:", convexHull(pts));

const polygon = [[0,0],[4,0],[4,4],[0,4]]; // square
console.log(pointInPolygon([2,2], polygon)); // true  (inside)
console.log(pointInPolygon([5,5], polygon)); // false (outside)
```

---

## Dry run — Cross product

Given `O = [0,0]`, `A = [1,0]`, `B = [1,1]`:

```
cross = (1-0)*(1-0) - (0-0)*(1-0) = 1 - 0 = 1  (positive = counter-clockwise)
```

Given `O = [0,0]`, `A = [1,1]`, `B = [2,0]`:

```
cross = (1-0)*(0-0) - (1-0)*(2-0) = 0 - 2 = -2  (negative = clockwise → remove from hull)
```

---

## Complexity

| Algorithm | Time | Space | Notes |
|-----------|------|-------|-------|
| Convex Hull (Monotonic Chain) | `O(n log n)` | `O(n)` | Sort dominates |
| Convex Hull (Graham Scan) | `O(n log n)` | `O(n)` | Angle-sort variant |
| Point in Polygon (ray cast) | `O(n)` per query | `O(1)` | n = polygon vertices |
| Line Sweep (intersections) | `O((n + k) log n)` | `O(n)` | k = intersections found |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---------|----------------|------------|
| Erect the Fence (LeetCode 587) | Convex hull (Monotonic Chain) | Hard |
| Max Points on a Line (LeetCode 149) | Slope + GCD normalization | Hard |
| Rectangle Area (LeetCode 223) | Coordinate geometry | Medium |
| Minimum Area Rectangle (LeetCode 939) | Point set + diagonal check | Medium |
| Check If It Is a Straight Line (LeetCode 1232) | Cross product = 0 | Easy |
| Robot Bounded In Circle (LeetCode 1041) | Direction vectors | Medium |

---

## When to use / avoid

- Use the cross product (not `Math.atan2`) for convex hull — it is exact with integers and avoids floating-point errors.
- Use ray casting for simple point-in-polygon. For polygons with holes or special boundaries, use the winding number instead.
- Line sweep is powerful but complex — reach for it only when axis-aligned sweep clearly reduces the problem.
- Avoid floating-point arithmetic in geometry when inputs are integers — scale up and use integer cross products.
