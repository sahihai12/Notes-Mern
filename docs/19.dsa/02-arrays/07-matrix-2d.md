---
id: arrays-matrix-2d
title: Matrix / 2D
sidebar_label: "7. Matrix / 2D"
---

# 🔲 Matrix / 2D

> **Definition:** A 2D matrix is simply an array of arrays, where each cell is accessed in O(1) via `matrix[row][col]`. The key skill is translating direction-based traversal (spiral, rotation, search) into clean index arithmetic.

**Real-world analogy:** A spreadsheet — you navigate by row and column, and any formula referencing a rectangular range is just 2D index arithmetic under the hood.

---

## How it works

**Spiral traversal (layer by layer):**
1. Maintain four boundaries: `top`, `bottom`, `left`, `right`.
2. Traverse: left-to-right on `top` row → top-to-bottom on `right` col → right-to-left on `bottom` row → bottom-to-top on `left` col.
3. Shrink the corresponding boundary after each direction. Repeat until boundaries cross.

**Rotate 90° clockwise (in-place):**
1. Transpose the matrix (swap `matrix[i][j]` with `matrix[j][i]`).
2. Reverse each row.

---

## Visual flow

```mermaid
flowchart TD
    Init["top=0, bottom=n-1, left=0, right=m-1"] --> Right["Traverse top row left to right, top++"]
    Right --> Down["Traverse right col top to bottom, right--"]
    Down --> Check1{"top <= bottom?"}
    Check1 -->|Yes| Left["Traverse bottom row right to left, bottom--"]
    Check1 -->|No| Done(["Done"])
    Left --> Check2{"left <= right?"}
    Check2 -->|Yes| Up["Traverse left col bottom to top, left++"]
    Check2 -->|No| Done
    Up --> More{"top <= bottom and left <= right?"}
    More -->|Yes| Right
    More -->|No| Done
```

---

## Easy JavaScript code

```js
// Spiral order traversal
function spiralOrder(matrix) {
  const result = [];
  let top = 0, bottom = matrix.length - 1;
  let left = 0, right = matrix[0].length - 1;

  while (top <= bottom && left <= right) {
    // Move right across the top row
    for (let c = left; c <= right; c++) result.push(matrix[top][c]);
    top++;

    // Move down along the right column
    for (let r = top; r <= bottom; r++) result.push(matrix[r][right]);
    right--;

    // Move left across the bottom row (if still in bounds)
    if (top <= bottom) {
      for (let c = right; c >= left; c--) result.push(matrix[bottom][c]);
      bottom--;
    }

    // Move up along the left column (if still in bounds)
    if (left <= right) {
      for (let r = bottom; r >= top; r--) result.push(matrix[r][left]);
      left++;
    }
  }

  return result;
}

// Rotate matrix 90 degrees clockwise in-place
function rotate90(matrix) {
  const n = matrix.length;

  // Step 1: Transpose (reflect across main diagonal)
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      [matrix[i][j], matrix[j][i]] = [matrix[j][i], matrix[i][j]];
    }
  }

  // Step 2: Reverse each row
  for (let i = 0; i < n; i++) {
    matrix[i].reverse();
  }

  return matrix;
}

const m = [[1,2,3],[4,5,6],[7,8,9]];
console.log(spiralOrder(m));  // [1,2,3,6,9,8,7,4,5]
console.log(rotate90([[1,2,3],[4,5,6],[7,8,9]]));
// [[7,4,1],[8,5,2],[9,6,3]]
```

---

## Dry run — `spiralOrder([[1,2,3],[4,5,6],[7,8,9]])`

| Direction | Elements collected | Boundaries after |
|---|---|---|
| Right (top row) | 1, 2, 3 | top=1 |
| Down (right col) | 6, 9 | right=1 |
| Left (bottom row) | 8, 7 | bottom=1 |
| Up (left col) | 4 | left=1 |
| Right (top=1 row) | 5 | top=2 |
| Done — boundaries crossed | ✅ | - |

---

## Complexity

| Case | Time | Why |
|---|---|---|
| Spiral traversal | **O(m x n)** | every cell visited once |
| Rotate 90 in-place | **O(n²)** | transpose + reverse each row |
| Set matrix zeros | **O(m x n)** | two passes over all cells |
| Search (row/col sorted) | **O(m + n)** | start top-right, eliminate row or col each step |

**Space:** O(1) for in-place operations; O(m x n) for spiral result list.

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Spiral traversal | Boundary-shrinking loop — four directions, adjust `top/bottom/left/right` each pass | Medium |
| Rotate matrix 90 degrees | Transpose then reverse-each-row — two clean O(n²) passes in-place | Medium |
| Set matrix zeros | First pass: mark zero rows/cols; second pass: zero them out (avoid false marking) | Medium |
| Search in row/col sorted matrix | Start at top-right corner; go left if too large, go down if too small | Medium |
| Word search (DFS) | DFS from each cell, mark visited with a sentinel, backtrack after exploring | Hard |

---

## When to use / avoid

- Use boundary-shrinking for spiral and layer-based problems.
- Use transpose + reverse trick whenever a 90-degree rotation is asked in-place.
- Use top-right-corner start for searching in a row-sorted and column-sorted matrix.
- Avoid mutating the input matrix for "set zeros" without first collecting all zero positions — you'll corrupt rows/cols mid-pass.

**Next:** [Sorting-based Tricks →](./08-sorting-based.md)
