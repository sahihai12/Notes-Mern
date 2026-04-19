---
id: games
title: "Design Games: Chess & Snakes"
---

# ♟️ Design Games (Chess & Snakes and Ladders)

> **Teacher's Secret:** Designing games is the best way to practice **Object-Oriented Design**. A game is a world with fixed **Rules** (Logic) and **Actors** (Pieces/Players).

## 1. Design Chess (The King of LLD)
- **Piece (Abstract):** `King`, `Queen`, etc. Each has its own `canMove()` logic.
- **Board:** An 8x8 grid of `Spot` objects.
- **Move:** Tracks who moved which piece.

```mermaid
classDiagram
    class Piece { <<abstract>> +canMove() }
    class King { +canMove() }
    class Knight { +canMove() }
    class Spot { +x, +y, +Piece }
    class Board { +spots }
    
    Piece <|-- King
    Piece <|-- Knight
    Spot o-- Piece
    Board o-- Spot
```

---

## 2. The Code (TypeScript / Node.js)

```typescript
abstract class Piece {
    constructor(private white: boolean) {}
    abstract canMove(board: Board, start: Spot, end: Spot): boolean;
}

class Knight extends Piece {
    canMove(board: Board, start: Spot, end: Spot): boolean {
        // L-shape logic in TypeScript
        const x = Math.abs(start.getX() - end.getX());
        const y = Math.abs(start.getY() - end.getY());
        return x * y === 2;
    }
}
```

---

## 💡 Interview Prep: The Layman Summary
**Question: How do you handle 'Winning' in Snakes and Ladders?**
**Answer:** "It’s like a race where the finish line is exactly at position 100. If you are at 98 and roll a 5, you don't move because you 'overshot' the goal. Check: `if (currentPos + roll <= 100) { move(); }`."

---

**Next Step:** [Design Data Structures: HashMap & Heap](../3-Data-Structures/01-design-ds.md)
