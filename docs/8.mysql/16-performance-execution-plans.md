---
id: mysql-execution-plans
title: Execution Plans & Optimizer
---

# Execution Plans & Optimizer

> Before MySQL runs your query, it passes through the **Optimizer**. The Optimizer decides the fastest way to get your data—like GPS for your query.

## 1. Using `EXPLAIN` (Visually Explained)
Adding `EXPLAIN` before your query shows the Optimizer's "Route."

```sql
EXPLAIN SELECT * FROM users WHERE email = 'sahil@example.com';
```

```mermaid
graph LR
    A[Query] --> B{Optimizer}
    B -- Choice 1 --> C[Full Table Scan: SLOW]
    B -- Choice 2 --> D[Index Lookup: FAST]
    D --> E[Result]
```

### Key Columns in EXPLAIN:
- **type:** `ALL` (Bad), `index` (Better), `range` (Good), `ref` (Great), `const` (Ideal).
- **rows:** The estimated number of rows the DB will look through. Lower is better.
- **extra:** `Using where` (Normal), `Using filesort` (Bad—it means manual sorting).

## 2. SQL Hints: Overriding the GPS
Sometimes the Optimizer is wrong. You can give it "Hints."

- **USE INDEX:** "Prefer this index."
- **FORCE INDEX:** "Must use this index."
- **IGNORE INDEX:** "Don't use this index."

```sql
SELECT * FROM orders FORCE INDEX (idx_order_date) 
WHERE order_date BETWEEN '2023-01-01' AND '2023-12-31';
```

## 3. Quick Tips (The 18-Year Veteran List)
1. **Always Avoid `SELECT *`**: Fetching unused columns consumes memory and bandwidth.
2. **Limit your Results**: Use `LIMIT` if you're just paginating.
3. **Use Union All**: Use it instead of `UNION` if you know there are no duplicates.
4. **Prefer Numeric IDs**: Joins on numbers are exponentially faster than joining on text.

---

## 💡 Topic-Wise Interview Prep

### Q1: What does `Using filesort` in an `EXPLAIN` plan indicate?
**Answer:** It means MySQL cannot use an index to sort the results. It has to retrieve the data and then perform a manual sort in memory or on disk. This is a red flag for performance; you should add an index on the column being sorted.

### Q2: Why would you use `FORCE INDEX`?
**Answer:** You use it when you've tested and found that the query optimizer is choosing a slower execution plan (like a full table scan) even when a perfectly good index exists. This is rare but common in very large, complex tables.

---

**Next Step:** [Automation (Procedures & Triggers)](./17-automation-procedures-triggers.md)
