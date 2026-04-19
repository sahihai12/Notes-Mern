---
slug: decorator-proxy
title: "Structural: Decorator & Proxy Patterns"
---

# 🎨 Decorator & Proxy Patterns

> **Teacher's Secret:** A **Decorator** is like adding toppings to a Pizza. You don't change the pizza base, you just "wrap" it in extra features. A **Proxy** is like a **Bodyguard**. You don't talk to the "Celebrity" (The Real Object) directly; you go through the bodyguard first.

## 1. Decorator Pattern (Wrapping)
Use this when you want to add features to an object **dynamically** without using Inheritance.

- **The Problem:** You have a `Coffee` class. You want to offer `MilkCoffee`, `SugarCoffee`, `MilkSugarCoffee`, `CaramelMilkSugarCoffee`... You would end up with 50 different classes!
- **The Solution:**
  1. Start with a plain `SimpleCoffee`.
  2. Wrap it in a `MilkDecorator`.
  3. Wrap that in a `SugarDecorator`.
- **Analogy:** A **Christmas Tree**. You start with a plain green tree, and you "Decorate" it with lights, then stars, then bells. The tree is still a tree, but it has extra features.

---

## 2. Proxy Pattern (The Middleman)
Use this to control access to an object.

- **Types of Proxies:**
  1. **Virtual Proxy:** Delay loading a large image until the user actually scrolls to it (Lazy Loading).
  2. **Protection Proxy:** Check if a user is "Admin" before letting them delete a file.
  3. **Remote Proxy:** Talk to an object that lives on a different server (like an RPC call).
- **Analogy:** An **ATM Card**. The card is a "Proxy" for your real Bank Account. You can use the card to check balance or withdraw money, but it's not the actual money itself.

---

## 3. Mermaid Diagram: Proxy Interception
```mermaid
flowchart TD
    Client[Client App] -->|Request| Proxy{Proxy / Bodyguard}
    Proxy -->|Validate / Cache| Safe{Is Safe?}
    Safe -->|Yes| Real[Real Subject / Celebrity]
    Safe -->|No| Reject([Reject Request])
    Real -->|Response| Proxy
    Proxy -->|Deliver| Client
```

---

## 💡 Interview Prep: The Layman Summary
| Pattern | Layman Way (The Analogy) | When to use it? |
| :--- | :--- | :--- |
| **Decorator** | Adding **Accessories** to a character in a game (Hat, Sword, Shield). They don't change the character, just add new powers. | When you want to add responsibilities to objects without affecting other objects. |
| **Proxy** | A **Personal Assistant**. They handle the phone calls and only let the important ones reach the Boss. | When you need more versatile or sophisticated references to an object than a simple pointer. |

---

**Next Step:** [Bridge, Composite, and Flyweight Patterns](./3-bridge-composite-flyweight.md)
