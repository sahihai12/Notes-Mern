---
id: transactions-acid
title: Transactions & ACID
---

# Transactions & ACID

> Transactions ensure that your database remains in a consistent state even when multiple operations are happening at once or when a system failure occurs.

## 1. ACID Properties (Deep Dive)
- **Atomicity:** "All or Nothing." If one part of a transaction fails, the whole transaction is rolled back.
- **Consistency:** Ensures the database moves from one valid state to another, following all rules (constraints).
- **Isolation:** Concurrent transactions don't interfere with each other.
- **Durability:** Once committed, data is permanent even after a crash.

## 2. Transaction Commands
```sql
START TRANSACTION;

UPDATE accounts SET balance = balance - 100 WHERE id = 1;
UPDATE accounts SET balance = balance + 100 WHERE id = 2;

-- If everything is okay
COMMIT;

-- If something went wrong
ROLLBACK;
```

## 3. Isolation Levels
1. **READ UNCOMMITTED:** Lowest isolation; can see uncommitted data (Dirty Read).
2. **READ COMMITTED:** Only sees committed data.
3. **REPEATABLE READ (MySQL Default):** Ensures same data is read throughout the transaction.
4. **SERIALIZABLE:** Highest isolation; transactions are processed one by one.

---

## 💡 Topic-Wise Interview Prep

### Q1: What is a "Dirty Read"?
**Answer:** A Dirty Read occurs when a transaction reads data that has been modified by another transaction but has not yet been committed. If the other transaction rolls back, the reading transaction has "dirty" (invalid) data.

### Q2: What is the purpose of the `ROLLBACK` command?
**Answer:** `ROLLBACK` is used to undo all the changes made in the current transaction if an error occurs, ensuring the database returns to its previous consistent state.

---

**Next Step:** [Indexing & Optimization](./04-indexing-optimization.md)
