---
slug: factory
title: "Creational: Factory (Method & Abstract)"
---

# 🏭 Factory Design Pattern

> **Teacher's Secret:** A Factory is like ordering food at a **Restaurant**. You tell the waiter: *"I want a Burger."* You don't care who the chef is, which stove they used, or how they flipped the patty. The Factory handles the "Object Creation" and just hands you the final plate.

## 1. The Three Levels

| Type | What it does | Example |
| :--- | :--- | :--- |
| **Simple Factory** | One class with an `if` statement that creates objects. | `PaymentFactory.get('Paypal')` |
| **Factory Method** | Subclasses decide which class to instantiate. | A `ButtonFactory` where `WindowsBtn` and `MacBtn` decide their own logic. |
| **Abstract Factory** | A "Factory of Factories." Creates related groups of objects. | A `ThemeFactory` that produces both `DarkButton` AND `DarkScrollbar`. |

---

## 2. Mermaid Diagram: Factory Method
```mermaid
flowchart TD
    Client[Tech Manager] -->|requests| Factory{Hiring Factory}
    Factory -->|instantiates| Front[Frontend Dev]
    Factory -->|instantiates| Back[BackendDev]
    Front -->|returns| Product([Code/UI])
    Back -->|returns| Product
```

---

## 3. Real-World Case: Database Drivers
Imagine your app supports MySQL, MongoDB, and Postgres.
- Instead of using `new MySQL()` everywhere, you use a `DatabaseFactory`.
- This way, if you want to switch to SQLite in the future, you only change the **Factory**, not your 500 lines of app code.

---

## 💡 Interview Prep: The Layman Summary
| Pattern | Layman Way (The Analogy) | When to use it? |
| :--- | :--- | :--- |
| **Factory** | A **Vending Machine**. You press a button for "Coke" and it drops the correct can. You don't know how it's stocked. | When the system doesn't know in advance which class it needs to create. |
| **Abstract Factory** | An **IKEA Catalog**. If you choose the "Modern" living room, it gives you the matching couch, table, and lamp together. | When groups of related objects must be used together (Theming, Multi-OS). |

---

**Next Step:** [Builder & Prototype Patterns](./3-builder-prototype.md)
