---
id: transactions-eos
title: Exactly-Once Semantics (EOS)
---

# Exactly-Once Semantics (EOS) & Transactions

> In the world of money, you can't afford to be "mostly" right. If you move $100, it must happen **Exactly Once**. Not zero times, and definitely not twice.

## 1. The Three Delivery Guarantees
1.  **At-Most-Once:** Messages can be lost, but never duplicated. (Fastest, but unreliable).
2.  **At-Least-Once:** Messages are never lost, but can be duplicated if a network error happens. (Default).
3.  **Exactly-Once:** Messages are never lost and never duplicated. (The Holy Grail).

---

## 2. The Secret Sauce: Transactions
To achieve **Exactly-Once**, Kafka uses a concept called **Transactions**.
- You give your producer a `transactional.id`.
- You wrap your "Read-Process-Write" logic in a transaction.
- If everything succeeds, you **Commit**. If anything fails, you **Abort**, and Kafka hides those messages from the consumers!

```mermaid
graph TD
    A[Consumer reads Msg 1] --> B{Process Logic}
    B -- Successful --> C[Producer Writes Results]
    C --> D[Commit Transaction]
    B -- Error --> E[Abort Transaction]
    E --> F[Kafka hides results from others]
```

---

## 3. Real-World Case: The Bank Transfer
Imagine you are building a system to transfer money between two bank accounts.
1.  Read the "Transfer Request."
2.  Produce a "Withdrawal" event.
3.  Produce a "Deposit" event.
4.  Commit!
**Why Transactions?** Without transactions, if the system crashed after Step 2, the money would be withdrawn but never deposited. It would vanish! EOS ensures both happen together or neither happens at all.

---

## 💡 Topic-Wise Interview Prep

### Q1: Does "Exactly-Once" make Kafka slower?
**Answer:** **Yes.** It adds overhead because Kafka has to manage transaction logs and markers. It is an "Architectural Trade-off"—you use it for **Financial Data** or **Healthcare Records**, but you wouldn't use it for simple "Website Clicks."

### Q2: How does a consumer avoid reading "Aborted" messages?
**Answer:** By setting `isolation.level=read_committed`. This tells the consumer: "Don't show me any messages that are part of an open or aborted transaction. Only show me the ones that have been successfully Committed."

---

**Next Step:** [Troubleshooting & Rebalancing Storms](./08-troubleshooting.md)
