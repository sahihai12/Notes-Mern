---
id: joins-relationships
title: Joins & Relationships
---

# Joins & Relationships

> The power of SQL lies in its ability to relate data across tables. Understanding Joins is essential for building data-rich MERN applications.

## 1. Types of Joins
- **INNER JOIN:** Returns records that have matching values in both tables.
- **LEFT JOIN:** Returns all records from the left table, and the matched records from the right table.
- **RIGHT JOIN:** Returns all records from the right table, and the matched records from the left table.
- **CROSS JOIN:** Returns the Cartesian product of the two tables.

```sql
-- Inner Join Example
SELECT orders.id, users.username
FROM orders
INNER JOIN users ON orders.user_id = users.id;
```

## 2. Table Relationships
- **One-to-One (1:1):** One record in Table A is linked to exactly one record in Table B (e.g., User and UserProfile).
- **One-to-Many (1:N):** One record in Table A is linked to many records in Table B (e.g., User and Orders).
- **Many-to-Many (N:M):** Many records in Table A are linked to many records in Table B (e.g., Students and Courses). *Note: This requires a Junction/Bridge table.*

---

## 💡 Topic-Wise Interview Prep

### Q1: What is the difference between `LEFT JOIN` and `INNER JOIN`?
**Answer:** `INNER JOIN` only returns rows where there is a match in **both** tables. `LEFT JOIN` returns all rows from the left table, and even if there's no match in the right table, it still returns the left row with `NULL` values for the right table's columns.

### Q2: How do you implement a Many-to-Many relationship in MySQL?
**Answer:** You create a third table, often called a "Junction Table" or "Bridge Table," which contains the foreign keys of both tables you want to relate.

---

**Next Step:** [Transactions & ACID](./03-transactions-acid.md)
