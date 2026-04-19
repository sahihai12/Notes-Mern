---
id: advanced-joins
title: Advanced Joins & Anti-Joins
---

# Advanced Joins & Anti-Joins

> Now that we understand the basics, let's look at complex scenarios like finding "What is NOT there" and combining multiple tables.

## 1. CROSS JOIN (The Mixer)
A Cross Join combines every row of the first table with every row of the second table.
- **Visual:** Table A (3 rows) x Table B (4 rows) = Result (12 rows).
- **Case:** Create all possible combinations of "Colors" and "Sizes" for a T-shirt.

```sql
SELECT colors.name, sizes.name
FROM colors
CROSS JOIN sizes;
```

## 2. ANTI-JOIN (Finding the "Missing")
An Anti-Join finds records in Table A that have **NO match** in Table B.
- **Case:** Find customers who have **never** placed an order.

### The "Left Join" trick:
```sql
SELECT customers.name
FROM customers
LEFT JOIN orders ON customers.id = orders.customer_id
WHERE orders.order_id IS NULL; -- "Give me only the ones with no order"
```

## 3. Joining 3+ Tables
You can chain joins together.
- **Case:** Get a User's name, their Order date, and the Product name they bought.

```sql
SELECT u.name, o.order_date, p.product_name
FROM users u
JOIN orders o ON u.id = o.user_id
JOIN order_items oi ON o.id = oi.order_id
JOIN products p ON oi.product_id = p.id;
```

---

## 💡 Topic-Wise Interview Prep

### Q1: What is a Self-Join and why use it?
**Answer:** A self-join is when you join a table with itself. **Case:** A `staff` table where every employee has a `manager_id` pointing to another employee in the same table.

### Q2: Is a `CROSS JOIN` expensive?
**Answer:** Yes! If Table A has 1,000 rows and Table B has 1,000 rows, a `CROSS JOIN` creates **1 million rows**. Use it carefully, mostly for generating permutations.

---

**Next Step:** [Set Operators](./06-set-operators.md)
