---
id: lsp
title: Liskov Substitution Principle (LSP)
---

# 🚀 L - Liskov Substitution Principle (LSP)

> **Teacher's Secret:** This is the most "academic" sounding principle, but it’s actually the most practical. It’s about **Contracts**. If a Parent says "I can do X," the Child MUST do X without breaking the system.

## 1. The Core Idea
"Objects of a superclass should be replaceable with objects of its subclasses without affecting the correctness of the program."

### Real-World Analogy: The Duck Test
"If it looks like a duck, quacks like a duck, but needs batteries to work... it’s not a duck. It’s a toy duck."
- If your code expects a **Real Duck** and you give it a **Toy Duck**, the code might try to feed it. The toy duck won't eat, and your code will "starve" (crash).

---

## 2. Visually Explained (The Classic Bug)

```mermaid
classDiagram
    class Rectangle {
        +setWidth(w)
        +setHeight(h)
    }
    class Square {
        +setWidth(s)
        +setHeight(s)
    }
    Rectangle <|-- Square
```

---

## 3. The Code (TypeScript / Node.js)

```typescript
// ❌ BAD: Square breaks the contract of Rectangle.
class Rectangle {
    constructor(protected width: number, protected height: number) {}

    setWidth(w: number) { this.width = w; }
    setHeight(h: number) { this.height = h; }
    getArea() { return this.width * this.height; }
}

class Square extends Rectangle {
    // In a square, width and height MUST be same.
    setWidth(w: number) {
        this.width = w;
        this.height = w; // ❌ Side effect: changing height too!
    }
    setHeight(h: number) {
        this.width = h;
        this.height = h;
    }
}

// WHY IS THIS BAD?
function test(r: Rectangle) {
    r.setWidth(10);
    r.setHeight(5);
    // Area should be 50. But if 'r' is a Square, area will be 25! ❌
    if (r.getArea() !== 50) {
        console.error("Liskov Violation! Expected 50, got " + r.getArea());
    }
}
```

---

## 💡 Interview Prep: The Layman Summary
**Question: Explain LSP to a beginner.**
**Answer:** "Imagine you ask for a **Transport**. Someone gives you a **Car**. It works! Later, you ask for a Transport again, and someone gives you a **Bicycle**. It also works! But if someone gives you a **Car with No Engine**, you can't use it as a Transport. That person just broke the Liskov Principle."

---

**Next Step:** [Interface Segregation Principle (ISP)](./isp.md)
