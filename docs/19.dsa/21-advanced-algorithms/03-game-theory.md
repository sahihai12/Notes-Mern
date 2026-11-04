---
id: advalgo-game-theory
title: Game Theory
sidebar_label: 3. Game Theory
---

# 🎮 Game Theory

> **Definition:** Combinatorial game theory studies two-player, perfect-information, zero-sum games where players alternate moves. The **Sprague-Grundy theorem** says every such game is equivalent to a single Nim pile whose size is the position's Grundy number (nimber), and a position is losing if and only if its Grundy number is 0.

**Real-world analogy:** Two players taking stones from piles. You win by forcing your opponent into a position where they cannot move. The XOR of pile sizes tells you instantly whether the current player wins — no tree search required.

---

## How it works

1. **Winning / Losing positions** — a position is a *losing position* (P-position) if every move leads to a winning position. It is a *winning position* (N-position) if at least one move leads to a losing position.
2. **Nim game** — given `k` piles of stones, the current player wins if and only if the XOR (nim-sum) of all pile sizes is non-zero. This is proven via the Sprague-Grundy theorem.
3. **Sprague-Grundy theorem** — assign a Grundy number `G(pos)` to each position: `G(pos) = mex` (minimum excludant) of the Grundy numbers of all reachable positions. A position is a P-position iff `G = 0`. Combined games XOR their Grundy numbers.
4. **Computing Grundy numbers** — compute `G` bottom-up from terminal positions (G = 0) using the mex of successors.

---

## Visual flow

```mermaid
flowchart TD
    Start["Game position"] --> Check{"Grundy number G = 0 ?"}
    Check -->|"Yes G=0"| Lose["Losing position for current player"]
    Check -->|"No G>0"| Win["Winning position for current player"]
    Win --> Move["Move to any position with G=0"]
    Move --> Opponent["Opponent now in losing position"]
    Opponent --> Check
```

---

## Easy JavaScript code

```js
// 1. Nim: XOR of all pile sizes
// Returns true if the current player wins
function nimWins(piles) {
  const nimSum = piles.reduce((xor, pile) => xor ^ pile, 0);
  return nimSum !== 0; // non-zero XOR means current player wins
}

console.log(nimWins([3, 4, 5])); // true  (3^4^5 = 2, non-zero)
console.log(nimWins([1, 2, 3])); // false (1^2^3 = 0, losing position)

// 2. Grundy number (nimber) for a general game
// moves(pos) returns the list of positions reachable in one move
function computeGrundy(pos, moves, memo = new Map()) {
  if (memo.has(pos)) return memo.get(pos);

  const reachable = moves(pos);

  // mex: smallest non-negative integer NOT in the set of successors' Grundy numbers
  const successorG = new Set(reachable.map(next => computeGrundy(next, moves, memo)));
  let mex = 0;
  while (successorG.has(mex)) mex++;

  memo.set(pos, mex);
  return mex;
}

// Example: game where from n stones you can take 1 or 2 stones; player to move 0 loses
const takeOneOrTwo = pos => (pos === 0 ? [] : [pos - 1, ...(pos >= 2 ? [pos - 2] : [])]);

for (let i = 0; i <= 6; i++) {
  console.log(`G(${i}) = ${computeGrundy(i, takeOneOrTwo)}`);
}
// G(0)=0 (lose), G(1)=1, G(2)=2, G(3)=0 (lose), G(4)=1, G(5)=2, G(6)=0 (lose)
```

---

## Complexity

| Operation | Time | Space | Notes |
|---|---|---|---|
| Nim win/loss check | `O(k)` | `O(1)` | `k` = number of piles |
| Grundy number (single position, `m` moves) | `O(m)` | `O(positions)` | With memoisation |
| Grundy table for all positions up to `n` | `O(n * avg_moves)` | `O(n)` | Bottom-up DP |
| Combined game XOR | `O(k)` | `O(1)` | XOR of individual Grundy numbers |

---

## 🎯 Practice Questions

| Problem | Pattern / Idea | Difficulty |
|---|---|---|
| Nim game (LeetCode 292) | XOR of pile sizes | Easy |
| Stone game — can first player win? | DP winning/losing positions | Medium |
| Flip game II | Grundy / memoised recursion | Medium |
| Predict the winner | DP minimax | Medium |
| Nim with restricted moves | Grundy number table | Hard |
| Staircase Nim | XOR of odd-indexed stairs only | Hard |

---

## When to use / avoid

- Use XOR directly when the game is exactly Nim or reduces to it (e.g., Staircase Nim).
- Use Grundy numbers when the game has irregular move sets or when multiple independent sub-games are combined.
- Avoid full game-tree search (minimax) for large state spaces — Grundy numbers collapse the tree to a single number per position.
- Game theory applies only to perfect-information, two-player, zero-sum, impartial games; don't apply it to chess-like games with asymmetric moves.

**Next:** [Randomized Algorithms →](./04-randomized-algorithms.md)
