---
slug: adapter-facade
title: "Structural: Adapter & Facade Patterns"
---

# 🔌 Adapter & Facade Patterns

> **Teacher's Secret:** Structural patterns are about **"Connection."** An **Adapter** fixies two things that don't fit together. A **Facade** hides a messy system behind a single, beautiful button.

## 1. Adapter Pattern (The Translator)
Use this when you have an old system and a new system that speak different "Languages."

- **The Problem:** Your app expects a **JSON** object, but a 3rd-party API sends you an **XML** file.
- **The Solution:** You build an **Adapter** class that takes the XML, translates it into JSON, and hands it to your app.
- **Analogy:** A **Travel Plug Adapter**. Your Indian laptop plug doesn't fit into a US wall socket. The adapter doesn't change the electricity; it just changes the shape so they can connect.

---

## 2. Facade Pattern (The Simple Interface)
Use this to hide complexity from the user.

- **The Problem:** To "Place an Order," your app has to:
  1. Check Inventory
  2. Process Payment
  3. Send Confirmation Email
  4. Update Shipping Status
- If the Frontend has to call all 4 APIs, it's messy.
- **The Solution:** Create an `OrderFacade` with one method: `placeOrder()`. The Frontend only calls this one method, and the Facade handles the 4 messy steps inside.
- **Analogy:** A **Home Theater Remote**. One "Watch Movie" button automatically turns on the TV, dims the lights, and starts the Netflix app.

---

## 3. Mermaid Diagram: Facade Workflow
```mermaid
flowchart TD
    Client[Frontend Client] -->|calls| Facade[Order Facade]
    subgraph Messy Internal System
        Facade --> P[Payment Service]
        Facade --> I[Inventory Service]
        Facade --> E[Email Service]
    end
```

---

## 💡 Interview Prep: The Layman Summary
| Pattern | Layman Way (The Analogy) | Technical Key |
| :--- | :--- | :--- |
| **Adapter** | A **Language Translator**. A Chinese tourist and an Indian guide can't talk. The translator stands in the middle and converts the words. | Converts the interface of a class into another interface clients expect. |
| **Facade** | A **Customer Service Desk**. You just talk to one person, and they handle the 5 different internal departments for you. | Provides a simplified interface to a large body of code. |

---

**Next Step:** [Decorator & Proxy Patterns](./2-decorator-proxy.md)
