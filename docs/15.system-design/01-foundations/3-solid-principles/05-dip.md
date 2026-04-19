---
slug: dip
title: "D: Dependency Inversion Principle"
---

# 🔌 D - Dependency Inversion Principle (DIP)

> **Teacher's Secret:** This is the magic trick of System Design. It’s what makes your code **"Plug and Play."** Instead of the boss (High-level) telling the worker (Low-level) exactly how to do their job, the boss just says: "I need someone who can follow this set of instructions (Interface)."

## 1. The Official Rule
**"High-level modules should not depend on low-level modules. Both should depend on Abstractions."**

In simple terms: **"Depend on an Idea, not a specific Thing."**

---

## 2. Real-World Analogy: The Wall Socket
Think about your **Phone Charger**.
- **Violation (Tight Coupling):** If your phone was hard-wired into the copper cables inside your wall. If you buy a new phone, you have to rip open the wall and rewire the house.
- **DIP Followed (Abstraction):** The house provides a **Wall Socket** (The Interface). The phone provides a **Plug**.
- The House and the Phone don't know about each other's internals. They both depend on the **"Socket Standard."** You can change the phone or the house provider as long as the Socket stays the same!

---

## 3. Mermaid Diagram: Dependency Inversion
```mermaid
flowchart TD
    classDef high fill:#f9f,stroke:#333;
    classDef low fill:#bbf,stroke:#333;
    classDef abs fill:#fff,stroke:#333,stroke-dasharray: 5 5;

    App[High Level: UserApp]:::high
    
    subgraph Inversion[Dependency Inversion Layer]
        Idea[Abstraction: IDatabase]:::abs
        M[Low Level: MySQL]:::low
        D[Low Level: MongoDB]:::low
    end

    App --> Idea
    M --> Idea
    D --> Idea
```

---

## 4. Code Lab: The Database Switch
### ❌ Violation (Hardcoding the choice)
The `UserApp` class creates its own `MySQLDatabase`. It is now "Stuck" with MySQL. If you want to use MongoDB, you have to rewrite `UserApp`.
```javascript
class UserApp {
    constructor() {
        this.db = new MySQLDatabase(); // Tight Coupling ❌
    }
}
```

### ✅ Clean DIP (Injecting the dependency)
Now, `UserApp` only cares that the database has a `save()` method. It doesn't care which database it is.
```javascript
interface IDatabase { save(item); }

class UserApp {
    constructor(database) { // Dependency Injection ✅
        this.db = database;
    }
}

// Switching is now easy!
const app = new UserApp(new MongoDatabase()); 
```

---

## 💡 Interview Prep: The Layman Summary
| Layman Way (The Analogy) | Technical Component | Why do it? |
| :--- | :--- | :--- |
| **A USB Port**. Your computer doesn't care if you plug in a mouse, a keyboard, or a fan—as long as it fits the USB port. | **Dependency Injection** & **Inversion of Control (IoC)**. | Makes your code modular, testable (you can mock the DB), and future-proof. |

---

**Next Track:** [LLD Creational Patterns: Singleton](../../02-creational-patterns/1-singleton.md)
