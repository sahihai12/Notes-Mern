---
slug: builder-prototype
title: "Creational: Builder & Prototype Patterns"
---

# 🏗️ Builder & Prototype Patterns

> **Teacher's Secret:** Sometimes an object is so complex that a simple "Constructor" isn't enough. Using a **Builder** is like building a **Lego Set** step-by-step. Using a **Prototype** is like using a **Cloning Machine** to copy something almost perfectly and then making small changes.

## 1. Builder Pattern (Step-by-Step)
Use this when an object has 10+ optional fields.

- **The Problem:** `new Laptop("Mac", 16, 512, "Touchbar", "M3", "Silver", ...)` is a mess! You might forget the order of the arguments.
- **The Solution:**
```javascript
const myLaptop = new LaptopBuilder()
    .setRAM(32)
    .setSSD(1024)
    .setCPU("M3 Max")
    .build();
```

### Real-World Case: Burger King Order
A Burger can have Extra Cheese, No Onion, Double Patty, etc. The "Cashier" (Director) takes the "Order" (Request) and tells the "Cook" (Builder) exactly which steps to follow.

---

## 2. Prototype Pattern (The Clone)
Use this when creating a new object from scratch is too expensive or slow.

- **The Problem:** You have a "Game Level" object that takes 5 seconds to load from a database. 
- **The Solution:** You load it once, and then you **Clone** it every time a new player joins.
- **Implementation:** In JavaScript, this is how `Object.create()` and prototypes work under the hood!

---

## 3. Mermaid Diagram: Builder Flow
```mermaid
flowchart TD
    C[Client] -->|orders| D[Director: Cashier]
    D -->|instructs| B{Builder: Cook}
    B -->|assembles| P([Product: Burger])
    
    subgraph Prototype[Cloning Logic]
        Original[Original Object] -->|clone| Clone[New Copy]
    end
```

---

## 💡 Interview Prep: The Layman Summary
| Pattern | Layman Way (The Analogy) | When to use it? |
| :--- | :--- | :--- |
| **Builder** | Customizing a **Pizza**. You choose the crust, the sauce, and the toppings one by one until it's ready to bake. | When an object construction is complex and involves many optional steps. |
| **Prototype** | A **Photocopy Machine**. Instead of writing the same letter 100 times, you write it once and hit "Copy." | When the cost of creating a new object is higher than cloning an existing one. |

---

**Next Track:** [LLD Structural Patterns: Adapter & Facade](../03-structural-patterns/1-adapter-facade.md)
