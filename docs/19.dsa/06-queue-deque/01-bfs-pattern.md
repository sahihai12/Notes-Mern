---
id: queue-bfs-pattern
title: BFS Pattern
sidebar_label: 1. BFS Pattern
---

# 🌊 BFS Pattern

import StackQueueViz from '@site/src/components/dsa-viz/StackQueueViz';

> **Definition:** Breadth-First Search (BFS) uses a **queue** to visit all nodes at the current depth before moving to the next level. It guarantees the **shortest path** in an unweighted graph or grid.

**Real-world analogy:** Ripples spreading outward from a stone dropped in water — every point at distance 1 is reached before any point at distance 2.

---

## 🎬 Watch it work

<StackQueueViz demo="queueBFS" />

---

## How it works

1. Push the starting node(s) into the queue and mark them visited.
2. While the queue is not empty, dequeue the front node.
3. Process the node (record distance, collect value, etc.).
4. Enqueue all unvisited neighbours and mark them visited immediately.
5. Repeat — nodes added later are processed later, guaranteeing level order.

---

## Visual flow

```mermaid
flowchart TD
    Start(["Enqueue source(s), mark visited"]) --> Loop{"Queue empty?"}
    Loop -->|No| Deq["Dequeue front node"]
    Deq --> Proc["Process node"]
    Proc --> Nbrs["For each unvisited neighbour"]
    Nbrs --> Mark["Mark visited + enqueue"]
    Mark --> Loop
    Loop -->|Yes| Done(["BFS complete ✅"])
```

---

## Easy JavaScript code

```js
// Matrix BFS — shortest path from top-left to bottom-right
// Uses a head-index pointer so dequeue is O(1) (no array.shift())

function bfsShortestPath(grid) {
  const rows = grid.length;
  const cols = grid[0].length;

  // Guard: blocked start or end
  if (grid[0][0] === 1 || grid[rows - 1][cols - 1] === 1) return -1;

  const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
  visited[0][0] = true;

  // Queue stores [row, col, distance]
  const queue = [[0, 0, 1]];
  let head = 0; // head-index pointer — avoids O(n) shift()

  const dirs = [[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[-1,1],[1,-1],[1,1]];

  while (head < queue.length) {
    const [r, c, dist] = queue[head++]; // O(1) dequeue

    if (r === rows - 1 && c === cols - 1) return dist;

    for (const [dr, dc] of dirs) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols
          && grid[nr][nc] === 0 && !visited[nr][nc]) {
        visited[nr][nc] = true;
        queue.push([nr, nc, dist + 1]);
      }
    }
  }

  return -1; // no path found
}

// 0 = open cell, 1 = blocked
const grid = [
  [0, 0, 0],
  [1, 1, 0],
  [0, 0, 0],
];
console.log(bfsShortestPath(grid)); // 5
```

---

## Dry run — 3×3 grid above

| Step | Dequeued | Queue (front → back) | Distance |
|------|----------|----------------------|----------|
| 1 | `(0,0)` | `(0,1,2)` | 1 |
| 2 | `(0,1)` | `(0,2,3)` | 2 |
| 3 | `(0,2)` | `(1,2,4)` | 3 |
| 4 | `(1,2)` | `(2,2,5)` | 4 |
| 5 | `(2,2)` | — | **5 ✅** |

---

## Complexity

| Case | Time | Space | Why |
|------|------|-------|-----|
| Matrix BFS | O(rows × cols) | O(rows × cols) | each cell visited once |
| Tree level-order | O(n) | O(n) | each node enqueued once |
| Multi-source BFS | O(V + E) | O(V) | standard BFS bound |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---------|---------------|------------|
| Binary Tree Level Order Traversal | BFS level by level, collect per-level list | Easy |
| Rotting Oranges | Multi-source BFS from all rotten cells simultaneously | Medium |
| 01 Matrix | Multi-source BFS from all 0-cells to find distance to nearest 0 | Medium |
| Shortest Path in Binary Matrix | Matrix BFS with 8-directional movement | Medium |
| Word Ladder | BFS on implicit graph of one-letter transformations | Hard |
| Walls and Gates | Multi-source BFS from gates outward | Medium |

---

## 💡 Full Solutions

### Binary Tree Level Order Traversal

**Problem.** Given the root of a binary tree, return its node values grouped level by level, top to bottom, left to right.

**Approach.**
- Enqueue the root, then repeatedly process the queue one full level at a time.
- Snapshot the queue length before the inner loop; that count is exactly the number of nodes on the current level.
- Collect each level's values into its own array.

