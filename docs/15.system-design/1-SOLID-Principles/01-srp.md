---
id: srp
title: Single Responsibility Principle (SRP)
---

# 🚀 S - Single Responsibility Principle (SRP)

> **Teacher's Secret:** If you write a class that handles 5 different things, you are creating a "God Object." In Node.js, we want small, focused modules. SRP is about **Specialization**.

## 1. The Core Idea
"A class should have one, and only one, reason to change."

### Real-World Analogy: The All-in-One Robot
Imagine a robot that:
1.  Cleans your floor.
2.  Bakes your bread.
If the baking logic breaks, you can't even clean your floor because the whole robot is in the repair shop. **SRP says: Have 2 specialized robots instead.**

---

## 2. Visually Explained (UML)

```mermaid
classDiagram
    class Invoice {
        +calculateTotal()
    }
    class InvoiceRepository {
        +saveToDB(invoice)
    }
    class InvoicePrinter {
        +print(invoice)
    }
    Invoice ..> InvoiceRepository : Uses
    Invoice ..> InvoicePrinter : Uses
```

---

## 3. The Code (TypeScript / Node.js)

```typescript
// ❌ BAD: This class handles both Calculation and DB logic.
class Invoice {
    calculate() { /* Logic */ }
    saveToDatabase() { 
        // ❌ Problem: If the DB type changes (Mongo -> Postgres), 
        // you have to edit this core business class.
        console.log("Saving to DB..."); 
    }
}

// ✅ GOOD: Decoupled into specialized services.
class Invoice {
    calculate(): number {
        return 100.0;
    }
}

class InvoiceRepository {
    save(invoice: Invoice): void {
        console.log("Saving invoice to MongoDB...");
    }
}

class InvoicePrinter {
    print(invoice: Invoice): void {
        console.log("Printing invoice...");
    }
}
```

---

## 💡 Interview Prep: The Layman Summary
**Question: Explain SRP to your grandmother.**
**Answer:** "Granny, it’s like a Swiss Army Knife vs. a dedicated Kitchen Knife. A Swiss Army knife can do everything (saw, cut, open bottles), but it’s not as good as a real chef's knife for cutting onions. In coding, we want sharp, dedicated tools that only do one job perfectly."

---

**Next Step:** [Open-Closed Principle (OCP)](./ocp.md)
