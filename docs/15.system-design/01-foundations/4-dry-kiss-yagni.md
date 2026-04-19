---
id: common-principles
title: Common Design Principles (DRY, KISS, YAGNI)
---

# 🛠️ Common Design Principles & IT Terms

> **Teacher's Secret:** Before you master SOLID or Design Patterns, you must master the **Mindset**. These three-letter acronyms (DRY, KISS, YAGNI) are the "Golden Rules" of the IT industry.

---

## 1. DRY: Don't Repeat Yourself
**Simple English:** If you see the same code in 3 different places, **Stop**. Put that code in one central function and call it from those 3 places.

### Real-World Analogy: The Shared Key
If you have 5 roommates, you don't build 5 separate front doors. You build **One Door** and give everyone a copy of the same key. If you change the lock, you only change it once.

### Code Example (TypeScript)
```typescript
// ❌ BAD: Repeating the "format price" logic everywhere
const priceA = `$${valA.toFixed(2)}`;
const priceB = `$${valB.toFixed(2)}`;

// ✅ GOOD: One function to rule them all (DRY)
const formatPrice = (val: number) => `$${val.toFixed(2)}`;

const priceA = formatPrice(valA);
const priceB = formatPrice(valB);
```

---

## 2. KISS: Keep It Simple, Stupid
**Simple English:** Don't use a PhD-level algorithm if a simple `for-loop` works. Over-engineering is the #1 enemy of good software.

### Real-World Analogy: The Light Switch
When you enter a room, you want a **Switch**. You don't want a voice-activated, retina-scanning, AI-powered lighting system that fails when you have a sore throat. **Simplicity is Reliability.**

---

## 3. YAGNI: You Ain't Gonna Need It
**Simple English:** Don't write code for "Feature X" because you *think* you might need it next year. Write what you need **Today**.

### Real-World Analogy: The Travel Suitcase
If you are going for a 2-day trip to the beach, don't pack a winter coat, a tuxedo, and a mountain-climbing gear "just in case." Your suitcase will be too heavy to carry. **Only pack what you need for the trip.**

---

## 4. Other Common IT Terms

### A. Separation of Concerns (SoC)
**Simple English:** Don't let one function or file do everything. Divide your logic into "Silos" (Cooking, Cleaning, Billing).
- **Why it matters:** If your "Billing" logic breaks, your "Cooking" logic should keep working perfectly. It's about safety.
- **Example:** In a MERN app, we keep **Routes** (URL handling) separate from **Controllers** (Logic) and **Models** (Database).

```typescript
// ✅ GOOD (SoC): Controller handles logic, Model handles DB
const UserController = {
    async register(req, res) {
        const user = await User.save(req.body); // Model handles the "How"
        res.send(user); // Controller handles the "Response"
    }
};
```

---

### B. Composition Over Inheritance
**Simple English:** Solve problems by "Plugging in" behaviors instead of creating a giant lineage of Parent/Child classes.
- **Why it matters:** Inheritance is rigid (like a family tree). Composition is flexible (like LEGOs).
- **Example:** Instead of `Car extends Engine`, a `Car` **HAS** an `Engine`.

```typescript
// ❌ BAD: Deep family trees (Inheritance)
class Robot extends CleaningMachine extends HeavyMachine ...

// ✅ GOOD: Plugging in features (Composition)
class Robot {
    constructor(private cleaner: Cleaner, private mover: Mover) {}
}
const myRobot = new Robot(new VacuumCleaner(), new Wheels());
```

---

### C. Technical Debt
**Simple English:** Writing "Messy" code today to finish a feature fast. You will have to "Pay it back" later by refactoring it.
- **Why it matters:** If you take too much debt, eventually your code becomes so messy that you can't add any new features.
- **Teacher's Advice:** "A little debt is okay for a deadline, but if you don't pay it back (refactor), your system will go bankrupt (crash)."

---

## 💡 Interview Prep: The Layman Summary
**Question: What is the most important principle for a Junior Developer?**
**Answer:** "**KISS.** Most juniors try to show off by writing complex code. But senior developers know that 'Code is a Liability.' The best code is the simplest code that solves the problem perfectly."

---

**Next Step:** [SOLID Principles Masterclass](../1-SOLID-Principles/01-srp.md)
