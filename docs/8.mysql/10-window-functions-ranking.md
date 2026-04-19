---
id: window-functions-ranking
title: Window Functions - Ranking
---

# Window Functions - Ranking

> Window functions are the "Secret Tool" of advanced SQL. They allow you to perform calculations across a set of rows while **still keeping all the original rows** in the result.

## 1. The Core Concept: `OVER()`
Unlike `GROUP BY` (which collapses rows into one), Window Functions use the `OVER()` clause to look at other rows without collapsing them.

```mermaid
graph LR
    subgraph "Group By"
    A[Row 1] & B[Row 2] & C[Row 3] --> D((One Result))
    end
    subgraph "Window Function"
    E[Row 1] --> E1[Result 1]
    F[Row 2] --> F1[Result 2]
    G[Row 3] --> G1[Result 3]
    E -.-> F
    F -.-> G
    end
```

## 2. Ranking Functions
| Function | What it does | Real-world Case |
| :--- | :--- | :--- |
| **ROW_NUMBER()** | Gives a unique index (1, 2, 3...) | "Number every order per customer." |
| **RANK()** | Gives same rank to ties, then **skips** | "Olympic scoring (1, 2, 2, 4)." |
| **DENSE_RANK()** | Gives same rank to ties, **doesn't skip** | "Standard scoring (1, 2, 2, 3)." |
| **NTILE(N)** | Divides into N buckets | "Find the top 25% (Quartile) of spenders." |

### Example: Finding "Top Orders" per User
```sql
SELECT user_id, amount,
    DENSE_RANK() OVER(PARTITION BY user_id ORDER BY amount DESC) as price_rank
FROM orders;
```
- **PARTITION BY:** Creates a mini-group (like a window) for each user.
- **ORDER BY:** Sorts the rows inside that window.

---

## 💡 Topic-Wise Interview Prep

### Q1: What is the difference between `RANK()` and `DENSE_RANK()`?
**Answer:** Both give the same number to tied values. However, `RANK()` will skip the next number in the sequence (e.g., 1, 2, 2, **4**). `DENSE_RANK()` will not skip anything (e.g., 1, 2, 2, **3**).

### Q2: Why use Window Functions instead of `GROUP BY`?
**Answer:** Use Window Functions when you need to keep each individual row detail in your output but still need an aggregate value (like a rank or a running total) next to it. `GROUP BY` loses the individual row IDs.

---

**Next Step:** [Window Functions - Analytics](./11-window-functions-analytics.md)
