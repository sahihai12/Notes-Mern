---
id: joins-visually-explained
title: Joins Visually Explained 
---

# Joins Visually Explained

> Joins allow us to combine data from different tables based on a common point (like a `user_id`). 

## 1. The Big Picture (Mermaid)

```mermaid
graph LR
    subgraph "Inner Join"
    A1((Table A)) --- B1((Table B))
    C1[Matches Only]
    end

    subgraph "Left Join"
    A2((Table A)) --- B2((Table B))
    C2[All of A + Matches in B]
    end

    subgraph "Right Join"
    A3((Table A)) --- B3((Table B))
    C3[All of B + Matches in A]
    end
```

## 2. Real-World Case: Orders & Customers
Imagine a **Customers** table and an **Orders** table. Not all customers have orders, and not all orders have registered customers.

### a. INNER JOIN (The Matchmaker)
Only returns customers who have placed at least one order.
```sql
SELECT customers.name, orders.order_date
FROM customers
INNER JOIN orders ON customers.id = orders.customer_id;
```

### b. LEFT JOIN (The "Inclusive" A)
Returns **all** customers, even those who haven't ordered anything yet. (Good for identifying users who signed up but didn't buy).
```sql
SELECT customers.name, orders.order_id
FROM customers
LEFT JOIN orders ON customers.id = orders.customer_id;
```

### c. FULL JOIN (The "Whole Family")
Returns everything from both sides. If there's no match, it puts `NULL`.
*Note: MySQL does not have a native `FULL JOIN` command. We simulate it using `UNION`.*

---

## 💡 Topic-Wise Interview Prep

### Q1: When would you use a `LEFT JOIN` over an `INNER JOIN`?
**Answer:** Use `LEFT JOIN` when you want to keep all records from the "primary" table (the left one) regardless of whether they have a match in the related table. Example: "List all students and their library books (including students who have zero books)."

### Q2: What happens if there is more than one match in a JOIN?
**Answer:** SQL creates a "Cartesian product" for those specific rows. If Customer A has 3 orders, an `INNER JOIN` will show 3 rows for Customer A (one for each order).

---

**Next Step:** [Advanced Joins & Anti-Joins](./05-advanced-joins.md)
