---
slug: uml-diagrams
title: "UML Mastery: Class & Sequence Diagrams"
---

# 📊 UML: Visualizing Your Architecture

> **Teacher's Secret:** You don't build a 50-story building without a "Blueprint." UML is the blueprint of your code. In a System Design interview, drawing a **Class Diagram** or a **Sequence Diagram** is how you prove you are a Senior Architect, not just a Coder.

## 1. Class Diagrams (The "Static" Structure)
A Class Diagram shows what classes you have and how they are related.

### Mermaid Example: Order Management System
Here is a diagram showing how a Customer, an Order, and a Product relate to each other.

```mermaid
flowchart TD
    User[User: name, email] -->|places| Order[Order: id, date]
    Order -->|contains| Product[Product: name, price]
    Order -->|logic| Calc[calculateTotal]
```

---

## 2. Sequence Diagrams (The "Dynamic" Flow)
A Sequence Diagram shows how objects talk to each other **over time**. This is perfect for explaining API flows!

### Mermaid Example: The Login Flow
```mermaid
flowchart TD
    User([User]) -->|Login Request| Auth[Auth Service]
    Auth -->|Check Cache| Redis[(Redis)]
    Redis -->|Miss| DB[(Database)]
    DB -->|User Found| Auth
    Auth -->|Save to Cache| Redis
    Auth -->|Success| UserToken[Return JWT Token]
```

---

## 💡 Interview Prep: The Layman Summary
| Diagram Type | Layman Way (The Analogy) | When to use it? |
| :--- | :--- | :--- |
| **Class Diagram** | The **Floor Plan** of a house. It shows where the rooms (classes) are and how they connect. | Use this for **LLD** to show the relationship between objects. |
| **Sequence Diagram** | The **Script** of a movie. It shows who says what and in what order. | Use this for **HLD** to show how messages flow between services. |

---

**Next Step:** [SOLID Principles Masterclass: SRP](./3-solid-principles/01-srp.md)
