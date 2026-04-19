---
slug: lsp
title: "L: Liskov Substitution Principle"
---

# 🐥 L - Liskov Substitution Principle (LSP)

> **Teacher's Secret:** This is the most "Honest" principle. It says: **"If it looks like a duck and quacks like a duck, it should definitely NOT explode if you treat it like a duck."** Subclasses must keep the promises made by their parents.

## 1. The Official Rule
**"Objects of a superclass should be replaceable with objects of its subclasses without breaking the application."**

If you have a function that takes a `Rectangle`, and you pass it a `Square` (which is a subclass), the function should still work exactly as expected. If the `Square` behaves differently (e.g., changing height also changes width), it violates LSP.

---

## 2. Real-World Analogy: The Hired Chef
Imagine you hire a **Chef** (Parent Class) for a restaurant. 
- You know that any Chef can `cookFood()`.
- One day, the Chef is sick and sends their **Junior Assistant** (Subclass).
- If the Assistant says "I don't know how to cook, I only know how to clean," they have **Violated LSP**.
- You hired them as a "Chef Type," so they **must** be able to do everything a Chef can do.

---

## 3. Mermaid Diagram: The "Bird" Problem
LSP often gets violated when we use Inheritance incorrectly.

```mermaid
flowchart TD
    subgraph Problem[Inheritance Problem]
        Bird[Bird Parent: fly method]
        Bird --> Eagle[Eagle Child: can fly]
        Bird --> Penguin[Penguin Child: ERROR cannot fly]
    end
    
    subgraph Solution[LSP Compliant]
        B[Bird Base]
        B --> FB[Flying Bird: fly method]
        B --> NFB[Non-Flying Bird]
        FB --> E[Eagle]
        NFB --> P[Penguin]
    end
```

---

## 4. Code Lab: The Payment Check
### ❌ Violation (Subclass changes behavior)
The `GuestUser` is a type of `User`, but it throws an error for `getSavedCard()`. If your `CheckoutService` tries to process all users, it will crash when it hits a Guest.
```javascript
class User { getSavedCard() { return "Card 123"; } }

class GuestUser extends User {
    getSavedCard() {
        throw new Error("Guest has no card!"); // ❌ Violates LSP
    }
}
```

### ✅ Clean LSP (Matching Expectations)
Ensure the subclass can handle the same calls, or don't use inheritance if the behaviors are that different.
```javascript
class User { /* general logic */ }

class RegisteredUser extends User {
    getPaymentDetails() { return "Card 123"; }
}

class GuestUser extends User {
    getPaymentDetails() { return "Cash on Delivery"; } // ✅ Keeps the contract
}
```

---

## 💡 Interview Prep: The Layman Summary
| Layman Way (The Analogy) | Technical Component | Why do it? |
| :--- | :--- | :--- |
| **Battery Standard**. If a remote takes "AA" batteries, any brand of AA (subclass) should work. You shouldn't have to check the brand. | **Substitutability** and **Contravariance**. | Prevents runtime errors when using polymorphic lists of objects. |

---

**Next Step:** [I: Interface Segregation Principle](./04-isp.md)
