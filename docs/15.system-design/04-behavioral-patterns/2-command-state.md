---
slug: command-state
title: "Behavioral: Command & State Patterns"
---

# 🕹️ Command & State Patterns

> **Teacher's Secret:** A **Command** is like a **Restaurant Order Ticket**. It wraps a request into an object so you can queue it, delay it, or undo it. A **State** is like a **Traffic Light**. The "Behavior" of the pole changes depending on which color (State) is currently active.

## 1. Command Pattern (The Request Object)
Use this to decouple the person asking for a task from the person performing it.

- **The Problem:** You are building a **Home Automation App**. Your "Switch" button could turn on a Light, a Fan, or a TV. 
- **The Solution:** Create a `Command` object (e.g., `LightOnCommand`). The Switch only calls `execute()`. It doesn't care WHAT it's turning on.
- **Why do it?** Because now you can have an **Undo** button! You keep a "Stack" of Command objects and just call `undo()` on the last one.
- **Analogy:** A **Remote Control Button**. The button itself is just plastic. The "Command" is the electronic signal it sends. You can reprogram the button to do anything.

---

## 2. State Pattern (The Mode Swapper)
Use this when an object's behavior changes completely based on its internal "State."

- **The Problem:** You are building a **Vending Machine**. When a user clicks "Select Item," the machine must check:
  - Is there enough money?
  - Is the item in stock?
  - Is the machine currently dispensing?
- **The Solution:** Instead of 50 `if/else` statements, create `NoMoneyState`, `HasMoneyState`, `DispensingState`. Each state has its own logic for `clickButton()`.
- **Analogy:** Your **Phone's Power Button**. 
  - If the phone is **OFF**, the button turns it ON.
  - If the phone is **ON**, the button sleeps the screen.
  - If the phone is **ALREADY SLEEPING**, the button wakes it up.
  The "Behavior" of the same button changes based on the "State" of the phone.

---

## 3. Mermaid Diagram: Vending Machine State
```mermaid
stateDiagram-v2
    [*] --> Idle
    Idle --> HasMoney : Insert Coin
    HasMoney --> Idle : Return Coin
    HasMoney --> Dispensing : Press Button
    Dispensing --> Idle : Item Delivered
    Dispensing --> OutOfStock : No more items
```

---

## 💡 Interview Prep: The Layman Summary
| Pattern | Layman Way (The Analogy) | When to use it? |
| :--- | :--- | :--- |
| **Command** | A **Courier Service**. You don't drive to the next city to deliver a package. You give it to the courier (Command). They deliver it (Execute) whenever they are ready. | When you need to parameterize objects by an action, queue tasks, or support undo. |
| **State** | A **Mood Ring**. If you are "Happy," everything looks beautiful. If you are "Sad," everything looks gloomy. You are the same person, but your "Logic" changes. | When an object's behavior depends on its state and it must change its behavior at runtime. |

---

**Next Step:** [Chain of Responsibility: The Cash Dispenser](./3-chain-of-responsibility.md)
