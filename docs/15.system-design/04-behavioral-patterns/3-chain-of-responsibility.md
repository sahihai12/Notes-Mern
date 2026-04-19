---
slug: chain-of-responsibility
title: "Behavioral: Chain of Responsibility (Cash Dispenser)"
---

# ⛓️ Chain of Responsibility Pattern

> **Teacher's Secret:** This pattern is like a **Relay Race**. Each person in the line looks at the "Baton" (The Request). If they can handle it, they do it. If they can't, they pass it to the next person. The request keeps moving until someone says "I got this!"

## 1. How it Works
Use this when multiple objects can handle a request, and you don't want to couple the sender to one specific handler.

- **The Problem:** You are building an **ATM Cash Dispenser**. When a user asks for ₹3,800:
  1. The "2000-Rupee Handler" takes 1 note (Remaing: 1,800).
  2. The "500-Rupee Handler" takes 3 notes (Remaining: 300).
  3. The "200-Rupee Handler" takes 1 note (Remaining: 100).
  4. The "100-Rupee Handler" takes 1 note (Remaining: 0).
- If you hardcode all this in one function, adding a new 50-Rupee note handler would be a nightmare.
- **The Solution:** Link the handlers together in a **Chain**. Each handler only knows how to process its own amount and how to call the "Next" person in line.

---

## 2. Mermaid Diagram: ATM Flow
```mermaid
graph TD
    Client[Withdraw ₹3800] --> H2000[2000 Note Handler]
    H2000 -->|Pass 1800| H500[500 Note Handler]
    H500 -->|Pass 300| H200[200 Note Handler]
    H200 -->|Pass 100| H100[100 Note Handler]
    H100 -->|Done| End[Eject Cash]
```

---

## 3. Real-World Case: Middleware (Express.js)
In a MERN app, when a request hits your server:
1.  **Auth Middleware:** Checks if the user is logged in. (If yes, pass to next).
2.  **Validation Middleware:** Checks if the data is correct. (If yes, pass to next).
3.  **Controller:** Actually saves the data to the Database.
This is a "Chain of Responsibility" implementation!

---

## 💡 Interview Prep: The Layman Summary
| Pattern | Layman Way (The Analogy) | When to use it? |
| :--- | :--- | :--- |
| **Chain of Responsibility** | A **Customer Service Phone Line**. You press 1 for Billing, 2 for Tech Support. If the billing agent can't fix your internet, they transfer you to Tech Support. | When more than one object can handle a request, and the handler isn't known beforehand. |
| **Why do it?** | Like a **Lego Chain**. You can add a "Log Manager" or a "Security Checker" into the chain at any time without touching the other handlers. | To decouple the sender and receiver of a request by giving more than one object a chance to handle the request. |

---

**Next Step:** [Iterator, Mediator, and Memento Patterns](./4-iterator-mediator-memento.md)
