---
slug: iterator-mediator-memento
title: "Behavioral: Iterator, Mediator & Memento"
---

# 🌀 Iterator, Mediator & Memento

> **Teacher's Secret:** These patterns are about **"Management."** An **Iterator** lets you browse a list without knowing how it's stored. A **Mediator** is like an **Air Traffic Controller**—it keeps objects from crashing into each other. A **Memento** is like a **Game Save Slot**—it lets you undo mistakes.

## 1. Iterator Pattern (The Browser)
Use this to access elements of a collection one by one.

- **The Problem:** You have data in a `Binary Tree`, and another set in a `Linked List`. You don't want the user to write different code for `while()` or `for()`.
- **The Solution:** Give the user an **Iterator**. They just call `next()` and `hasNext()`. It doesn't matter if the data is in an Array, a Set, or a custom Tree.

---

## 2. Mediator Pattern (The Hub)
Use this to reduce complex dependencies between objects.

- **The Problem:** You are building a **Chat Room**. If every user tries to send a message to every other user directly (User A ➡ User B, User A ➡ User C...), you get a "Spaghetti" of connections.
- **The Solution:** Use a **Mediator** (The Chat Server). User A sends the message to the Server. The Server decides who should get it. No user knows about the other user's internal logic.
- **Analogy:** **Air Traffic Control (ATC)**. Pilots don't talk to each other to avoid crashes. They all talk to the ATC, and the ATC tells them when it's safe to land.

---

## 3. Memento Pattern (The Snapshot)
Use this to capture an object's internal state so it can be restored later.

- **The Problem:** You are building a **Code Editor**. If the user hits `Ctrl + Z`, you need to restore the text exactly as it was. Storing every single change as a new String takes too much memory.
- **The Solution:** Create a **Memento** object that saves just the vital data. The `Originator` (The Editor) creates the memento, and the `Caretaker` (The History List) stores it.
- **Analogy:** **Checkpoints in a Game**. When you reach a difficult part, you "Save." If you die, the game reloads the state from that specific Save file.

---

## 4. Mermaid Diagram: Mediator Communication
```mermaid
graph LR
    U1[User 1] -- msg --> M((Mediator))
    U2[User 2] -- msg --> M
    U3[User 3] -- msg --> M
    M -- Notify --> U1
    M -- Notify --> U2
    M -- Notify --> U3
```

---

## 💡 Interview Prep: The Layman Summary
| Pattern | Layman Way (The Analogy) | When to use it? |
| :--- | :--- | :--- |
| **Iterator** | A **TV Remote Channel Button**. You don't care how the channels are tuned; you just click "Next" to see the next show. | When you want to provide a standard way to traverse a collection. |
| **Mediator** | A **Tower at an Airport**. It manages 100 planes so they don't have to manage each other. | When a set of objects communicate in well-defined but complex ways. |
| **Memento** | A **Bookmark** in a physical book. It allows you to return to exactly where you left off. | When you need to implement "Undo/Redo" features without exposing internal object data. |

---

**Next Step:** [Template, Visitor, and Null Object Patterns](./5-visitor-template-null.md)
