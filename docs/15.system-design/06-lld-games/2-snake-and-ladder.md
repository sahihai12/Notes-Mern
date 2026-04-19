---
slug: snake-and-ladder
title: "LLD: Snake and Ladder"
---

# 🐍 LLD: Snake and Ladder

> **Teacher's Secret:** At first, Snake and Ladder looks like a simple board. But it's actually about **"Event Handling."** Every time a player lands on a cell, an event is triggered: *"Is it a snake? Is it a ladder? Is it the finish line?"*

## 1. Core Logic (HLD)
The game is a collection of **Cells** and **Jumpers** (Snakes/Ladders).

### Mermaid Diagram: Class Structure
```mermaid
flowchart TD
    Start([Player Turn]) -->|Roll| D[Dice: 1-6]
    D -->|Move| Pos[New Position]
    Pos -->|Check Cell| Jump{Snake / Ladder?}
    Jump -->|Yes| Tele[Move to Jumper End]
    Jump -->|No| Safe[Stay at Position]
    Tele --> Win{Position == 100?}
    Safe --> Win
    Win -->|Yes| End([Player Wins!])
    Win -->|No| Next[Next Player Queue]
```

---

## 2. Low-Level Design (LLD) Details
- **The Board:** Instead of a complex matrix, we use a single list of 100 cells.
- **The Jumper:** This is an interface (or base class). A **Snake** has a `start > end`, and a **Ladder** has a `start < end`.
- **The Player Queue:** We use a **Deque** (Double-ended queue). We `pop()` the first player, let them move, and then `addLast()` them back to the queue for their next turn.

---

## 3. Real-World Case: The "Jump" Logic
When a player rolls a 4 and lands on cell 12:
1.  Check `board.getCell(12)`.
2.  Does it have a `Jumper`?
3.  If yes, the player's new position is `jumper.end()`.
4.  Repeat until they land on a "Clean" cell.

---

## 💡 Interview Prep: The Layman Summary
| Component | Layman Way (The Analogy) | Technical Component |
| :--- | :--- | :--- |
| **The Board** | Like a **Path** of 100 stones. Some stones have "Teleporters" (Snakes/Ladders) on them. | 1D Array or List of objects. |
| **Dice Roll** | A **Random Number Generator**. It's the only way to move forward in this universe. | `Math.random()` wrapper or a Dice class. |
| **Winner Logic** | Like a race. The first person to touch the finish line (Exactly 100) wins. | `if (position == 100) status = WON`. |

---

**You have completed the System Design Mastery LLD Series!** 🏆
**[← Back to Start](../01-intro.md)** | **[View Final Case Studies](../05-case-studies/1-google-docs.md)**
