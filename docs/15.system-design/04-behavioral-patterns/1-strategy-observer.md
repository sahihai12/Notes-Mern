---
slug: strategy-observer
title: "Behavioral: Strategy & Observer Patterns"
---

# 🧠 Strategy & Observer Patterns

> **Teacher's Secret:** Behavioral patterns are about **"Communication."** A **Strategy** lets you swap the "Brain" of an object at runtime. An **Observer** is like a **YouTube Channel**—thousands of people wait for a single "Creator" to upload a video.

## 1. Strategy Pattern (The Swap-In)
Use this when you have multiple ways to do a task and want to switch between them.

- **The Problem:** You are building a **Navigation App**. Depending on the user's choice, you need to calculate a route for: `Driving`, `Walking`, or `Cycling`. If you use one giant `if/else` block, the class will be impossible to maintain.
- **The Solution:** Create a `RouteStrategy` interface. Then create `DriveStrategy`, `WalkStrategy`, etc. The `Navigator` class just calls `calculateRoute()` on whichever strategy the user picks.
- **Analogy:** A **Game Character's Weapon**. You can swap a Sword for a Bow. The character's "Attack" method stays the same, but the "Result" (Close range vs Long range) changes.

---

## 2. Observer Pattern (The Subscriber)
Use this to notify multiple objects when something changes.

- **The Problem:** You are building a **Stock Market App**. When the price of Apple stock changes, you need to notify the dashboard, the email service, and the mobile push notification service.
- **The Solution:** The `StockMarket` (Subject) keeps a list of `Subscribers` (Observers). When the price moves, it loops through the list and calls `update()` on everyone.
- **Analogy:** **Social Media Notifications**. When you "Follow" a celebrity, you become an Observer. When they post a photo, the app sends a notification to ALL followers at once.

---

## 3. Mermaid Diagram: Strategy Selection
```mermaid
flowchart TD
    Client[User Choice] -->|selection| Context[Payment Processor]
    subgraph Strategies[Strategy Implementations]
        Context --> S1[UPI Strategy]
        Context --> S2[Credit Card Strategy]
        Context --> S3[Crypto Strategy]
    end
```

---

## 4. Mermaid Diagram: Observer Notification
```mermaid
flowchart TD
    S[Subject: Stock Price] -->|Change Detected| Trigger{Notify All?}
    Trigger -->|Yes| O1[Observer 1: Mobile App]
    Trigger -->|Yes| O2[Observer 2: Email Service]
    O1 -->|update| UI([UI Updated])
    O2 -->|update| Sent([Email Sent])
```

---

## 💡 Interview Prep: The Layman Summary
| Pattern | Layman Way (The Analogy) | When to use it? |
| :--- | :--- | :--- |
| **Strategy** | A **Camera Lens**. You don't change the whole camera; you just swap the lens depending on if you want a "Zoom" or "Wide-angle" shot. | When you have a family of algorithms and want to make them interchangeable. |
| **Observer** | A **Newspaper Subscription**. You don't walk to the shop every morning to check if there is news. The shop delivers the news to your door. | When a change in one object requires changing others, and you don't know how many objects need to change. |

---

**Next Step:** [Command & State Patterns](./2-command-state.md)
