---
id: bt-grid-backtracking
title: Grid Backtracking
sidebar_label: 3. Grid Backtracking
---

# ♛ Grid Backtracking

> **Definition:** Grid backtracking places elements one row (or cell) at a time on a 2-D board, checks constraints (row, column, diagonal, adjacency), and prunes immediately when a placement is invalid. The canonical example is N-Queens: place `n` queens on an `n×n` board so no two attack each other.

**Real-world analogy:** Solving a Sudoku puzzle with a pencil and eraser — you fill in a digit, check the row/column/box rules, and erase (backtrack) the moment you hit a conflict.

---

## How it works (N-Queens)

1. Place queens one **row** at a time (so no two queens share a row by design).
2. For each column `c` in the current row, check: is `c` attacked by any queen above?
3. Check three sets: `cols`, `diag1` (row - col), `diag2` (row + col).
4. If safe: place the queen, recurse to the next row.
5. **Backtrack:** remove the queen (delete from sets), try the next column.
6. When all `n` rows are filled, record the board as one valid solution.

---

## Visual flow

```mermaid
flowchart TD
    Start(["solveRow(row)"]) --> Done{"row == n?"}
    Done -->|"Yes"| Record["Save board to result"]
    Done -->|"No"| ColLoop["for col = 0 to n-1"]
    ColLoop --> Safe{"col / diag1 / diag2\nconflict?"}
    Safe -->|"Yes"| ColLoop
    Safe -->|"No"| Place["Place queen\nMark sets"]
    Place --> Recurse["solveRow(row+1)"]
    Recurse --> Remove["Remove queen\nUnmark sets"]
    Remove --> ColLoop
```

---

## Easy JavaScript code

```js
// N-Queens — place n queens on n×n board with no conflicts
function solveNQueens(n) {
  const result = [];
  const cols = new Set();   // attacked columns
  const diag1 = new Set();  // attacked top-left → bottom-right diagonals (row - col)
  const diag2 = new Set();  // attacked top-right → bottom-left diagonals (row + col)
  const board = Array.from({ length: n }, () => Array(n).fill('.'));

  function solveRow(row) {
    if (row === n) {
      // all rows filled — record board as array of strings
      result.push(board.map(r => r.join('')));
      return;
    }

    for (let col = 0; col < n; col++) {
      if (cols.has(col) || diag1.has(row - col) || diag2.has(row + col)) continue;

      // choose: place queen
      board[row][col] = 'Q';
      cols.add(col);
      diag1.add(row - col);
      diag2.add(row + col);

      solveRow(row + 1); // explore next row

      // undo: remove queen (backtrack)
      board[row][col] = '.';
      cols.delete(col);
      diag1.delete(row - col);
      diag2.delete(row + col);
    }
  }

  solveRow(0);
  return result;
}

console.log(solveNQueens(4));
// [[".Q..","...Q","Q...","..Q."],["..Q.","Q...","...Q",".Q.."]]
```

---

## Dry run — N=4, row 0

| col tried | conflict? | action |
|---|---|---|
| 0 | none | place Q at (0,0); recurse row 1 |
| row 1 col 0 | col 0 used | skip |
| row 1 col 1 | diag (0-0)=(1-1) | skip |
| row 1 col 2 | safe | place Q at (1,2); recurse row 2 |
| row 2 — all cols blocked | — | backtrack to row 1 |
| row 1 col 3 | safe | place Q at (1,3); recurse … eventually yields one solution |

---

## Complexity

| Problem | Time | Space | Notes |
|---|---|---|---|
| N-Queens | O(n!) | O(n) | at most n! placements to explore |
| Word Search | O(m · n · 4^L) | O(L) | m×n cells, word length L |
| Sudoku Solver | O(9^empty) | O(1) | up to 81 empty cells, 9 choices each |
| Rat in a Maze | O(4^(m·n)) | O(m·n) | 4 directions per cell |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| N-Queens (LeetCode 51) | Row-by-row placement, 3 conflict sets | Hard |
| N-Queens II (LeetCode 52) | Count solutions only | Hard |
| Word Search (LeetCode 79) | DFS on grid, mark visited, restore | Medium |
| Sudoku Solver (LeetCode 37) | Try digits 1–9 per empty cell | Hard |
| Rat in a Maze | 4-direction DFS, mark path | Medium |

---

## When to use / avoid

- Use when placing entities on a grid with inter-cell constraints (rows, columns, diagonals).
- Use for path-finding with obstacles where you must explore all routes.
- Avoid when the grid is very large — the exponential branching factor makes it impractical without strong pruning heuristics.

**Next:** [Partitioning →](./04-partitioning.md)
