---
id: date-time-mastery
title: Date & Time Mastery
---

# Date & Time Mastery

> Handling time is one of the most common tasks in web apps—from "Ordered 2 days ago" to "Your subscription expires in 1 month."

## 1. Getting the Current Time
- **NOW():** Current Date + Time (`2024-04-19 14:30:00`).
- **CURDATE():** Just the Date (`2024-04-19`).
- **CURTIME():** Just the Time (`14:30:00`).

## 2. Formatting Dates: `DATE_FORMAT`
Database dates look plain (`YYYY-MM-DD`). We can make them pretty.

```sql
-- "April 19, 2024"
SELECT DATE_FORMAT(NOW(), '%M %d, %Y');

-- "19/04/24"
SELECT DATE_FORMAT(NOW(), '%d/%m/%y');
```

## 3. Date Math: Diffing & Adding
| Function | Action | Real-world Case |
| :--- | :--- | :--- |
| **DATEDIFF** | Days between two dates | "How many days until the delivery?" |
| **DATE_ADD** | Add time | "Set expiry to 30 days from today." |
| **DATE_SUB** | Subtract time | "Find users who haven't logged in for 6 months." |

### Example: Finding "Recent" Orders
```sql
SELECT * FROM orders 
WHERE order_date >= DATE_SUB(CURDATE(), INTERVAL 7 DAY);
```

## 4. Extracting Parts
```sql
SELECT 
    YEAR(order_date), 
    MONTHNAME(order_date), -- "April"
    DAYOFWEEK(order_date)  -- 1 to 7
FROM orders;
```

---

## 💡 Topic-Wise Interview Prep

### Q1: What is the difference between `DATETIME` and `TIMESTAMP` in MySQL?
**Answer:** `DATETIME` stores a relative date (doesn't change with timezones). `TIMESTAMP` stores an absolute point in time (it converts to the current timezone when you read it). `TIMESTAMP` only goes up to the year 2038, while `DATETIME` goes up to 9999.

### Q2: How do you find the age of a person given their `birth_date`?
**Answer:** You can use `DATEDIFF(CURDATE(), birth_date) / 365.25`, or even better, the `TIMESTAMPDIFF(YEAR, birth_date, CURDATE())` function for precision.

---

**Next Step:** [Conditional Logic & Aggregates](./09-conditional-logic.md)
