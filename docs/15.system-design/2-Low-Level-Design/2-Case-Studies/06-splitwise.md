---
id: splitwise
title: Design Splitwise (Debts)
---

# 💸 Design Splitwise (LLD & Logic)

> **Teacher's Secret:** Splitwise looks simple, but the "Magic" is in **Debt Simplification**. If A owes B $10, and B owes C $10, it’s much smarter for A to just pay C $10. We skip the middle person!

## 1. Core Logic: Net Balance
Each person has a **Net Balance** (Total Paid - Total Owed).
- **Negative:** You are a Debtor.
- **Positive:** You are a Creditor.

---

## 2. Visually Explained (The Algorithm)

```mermaid
graph LR
    A[Sahil: -$50] -- Pays $50 --> B[Rahul: +$50]
    C[Amit: -$20] -- Pays $20 --> B
```

---

## 3. The Code (TypeScript / Node.js)

```typescript
interface SplitStrategy {
    calculateSplit(amount: number, users: User[]): void;
}

class EqualSplit implements SplitStrategy {
    calculateSplit(total: number, users: User[]) {
        const part = total / users.size;
        users.forEach(u => u.updateBalance(-part));
    }
}

class DebtService {
    // Greedy algorithm using Max-Heap/Min-Heap logic
    simplify(balances: Map<string, number>) {
        // Logic to match the person who owes the most 
        // with the person who is owed the most.
    }
}
```

---

## 💡 Interview Prep: The Layman Summary
**Question: How do you explain 'Debt Simplification' to a child?**
**Answer:** "Imagine I give you a candy, you give your sister a candy, and she gives me a candy. Instead of passing candies around in a circle, we just do nothing! Debt simplification is about skipping all the 'in-between' steps."

---

**Next Step:** [Design Logger System](./logger.md)
