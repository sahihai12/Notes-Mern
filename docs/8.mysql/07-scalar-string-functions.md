---
id: scalar-string-functions
title: Scalar & String Functions
---

# Scalar & String Functions

> Functions are like little "tools" that transform your data as you retrieve it. 

## 1. String Functions: Cleaning up Text
Often, data in the database is messy (e.g., lowercase names, extra spaces).

| Function | Action | Example |
| :--- | :--- | :--- |
| **CONCAT** | Join strings | `CONCAT(first, ' ', last)` -> "Arjun Singh" |
| **UPPER/LOWER** | Change case | `UPPER('delhi')` -> "DELHI" |
| **TRIM** | Remove spaces | `TRIM('  hi  ')` -> "hi" |
| **SUBSTRING** | Get a part | `SUBSTRING('Sahil', 1, 2)` -> "Sa" |
| **REPLACE** | Swap text | `REPLACE(email, '.com', '.net')` |

```sql
-- Formatting names for a report
SELECT CONCAT(UPPER(first_name), ' ', last_name) AS full_name 
FROM users;
```

## 2. Number Functions: Handling Math
```sql
SELECT 
    ROUND(price, 2), -- Round to 2 decimal places
    ABS(-50),        -- Absolute value (50)
    CEIL(4.1),       -- Round up (5)
    FLOOR(4.9)       -- Round down (4)
FROM products;
```

## 3. NULL Functions: The Safety Net
When data is missing (`NULL`), your app might crash. These functions provide a fallback.
- **COALESCE(val, fallback):** Returns the fallback if val is NULL.
- **NULLIF(val1, val2):** Returns NULL if both values are equal (used to prevent division by zero).

```sql
-- "If they didn't add a nickname, just call them 'Valued Customer'"
SELECT COALESCE(nickname, 'Valued Customer') FROM users;
```

---

## 💡 Topic-Wise Interview Prep

### Q1: What is the difference between `CONCAT` and `CONCAT_WS`?
**Answer:** `CONCAT_WS` stands for "Concat With Separator." It allows you to specify a separator (like a space or comma) once at the beginning, and it automatically skips any `NULL` values in the list.

### Q2: Why is `COALESCE` useful in reporting?
**Answer:** Because it allows you to replace ugly `NULL` values in a report with meaningful text (like "N/A" or "0"), making the data easier for humans to read.

---

**Next Step:** [Date & Time Mastery](./08-date-time-mastery.md)
