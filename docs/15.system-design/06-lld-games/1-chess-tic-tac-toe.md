---
slug: chess-tic-tac-toe
title: "LLD: Chess & Tic-Tac-Toe Games"
---

# 🎮 LLD: Chess & Tic-Tac-Toe

> **Teacher's Secret:** Designing a game is the ultimate test of your **OOPs & Design Pattern** skills. You need to handle complex rules (Chess) and simple board logic (Tic-Tac-Toe) while keeping the code clean.

## 1. Tic-Tac-Toe (LLD)
A simple 3x3 grid game.

### Mermaid Diagram: Class Structure
```mermaid
flowchart TD
    Player[Player] -->|makeMove| Game{Game Manager}
    Game -->|check| Valid{Valid Move?}
    Valid -->|Yes| Board[Board: addPiece]
    Valid -->|No| Retry([Wait for Player])
    Board -->|check| Win{Win / Tie?}
    Win -->|Yes| End([Game Over])
    Win -->|No| Switch[Next Player]
```

---

## 2. Chess: The Grandmaster Challenge
Chess is much more complex because every piece (Pawn, Rook, Knight) has different movement rules.

- **The Strategy Pattern:** Perfect for piece movements. Each piece has its own `MoveStrategy`.
- **The Singleton Pattern:** Can be used for the `Board` if only one instance is allowed per game.

### Mermaid Diagram: Chess Logic
```mermaid
flowchart TD
    Move[Piece Move Request] -->|Strategy| Rules{Move Rules}
    Rules -->|Valid| Execute[Execute Move]
    Rules -->|Invalid| Illegal([Illegal Move])
    Execute -->|Capture?| Kill([Piece Captured])
    Execute -->|State| Check{King in Check?}
```

---

## 3. Interview Prep: The Layman Summary
| Problem | Layman Way (The Analogy) | Technical Component |
| :--- | :--- | :--- |
| **Winning Logic** | Like a referee checking if 3 kids in a row are wearing the same color shirt. | Algorithm for checking Rows, Columns, and Diagonals. |
| **Piece Movements** | Like different characters in a game. The "Knight" can jump over walls, but the "Pawn" can only walk forward. | Strategy Pattern or Abstract Method implementation. |
| **Undo Move** | Like a "Time Machine" button. It takes you back to the board state before the last move. | **Memento Pattern** to save board states. |

---

**Next Step:** [LLD: Snake and Ladder Game](./2-snake-and-ladder.md)
