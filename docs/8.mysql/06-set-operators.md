---
id: set-operators
title: Set Operators
---

# Set Operators

> Set Operators allow you to combine the **results** of two different queries into a single list.

## 1. UNION vs UNION ALL
- **UNION:** Combines results and **removes duplicates**.
- **UNION ALL:** Combines results and **keeps duplicates** (Faster because it doesn't have to check for doubles).

```mermaid
graph TD
    A[Query 1] --> C{UNION}
    B[Query 2] --> C
    C --> D[One Single List]
```

### Example: Combining Employee and Customer names
```sql
SELECT name FROM employees
UNION
SELECT name FROM customers;
```

## 2. EXCEPT & INTERSECT
- **INTERSECT:** Returns only the records that are present in **both** queries.
- **EXCEPT (MINUS):** Returns records from the first query that are **NOT** in the second query.

*Note: MySQL (v8.0.31+) supports these natively. For older versions, we use `IN` and `NOT IN`.*

### Example: Finding common items
```sql
-- Find products that are both in the "Sale" list and "Premium" list
SELECT product_id FROM sale_products
INTERSECT
SELECT product_id FROM premium_products;
```

## 3. The Golden Rule
For Set Operators to work, both queries must have:
1. The **same number** of columns.
2. The **same data types** in the same order.

---

## 💡 Topic-Wise Interview Prep

### Q1: What is the main difference between `JOIN` and `UNION`?
**Answer:** `JOIN` combines data **sideways** (adds columns from another table). `UNION` combines data **vertically** (adds rows of the same type from another query).

### Q2: Why is `UNION ALL` faster than `UNION`?
**Answer:** `UNION` does an internal "distinct" check to remove duplicates, which requires sorting and comparing all rows. `UNION ALL` just appends the two sets together without checking anything.

---

**Next Step:** [Scalar & String Functions](./07-scalar-string-functions.md)
