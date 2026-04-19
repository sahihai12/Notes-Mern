---
id: subqueries-ctes
title: CTEs & Subqueries
---

# CTEs & Subqueries

> As queries get bigger, they can become unreadable. Subqueries and CTEs help us organize complex logic into smaller, manageable pieces.

## 1. Subqueries (The "Nested" Query)
A subquery is a query inside another query. 

```sql
-- "Find users who spent more than the average"
SELECT username FROM users 
WHERE id IN (
    SELECT user_id FROM orders 
    WHERE amount > (SELECT AVG(amount) FROM orders) -- Nested Subquery!
);
```

### Types of Subqueries:
- **Scalar:** Returns a single value (one row, one column).
- **Multi-row:** Returns a list of values (using `IN` or `ANY`).
- **Correlated:** The inner query refers to the outer query (Slow on large datasets!).

## 2. CTEs: Common Table Expressions
A CTE is defined using the `WITH` clause. It creates a "Temporary Table" that exists only for that query. This makes your code much cleaner.

```mermaid
graph TD
    A[WITH total_sales_per_user AS...] --> B[SELECT * FROM total_sales_per_user ...]
```

### Example: Making code readable
```sql
WITH user_metrics AS (
    SELECT user_id, SUM(amount) as total_spent, COUNT(*) as order_count
    FROM orders
    GROUP BY user_id
)
SELECT u.name, m.total_spent
FROM users u
JOIN user_metrics m ON u.id = m.user_id
WHERE m.total_spent > 1000;
```

## 3. Recursive CTEs
Recursive CTEs are used to query hierarchical data (like an Org Chart).

```sql
WITH RECURSIVE subordinates AS (
    SELECT id, name, manager_id FROM employees WHERE name = 'Sahil' -- Start
    UNION ALL
    SELECT e.id, e.name, e.manager_id 
    FROM employees e
    INNER JOIN subordinates s ON e.manager_id = s.id -- Repeat
)
SELECT * FROM subordinates;
```

---

## 💡 Topic-Wise Interview Prep

### Q1: Why use a CTE instead of a Subquery?
**Answer:** **Readability** and **Recursion**. CTEs allow you to name your logic and reference it multiple times in the same query. Recursive CTEs are the only way in SQL to handle unknown depths of hierarchy (likes files/folders).

### Q2: What is a "Correlated Subquery"?
**Answer:** A correlated subquery is a subquery that uses values from the outer query. It is executed once for every row processed by the outer query, which can make it very slow compared to a standard JOIN or CTE.

---

**Next Step:** [Virtual Tables (Views & Temp)](./13-views-temp-tables.md)
