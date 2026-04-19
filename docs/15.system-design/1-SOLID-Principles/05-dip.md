---
id: dip
title: Dependency Inversion Principle (DIP)
---

# 🚀 D - Dependency Inversion Principle (DIP)

> **Teacher's Secret:** This is the magic trick of System Design. It’s what makes your code "Plug and Play." Instead of hardcoding your choices, you make your code depend on an "Idea" (Interface).

## 1. The Core Idea
"High-level modules should not depend on low-level modules. Both should depend on **Abstractions**."

### Real-World Analogy: The Wall Socket
In your home, the **Wall Socket** is the abstract interface. 
- It provides a standard hole for "Power." 
- It doesn't care if you plug in a Samsung Phone, a Dyson Vacuum, or an LG TV.
- If you had to change your wall socket every time you bought a different brand of phone, your life would be a nightmare. **DIP says: Depend on the Socket, not the Fridge.**

---

## 2. Visually Explained (UML)

```mermaid
classDiagram
    class UserProfile {
        +fetch()
    }
    interface IDatabase {
        +connect()
        +query()
    }
    class MySQL { +connect() +query() }
    class MongoDB { +connect() +query() }
    
    UserProfile --> IDatabase : Depends on Abstraction
    IDatabase <|-- MySQL : Implementation
    IDatabase <|-- MongoDB : Implementation
```

---

## 3. The Code (TypeScript / Node.js)

```typescript
// ❌ BAD: High-level App depends directly on Low-level MySQL.
class UserApp {
    private db: MySQLDatabase;
    constructor() {
        this.db = new MySQLDatabase(); // Tight Coupling ❌
    }
}

// ✅ GOOD: Both depend on the "Idea" of a Database (Abstraction).
interface IDatabase {
    executeQuery(query: string): void;
}

class MySQLDatabase implements IDatabase {
    executeQuery(q: string) { console.log("MySQL: " + q); }
}

class UserApp {
    private db: IDatabase;
    // Dependency Injection! ✅
    constructor(database: IDatabase) {
        this.db = database; 
    }
}

// Now you can easily switch databases!
const myDb = new MySQLDatabase();
const app = new UserApp(myDb);
```

---

## 💡 Interview Prep: The Layman Summary
**Question: What is 'Inversion' in Dependency Inversion?**
**Answer:** "Normally, your app is the 'Boss' and it decides which tool to use. 'Inversion' means the app says: 'I just need A tool that can drill holes. I don't care who makes it.' The boss is now waiting for someone to give him the tool. This is also called **Dependency Injection**."

---

**Next Step:** [Low Level Design: Design Patterns](../2-Low-Level-Design/1-Design-Patterns/creational.md)
