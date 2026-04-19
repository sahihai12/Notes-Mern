---
id: behavioral
title: Behavioral Design Patterns
---

# 🏗️ Behavioral Patterns (Logic & Communication)

> **Teacher's Secret:** If Creational is about "Birth" and Structural is about "Glue," then Behavioral is about **How things talk**. These patterns help your code make decisions and handle processes smoothly.

## 1. Strategy Pattern (The Choice)
**Simple English:** Allowing an object to switch its internal algorithm at runtime. 
- **Real-World Case:** **A GPS app**. You can choose "Walking," "Driving," or "Cycling."

```typescript
interface RouteStrategy { calculateTime(dist: number): number; }

class DrivingStrategy implements RouteStrategy {
    calculateTime(d: number) { return d / 60; }
}

class WalkingStrategy implements RouteStrategy {
    calculateTime(d: number) { return d / 5; }
}

class MapsApp {
    private strategy: RouteStrategy;
    constructor(s: RouteStrategy) { this.strategy = s; }
    getETA(d: number) { return this.strategy.calculateTime(d); }
}
```

---

## 2. Chain of Responsibility (The Escalation)
**Simple English:** Passing a request along a chain of handlers.
- **Real-World Case:** **ATM Machine (Withdrawal)**. 
    1.  The 500-note handler takes what it can. 
    2.  It passes the remainder to the 200-note handler.

```mermaid
graph LR
    A[Request] --> B[500 Node]
    B -- "Remainder" --> C[200 Node]
    C -- "Remainder" --> D[100 Node]
```

```typescript
abstract class Handler {
    protected next?: Handler;
    setNext(h: Handler) { this.next = h; }
    abstract handle(amount: number): void;
}

class FiveHundredHandler extends Handler {
    handle(amt: number) {
        const notes = Math.floor(amt / 500);
        const rem = amt % 500;
        if (notes > 0) console.log(`Dispense ${notes} x 500`);
        if (rem > 0 && this.next) this.next.handle(rem);
    }
}
```

---

## 💡 Interview Prep: The Layman Summary
**Question: Why wouldn't I just use 10 'if-else' statements instead of Strategy?**
**Answer:** "If you use `if-else`, your code becomes a giant spaghetti mess. If you add an 11th choice, you have to modify the whole file. With Strategy, you just add one small class. It keeps your code 'Swappable'."

---

**Next Step:** [LLD Case Studies: Rate Limiter](../2-Case-Studies/01-rate-limiter.md)
