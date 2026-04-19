---
id: mysql-optimization
title: Indexing & Optimization
---

# Indexing & Optimization

> As your data grows, your queries get slower. Indexing is the single most important technique for keeping your MySQL database fast.

## 1. What is an Index?
An index is a data structure (usually a B-Tree) that allows MySQL to find rows faster without scanning the entire table.

```sql
-- Creating an index
CREATE INDEX idx_user_email ON users(email);

-- Composite Index (Multiple columns)
CREATE INDEX idx_name_age ON users(last_name, first_name);
```

## 2. Using `EXPLAIN`
Before optimizing, you must analyze. The `EXPLAIN` command shows you how MySQL executes a query.

```sql
EXPLAIN SELECT * FROM users WHERE email = 'arjun@example.com';
```
**What to look for:**
- **type:** `ALL` is bad (full table scan). `ref` or `const` is good.
- **rows:** The number of rows MySQL expects to scan.

## 3. Best Practices
- **Index the columns in `WHERE`, `JOIN`, and `ORDER BY` clauses.**
- **Don't over-index:** Every index slows down `INSERT`, `UPDATE`, and `DELETE` operations.
- **Use the correct data types:** Smaller types are faster.

---

## 💡 Topic-Wise Interview Prep

### Q1: How does a B-Tree index help in performance?
**Answer:** A B-Tree index keeps data sorted and allows for logarithmic search time ($O(\log N)$) instead of linear time ($O(N)$). This means instead of checking 1 million rows, MySQL might only need to check 20 nodes to find your data.

### Q2: Why does indexing slow down WRITE operations?
**Answer:** Because every time you insert or update a row, MySQL also has to update the corresponding index data structures to keep them in sync, which adds additional disk I/O.

---

**Next Step:** [MySQL Interview Masterclass](./05-interview-masterclass.md)
