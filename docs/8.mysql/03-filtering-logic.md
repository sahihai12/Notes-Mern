---
id: filtering-logic
title: Advanced Filtering & Logic
---

# Advanced Filtering & Logic

> Sometimes we don't want all data. We want specific data—like "all users who live in India AND signed up in 2024."

## 1. Boolean Logic: `AND`, `OR`, `NOT`
These keywords help us combine multiple conditions.

```mermaid
graph TD
    A[Conditions] --> B[AND: Both must be true]
    A --> C[OR: Either can be true]
    A --> D[NOT: Reverse the condition]
```

### Example: Finding specific users
```sql
-- Find users who are from India AND are over 18
SELECT * FROM users 
WHERE country = 'India' AND age > 18;

-- Find users who are from USA OR UK
SELECT * FROM users 
WHERE country = 'USA' OR country = 'UK';
```

## 2. Range & Pattern Matching
| Operator | Purpose | Case Example |
| :--- | :--- | :--- |
| **BETWEEN** | Values in a range | "Find products priced between $10 and $50." |
| **IN** | Match any in a list | "Find orders from status 'shipped' or 'delivered'." |
| **LIKE** | Pattern matching | "Find users whose email ends with '@gmail.com'." |

### Example: Searching
```sql
-- Pattern matching (% means anything)
SELECT * FROM users WHERE email LIKE '%@gmail.com';

-- List matching
SELECT * FROM orders WHERE status IN ('Shipped', 'Delivered', 'Completed');
```

## 3. Handling Nothing: `NULL`
In SQL, a blank space is not the same as `NULL`. `NULL` means the value is **unknown**.

- **IS NULL:** Find records with missing data.
- **IS NOT NULL:** Find records that have data.

```sql
-- Find users who haven't added a phone number
SELECT * FROM users WHERE phone_number IS NULL;
```

---

## 💡 Topic-Wise Interview Prep

### Q1: What does the `%` (percent) sign mean in a `LIKE` query?
**Answer:** It is a **Wildcard**. It represents "zero or more characters." For example, `%son` would match "Jackson," "Mason," and "Son."

### Q2: What is the difference between `NULL` and an "Empty String" ('')?
**Answer:** `NULL` represents a complete absence of a value (unknown). An "Empty String" is a value—it's just a string with zero length. In your database, if a user skips an optional field, it should be `NULL`.

---

**Next Step:** [Joins Visually Explained](./04-joins-visually-explained.md)
