---
id: creational
title: Creational Design Patterns
---

# 🏗️ Creational Patterns (The Birth of Objects)

> **Teacher's Secret:** Sometimes, "Newing up" an object (`new MyClass()`) is not enough. You might need to ensure only one exists, or build it piece-by-piece. Creational patterns handle the "Who" and "How" of object creation.

## 1. Singleton Pattern (The Highlander)
**Simple English:** Ensuring a class has **only one instance** globally. 
- **Real-World Case:** A **Database Connection Pool**. You don't want every user opening their own connection; you want one central manager.

```mermaid
classDiagram
    class Database {
        -Database instance$
        -Database()
        +getInstance() Database$
    }
```

```typescript
class Database {
    private static instance: Database;
    
    // Private constructor prevents 'new Database()' 🔒
    private constructor() {}

    public static getInstance(): Database {
        if (!Database.instance) {
            Database.instance = new Database();
        }
        return Database.instance;
    }
}
```

---

## 2. Factory Pattern (The Assembly Line)
**Simple English:** You don't know exactly what "Type" of object you need until the code is running. The Factory decides for you.
- **Real-World Case:** A **Payment Gateway**. If the user clicks "PayPal," the factory makes a PayPal object. 

```typescript
class PaymentFactory {
    public static createPayment(type: string) {
        if (type === "UPI") return new UPIPayment();
        if (type === "Card") return new CardPayment();
        throw new Error("Invalid payment type");
    }
}
```

---

## 3. Builder Pattern (The Custom Order)
**Simple English:** Useful when an object has 20 different optional fields. instead of a giant constructor, you build it step-by-step.

```typescript
class User {
    private name?: string;
    private age?: number;

    setName(n: string) { this.name = n; return this; }
    setAge(a: number) { this.age = a; return this; }
    build() { return this; }
}

const user = new User().setName("Sahil").setAge(25).build();
```

---

## 💡 Interview Prep: The Layman Summary
**Question: Why use a Builder instead of a Constructor?**
**Answer:** "Imagine ordering a Subway sandwich. If the waiter asks for all 20 ingredients at once, you'll forget something. A Builder is like the sandwich artist who asks one by one: 'What bread?', 'Which cheese?'. It prevents mistakes."

---

**Next Step:** [Structural Patterns (Proxy, Facade, Adapter)](./structural.md)
