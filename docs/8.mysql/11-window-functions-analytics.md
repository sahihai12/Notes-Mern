---
id: window-functions-analytics
title: Window Functions - Analytics
---

# Window Functions - Analytics

> Analytics window functions allow you to "peek" at previous or next rows without doing complex joins.

## 1. `LEAD` vs `LAG`
These are the most used analytical functions in SQL.
- **LAG:** Gets the value from the **previous** row.
- **LEAD:** Gets the value from the **next** row.

```mermaid
graph TD
    A[Row 1] -- LAG --> B[None]
    B -- LEAD --> A
    B[Row 2] -- LAG --> A
    C[Row 3] -- LAG --> B
```

### Case: Calculating Daily Revenue Change
```sql
SELECT 
    order_date, 
    revenue,
    LAG(revenue) OVER(ORDER BY order_date) as prev_day_revenue
FROM sales;
```

## 2. Moving Values: `FIRST_VALUE` & `LAST_VALUE`
- **FIRST_VALUE:** Get the first item in the window.
- **LAST_VALUE:** Get the last item in the window.

### Example: Finding the first item ever bought by a user
```sql
SELECT user_id, product_name,
    FIRST_VALUE(product_name) OVER(PARTITION BY user_id ORDER BY order_date) as first_purchase
FROM orders;
```

## 3. Running Totals (Cumulative SUM)
By using `SUM()` as a window function, you can create a running balance.

```sql
SELECT 
    order_date, 
    amount,
    SUM(amount) OVER(ORDER BY order_date) as running_total
FROM sales;
```

---

## 💡 Topic-Wise Interview Prep

### Q1: How do you find the difference between today's price and yesterday's price?
**Answer:** Use the `LAG()` function. Subtract the value of `LAG(price) OVER(ORDER BY date)` from the current row's `price`.

### Q2: What is the default "Frame" of a window function?
**Answer:** The default frame is `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`. This is why `SUM()` creates a running total by default—it adds everything from the beginning up to the current row.

---

**Next Step:** [CTEs & Subqueries](./12-subqueries-ctes.md)
