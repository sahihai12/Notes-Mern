---
id: conditional-logic
title: Conditional Logic & Aggregates
---

# Conditional Logic & Aggregates

> This is where we start turning raw data into **Business Intelligence** (e.g., Reports, Charts, and Analytics).

## 1. `CASE WHEN`: The "If-Else" of SQL
You can use `CASE` to create new columns based on conditions.

```sql
-- "Label products based on their price"
SELECT name, price,
    CASE 
        WHEN price > 100 THEN 'Premium'
        WHEN price BETWEEN 50 AND 100 THEN 'Mid-Range'
        ELSE 'Budget'
    END AS price_category
FROM products;
```

## 2. Aggregate Functions: Data Summaries
| Function | What it does | Real-world Case |
| :--- | :--- | :--- |
| **COUNT** | Count rows | "How many users signed up today?" |
| **SUM** | Add values | "What is the total revenue this month?" |
| **AVG** | Find average | "What is the average rating for this product?" |
| **MAX/MIN** | Find high/low | "Who is the oldest user?" |

```sql
SELECT COUNT(*) FROM orders WHERE status = 'shipped';
```

## 3. `GROUP BY` & `HAVING`
You use `GROUP BY` to group rows that have the same values (like grouping all orders by `user_id`).

```mermaid
graph TD
    A[Raw Rows] --> B{GROUP BY}
    B --> C[Group 1: Delhi]
    B --> D[Group 2: Mumbai]
    C --> E[Aggregates: Count/Sum]
    D --> F[Aggregates: Count/Sum]
```

### The difference:
- **WHERE:** Filters rows **before** grouping.
- **HAVING:** Filters groups **after** they are created.

```sql
-- "Find cities with more than 100 users"
SELECT city, COUNT(*) as user_count
FROM users
WHERE country = 'India' -- Filter rows first
GROUP BY city
HAVING user_count > 100; -- Filter the groups result
```

---

## 💡 Topic-Wise Interview Prep

### Q1: Can you use a `WHERE` clause with aggregate functions like `SUM()`?
**Answer:** No. Aggregate functions compute results over a group of rows. Therefore, you must use the `HAVING` clause to filter based on aggregate results.

### Q2: What is the benefit of `CASE WHEN` in your front-end app?
**Answer:** It allows the database to do the heavy lifting of categorization. Instead of having complex `if/else` logic in your React code, you get a clean label directly from the SQL query.

---

**Next Step:** [Window Functions - Ranking](./10-window-functions-ranking.md)
