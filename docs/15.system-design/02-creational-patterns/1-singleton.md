---
slug: singleton
title: "Creational: Singleton Design Pattern"
---

# ☝️ Singleton Design Pattern

> **Teacher's Secret:** A Singleton is like the **"One Ring to Rule them All."** There can only be one instance of this object in your entire application. If you try to create a second one, the system just points you back to the first one.

## 1. Why do we need it? (Real World)
Imagine you have a **Database Connection**. If every function in your app creates its own connection, your server will crash in minutes. You need a single "Manager" that everyone shares.
- **Use Cases:** DB Connections, Configuration Managers, Logger services.

---

## 2. Types of Initialization

### A. Eager Initialization
The object is created as soon as the app starts.
- **Pros:** Fast to use once needed.
- **Cons:** Wastes memory if you never actually use it.

### B. Lazy Initialization
The object is only created the **first time** someone asks for it.
- **Pros:** Saves memory.
- **Cons:** Not "Thread-Safe" by default (Two people might create two objects at the exact same millisecond).

---

## 3. Thread-Safe Singleton
To make it professional, we use a "Double-Checked Locking" pattern.

```javascript
// A simple Pseudo-code example for a Logger
class Logger {
    static #instance;

    constructor() {
        if (Logger.#instance) {
            return Logger.#instance;
        }
        Logger.#instance = this;
    }

    static getInstance() {
        if (!Logger.#instance) {
            Logger.#instance = new Logger();
        }
        return Logger.#instance;
    }

    log(msg) { console.log(msg); }
}

const s1 = Logger.getInstance();
const s2 = Logger.getInstance();
console.log(s1 === s2); // Output: true
```

---

## 💡 Interview Prep: The Layman Summary
| Concept | Layman Way (The Analogy) | Technical Key |
| :--- | :--- | :--- |
| **Singleton** | Like the **President of a Country**. There is only one at a time. Anyone in the country who needs the President's signature must go to the same office. | Ensures a class has only one instance and provides a global point of access. |
| **Lazy vs Eager** | Eager is cooking dinner BEFORE you are hungry. Lazy is only cooking when your stomach growls. | Creation on startup vs Creation on first request. |

---

**Next Step:** [Factory Pattern: Simple, Method, and Abstract](./2-factory.md)
