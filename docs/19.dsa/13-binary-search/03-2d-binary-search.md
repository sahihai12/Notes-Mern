---
id: bsearch-2d
title: 2D Binary Search
sidebar_label: 3. 2D Binary Search
---

# 🔲 2D Binary Search

> **Definition:** Extend binary search to a two-dimensional matrix by exploiting its sorted structure — either by **flattening** a fully sorted matrix into a virtual 1D array, or by **walking** from the top-right corner of a row-wise sorted matrix.

**Real-world analogy:** A city grid where streets run east (increasing numbers) and avenues run south (also increasing numbers). To find an address, start at the top-right corner — if the number there is too big, step left; if too small, step down. No backtracking needed.

---

## How it works

### Approach 1 — Flatten (fully sorted matrix)

1. Treat an `m × n` matrix as a virtual array of length `m * n`.
2. Map index `i` to `row = Math.floor(i / n)`, `col = i % n`.
3. Run standard binary search on indices `0` to `m * n - 1`.

### Approach 2 — Staircase walk (row-wise sorted matrix)

1. Start at `row = 0`, `col = n - 1` (top-right corner).
2. If `matrix[row][col] === target`, return `true`.
3. If `matrix[row][col] > target`, move left (`col--`).
4. If `matrix[row][col] < target`, move down (`row++`).
5. Stop when out of bounds.

---

## Visual flow

```mermaid
flowchart TD
    Init["lo=0, hi=m*n-1"] --> Loop{"lo <= hi ?"}
    Loop -->|No| NotFound["return false"]
    Loop -->|Yes| Mid["mid = lo + ((hi-lo) >> 1)"]
    Mid --> Map["row = mid/n, col = mid%n"]
    Map --> Cmp{"matrix[row][col] vs target"}
    Cmp -->|"Equal"| Found["return true"]
    Cmp -->|"Less"| Right["lo = mid + 1"]
    Cmp -->|"Greater"| Left["hi = mid - 1"]
    Right --> Loop
    Left --> Loop
```

---

## Easy JavaScript code

```js
// Approach 1: Fully sorted matrix — treat as flat 1D array (LC 74)
function searchMatrix(matrix, target) {
  const m = matrix.length, n = matrix[0].length;
  let lo = 0, hi = m * n - 1;

  while (lo <= hi) {
    const mid = lo + ((hi - lo) >> 1);
    const row = Math.floor(mid / n); // convert flat index → row
    const col = mid % n;             // convert flat index → col
    const val = matrix[row][col];

    if (val === target) return true;
    if (val < target)   lo = mid + 1;
    else                hi = mid - 1;
  }

  return false;
}

// Approach 2: Row-wise sorted matrix — staircase walk (LC 240)
function searchMatrixII(matrix, target) {
  let row = 0, col = matrix[0].length - 1; // start at top-right

  while (row < matrix.length && col >= 0) {
    const val = matrix[row][col];
    if (val === target) return true;
    if (val > target)   col--; // current col too large, step left
    else                row++; // current row too small, step down
  }

  return false;
}

const m1 = [[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]];
console.log(searchMatrix(m1, 3));      // true
console.log(searchMatrix(m1, 13));     // false

const m2 = [[1, 4, 7, 11], [2, 5, 8, 12], [3, 6, 9, 16], [10, 13, 14, 17]];
console.log(searchMatrixII(m2, 5));    // true
console.log(searchMatrixII(m2, 20));   // false
```

---

## Dry run — `searchMatrix(m1, 3)`, matrix is `3 × 4`

| lo | hi | mid | row | col | value | Decision |
|---|---|---|---|---|---|---|
| 0 | 11 | 5 | 1 | 1 | 11 | 11 > 3 → hi = 4 |
| 0 | 4 | 2 | 0 | 2 | 5 | 5 > 3 → hi = 1 |
| 0 | 1 | 0 | 0 | 0 | 1 | 1 < 3 → lo = 1 |
| 1 | 1 | 1 | 0 | 1 | 3 | **Found!** |

---

## Complexity

| Approach | Time | Space | Constraint |
|---|---|---|---|
| Flatten (Approach 1) | O(log(m·n)) | O(1) | Each row's last element < next row's first element |
| Staircase (Approach 2) | O(m + n) | O(1) | Each row and each column is sorted (independently) |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Search a 2D Matrix (LC 74) | Flatten to 1D binary search | Medium |
| Search a 2D Matrix II (LC 240) | Staircase walk from top-right | Medium |
| Row with Maximum 1s (GFG) | Binary search `lowerBound(row, 1)` on each row | Medium |
| Find a Peak Element II (LC 1901) | Binary search on column mid, compare neighbours | Hard |
| Kth Smallest in Sorted Matrix (LC 378) | Binary search on answer + count of elements `<= mid` | Hard |

---

## When to use / avoid

- Use Approach 1 (flatten) when the matrix is **fully sorted** — last element of row `i` is less than first of row `i+1`.
- Use Approach 2 (staircase) when only rows and columns are individually sorted but the global order is not guaranteed.
- Avoid brute-force O(m·n) scan; both approaches above are strictly faster.

**Next:** [Advanced Search →](./04-advanced.md)