```js
// Tree nodes modeled as { val, left, right }
function levelOrder(root) {
  const result = [];
  if (!root) return result;

  const queue = [root];
  let head = 0; // head-index pointer for O(1) dequeue

  while (head < queue.length) {
    const levelSize = queue.length - head; // nodes on current level
    const level = [];
    for (let i = 0; i < levelSize; i++) {
      const node = queue[head++];
      level.push(node.val);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
    result.push(level);
  }
  return result;
}

//        3
//       / \
//      9  20
//         / \
//        15  7
const tree = {
  val: 3,
  left: { val: 9, left: null, right: null },
  right: {
    val: 20,
    left: { val: 15, left: null, right: null },
    right: { val: 7, left: null, right: null },
  },
};
console.log(levelOrder(tree)); // expected: [[3], [9, 20], [15, 7]]
```

**Complexity.** Time `O(n)`, Space `O(n)`.

---

### Rotting Oranges

**Problem.** In a grid where `0` is empty, `1` is a fresh orange and `2` is rotten, every minute a rotten orange rots all fresh orthogonal neighbours. Return the minutes until no fresh orange remains, or `-1` if impossible.

**Approach.**
- Seed the queue with all initially rotten cells (multi-source BFS) and count fresh oranges.
- Process the queue one minute (one level) at a time, rotting fresh neighbours and enqueuing them.
- If any fresh orange is left after BFS ends, return `-1`; otherwise return the elapsed minutes.

```js
function orangesRotting(grid) {
  const rows = grid.length;
  const cols = grid[0].length;

  const queue = [];
  let head = 0;
  let fresh = 0;

  // Multi-source seed: every rotten cell starts at minute 0
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === 2) queue.push([r, c]);
      else if (grid[r][c] === 1) fresh++;
    }
  }

  const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
  let minutes = 0;

  while (head < queue.length && fresh > 0) {
    const levelSize = queue.length - head;
    for (let i = 0; i < levelSize; i++) {
      const [r, c] = queue[head++];
      for (const [dr, dc] of dirs) {
        const nr = r + dr;
        const nc = c + dc;
        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] === 1) {
          grid[nr][nc] = 2; // rot it
          fresh--;
          queue.push([nr, nc]);
        }
      }
    }
    minutes++; // one full minute elapsed
  }

  return fresh === 0 ? minutes : -1;
}

console.log(orangesRotting([
  [2, 1, 1],
  [1, 1, 0],
  [0, 1, 1],
])); // expected: 4
```

**Complexity.** Time `O(rows × cols)`, Space `O(rows × cols)`.

---

### 01 Matrix

**Problem.** Given a binary matrix, return a matrix where each cell holds the distance to the nearest `0` (moving in 4 directions).

**Approach.**
- Multi-source BFS seeded from every `0` cell at distance 0.
- Initialize all `1` cells to `Infinity`; when BFS reaches a cell with a smaller distance, update and enqueue it.
- Because BFS expands in rings, the first time a cell is reached is its nearest-zero distance.

```js
function updateMatrix(mat) {
  const rows = mat.length;
  const cols = mat[0].length;
  const dist = Array.from({ length: rows }, () => Array(cols).fill(Infinity));

  const queue = [];
  let head = 0;

  // Seed all zero cells (distance 0)
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (mat[r][c] === 0) {
        dist[r][c] = 0;
        queue.push([r, c]);
      }
    }
  }

  const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];

  while (head < queue.length) {
    const [r, c] = queue[head++];
    for (const [dr, dc] of dirs) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols
          && dist[nr][nc] > dist[r][c] + 1) {
        dist[nr][nc] = dist[r][c] + 1;
        queue.push([nr, nc]);
      }
    }
  }

  return dist;
}

console.log(updateMatrix([
  [0, 0, 0],
  [0, 1, 0],
  [1, 1, 1],
])); // expected: [[0,0,0],[0,1,0],[1,2,1]]
```

**Complexity.** Time `O(rows × cols)`, Space `O(rows × cols)`.

---

### Shortest Path in Binary Matrix

**Problem.** In an `n × n` binary grid (`0` = open, `1` = blocked), find the length of the shortest clear path from the top-left to the bottom-right cell, moving in 8 directions. Return `-1` if none exists.

**Approach.**
- Standard matrix BFS but with 8-directional movement (including diagonals).
- Path length counts cells visited, so the source starts at distance 1.
- Mark cells visited on enqueue to avoid revisiting; the first time the goal is dequeued gives the shortest length.

