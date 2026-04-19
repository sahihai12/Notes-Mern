---
slug: splitwise-vending
title: "Real-World: Splitwise & Vending Machines"
---

# 💸 Splitwise & Vending Machines

> **Teacher's Secret:** Splitwise is an **Expense Graph** problem. The magic is in **Debt Simplification**. If A owes B $10, and B owes C $10, it’s much smarter for A to just pay C $10. We skip the middle person! A Vending Machine is a **State Machine** problem.

## 1. Splitwise: Expense Splitting (LLD)
How do we model an expense between friends?

### Core Logic: Net Balance
Each person has a **Net Balance** (Total Paid - Total Owed).
- **Negative:** You are a Debtor.
- **Positive:** You are a Creditor.

### Mermaid Diagram: Debt Simplification
```mermaid
flowchart TD
    A[Sahil: -$50] -->|Pays $50| B[Rahul: +$50]
    C[Amit: -$20] -->|Pays $20| B
    B -->|Net Balance| Result([Settled])
```

### The "Simplify Debts" Algorithm
- **Problem:** If A owes B ₹100, and B owes C ₹100, why should A pay B and then B pay C?
- **Solution:** Just have A pay C ₹100 directly. 
- **Algorithm:** Min-Flow / Max-Flow or a simple greedy algorithm using two heaps (one for people who owe money, one for people who are owed).

---

## 2. Vending Machine: State Pattern (LLD)
A vending machine's logic is perfect for the **State Pattern**.

### Mermaid Diagram: State Flow
```mermaid
flowchart TD
    Idle([Idle State]) -->|Insert Coin| HasMoney[Has Money]
    HasMoney -->|Cancel| Idle
    HasMoney -->|Select| Dispense{Dispensing...}
    Dispense -->|Success| Idle
    Dispense -->|Out of Stock| Error([Error / Info])
```

- **IdleState:** Only accepts coins. Rejects "Select Item."
- **HasMoneyState:** Accepts more coins or selects an item.
- **DispensingState:** Logic for dropped item and returning change.

---

## 3. Real-World Case: Settlement
In Splitwise, when you "Settle Up," the system doesn't just delete the debt. It creates a **Payment** record that links back to the original debt to keep a full audit trail.

---

## 💡 Interview Prep: The Layman Summary
| Problem | Layman Way (The Analogy) | Technical Key |
| :--- | :--- | :--- |
| **Debt Simplification** | **Candy Trade**: If I give you a candy, you give your sister a candy, and she gives me a candy. We just do nothing! Skip the 'in-between' steps. | Minimizing the number of transactions in a directed graph. |
| **Vending Machine** | **Moods**: If the machine is "Angry" (Out of Stock), it will say No to everything until it's "Fed" (Restocked). | State Pattern (Encapsulating behavior in state objects). |
| **Rounding Errors** | Splitting ₹10.00 among 3 people. 3.33 + 3.33 + 3.33 = 9.99. Who pays the extra 0.01? | Handling precision and remainder management in financial apps. |

---

**Next Step:** [LLD Games: Chess & Tic-Tac-Toe](../06-lld-games/1-chess-tic-tac-toe.md)
