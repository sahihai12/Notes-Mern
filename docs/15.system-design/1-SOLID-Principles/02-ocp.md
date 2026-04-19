---
id: ocp
title: Open-Closed Principle (OCP)
---

# 🚀 O - Open-Closed Principle (OCP)

> **Teacher's Secret:** Building software is like building a house. You want to be able to add a new room (extension) without tearing down the existing walls (modification).

## 1. The Core Idea
"Software entities should be **Open for extension**, but **Closed for modification**."

### Real-World Analogy: The Smartphone
Think of your smartphone. If you want a new "Calculator" feature, you don't open the phone and change the circuit board.
Instead, you download an **App**. 
- The phone is **Closed for modification** (Hardware).
- The phone is **Open for extension** (Apps).

---

## 2. Visually Explained (UML)

```mermaid
classDiagram
    interface DiscountStrategy {
        +apply(amount)
    }
    class FestiveDiscount {
        +apply(amount)
    }
    class VIPDiscount {
        +apply(amount)
    }
    class DiscountService {
        +calculate(strategy, amount)
    }
    DiscountStrategy <|-- FestiveDiscount
    DiscountStrategy <|-- VIPDiscount
    DiscountService o-- DiscountStrategy
```

---

## 3. The Code (TypeScript / Node.js)

```typescript
// ❌ BAD: Every time we add a discount, we have to change this code.
class DiscountCalculator {
    calculate(type: string, amount: number): number {
        if (type === "Festive") return amount * 0.1;
        if (type === "VIP") return amount * 0.2;
        // Adding a new type? You must change this file! ❌
        return 0;
    }
}

// ✅ GOOD: Open for Extension (Add new classes), Closed for Modification.
interface DiscountStrategy {
    apply(amount: number): number;
}

class FestiveDiscount implements DiscountStrategy {
    apply(amount: number): number {
        return amount * 0.1;
    }
}

class VIPDiscount implements DiscountStrategy {
    apply(amount: number): number {
        return amount * 0.2;
    }
}

class DiscountService {
    // This method never changes, no matter how many discounts you add! ✅
    calculate(strategy: DiscountStrategy, amount: number): number {
        return strategy.apply(amount);
    }
}
```

---

## 💡 Interview Prep: The Layman Summary
**Question: How do you explain OCP to a 10-year old?**
**Answer:** "Imagine you have a LEGO baseplate. If you want to build a tower, you just snap bricks ON TOP of it. You don't have to melt the baseplate or break existing bricks to add a new tower. That is OCP."

---

**Next Step:** [Liskov Substitution Principle (LSP)](./lsp.md)