```js
function shortestPathBinaryMatrix(grid) {
  const n = grid.length;
  if (grid[0][0] === 1 || grid[n - 1][n - 1] === 1) return -1;

  const visited = Array.from({ length: n }, () => Array(n).fill(false));
  visited[0][0] = true;

  const queue = [[0, 0, 1]]; // [row, col, pathLength]
  let head = 0;

  const dirs = [
    [-1, 0], [1, 0], [0, -1], [0, 1],
    [-1, -1], [-1, 1], [1, -1], [1, 1],
  ];

  while (head < queue.length) {
    const [r, c, len] = queue[head++];
    if (r === n - 1 && c === n - 1) return len;

    for (const [dr, dc] of dirs) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 0 && nr < n && nc >= 0 && nc < n
          && grid[nr][nc] === 0 && !visited[nr][nc]) {
        visited[nr][nc] = true;
        queue.push([nr, nc, len + 1]);
      }
    }
  }

  return -1;
}

console.log(shortestPathBinaryMatrix([
  [0, 0, 0],
  [1, 1, 0],
  [1, 1, 0],
])); // expected: 4
```

**Complexity.** Time `O(n²)`, Space `O(n²)`.

---

### Word Ladder

**Problem.** Given `beginWord`, `endWord` and a word list, return the number of words in the shortest transformation sequence where each step changes exactly one letter and every intermediate word is in the list. Return `0` if unreachable.

**Approach.**
- Treat each word as a graph node; an edge connects two words differing by exactly one letter.
- BFS from `beginWord` gives the shortest sequence length in this unweighted graph.
- For each dequeued word, generate all one-letter variants and enqueue any that are still in the unused set (removing them so they are visited once).

```js
function ladderLength(beginWord, endWord, wordList) {
  const words = new Set(wordList);
  if (!words.has(endWord)) return 0;

  const queue = [[beginWord, 1]]; // [word, sequenceLength]
  let head = 0;
  words.delete(beginWord);

  while (head < queue.length) {
    const [word, steps] = queue[head++];
    if (word === endWord) return steps;

    // Try changing each position to every other letter
    for (let i = 0; i < word.length; i++) {
      for (let ch = 97; ch <= 122; ch++) { // 'a'..'z'
        const next = word.slice(0, i) + String.fromCharCode(ch) + word.slice(i + 1);
        if (words.has(next)) {
          words.delete(next); // mark visited
          queue.push([next, steps + 1]);
        }
      }
    }
  }

  return 0; // endWord not reachable
}

console.log(ladderLength("hit", "cog", ["hot", "dot", "dog", "lot", "log", "cog"]));
// expected: 5  (hit -> hot -> dot -> dog -> cog)
```

**Complexity.** Time `O(N × L × 26)` where `N` is the word count and `L` the word length, Space `O(N × L)`.

---

### Walls and Gates

**Problem.** In a grid of rooms where `-1` is a wall, `0` is a gate and `INF` (`2147483647`) is an empty room, fill each empty room with the distance to its nearest gate (moving in 4 directions); rooms with no reachable gate stay `INF`.

**Approach.**
- Multi-source BFS seeded from every gate (`0`) simultaneously.
- BFS expands outward ring by ring, so the first visit to an empty room is its nearest-gate distance.
- Only step into cells still equal to `INF`, which doubles as the visited check.

```js
function wallsAndGates(rooms) {
  const INF = 2147483647;
  const rows = rooms.length;
  const cols = rooms[0].length;

  const queue = [];
  let head = 0;

  // Seed every gate
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (rooms[r][c] === 0) queue.push([r, c]);
    }
  }

  const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];

  while (head < queue.length) {
    const [r, c] = queue[head++];
    for (const [dr, dc] of dirs) {
      const nr = r + dr;
      const nc = c + dc;
      // Only unvisited empty rooms (still INF) get filled
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && rooms[nr][nc] === INF) {
        rooms[nr][nc] = rooms[r][c] + 1;
        queue.push([nr, nc]);
      }
    }
  }

  return rooms;
}

const INF = 2147483647;
console.log(wallsAndGates([
  [INF, -1, 0, INF],
  [INF, INF, INF, -1],
  [INF, -1, INF, -1],
  [0, -1, INF, INF],
]));
// expected: [[3,-1,0,1],[2,2,1,-1],[1,-1,2,-1],[0,-1,3,4]]
```

**Complexity.** Time `O(rows × cols)`, Space `O(rows × cols)`.

---

## When to use / avoid

- Use BFS when you need the **shortest path** in an unweighted setting, level-order processing, or exploring all nodes at equal cost.
- Avoid BFS when edges have weights — use Dijkstra instead. Avoid when memory is critical and the graph is wide (DFS uses less stack on deep-narrow graphs).

**Next:** [Monotonic Deque →](./02-monotonic-deque.md)
