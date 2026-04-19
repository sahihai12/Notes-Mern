---
id: mysql-interview
title: MySQL Interview Masterclass
---

# MySQL Interview Masterclass

> This final module summarizes high-frequency interview questions for MySQL and RDBMS concepts.

## 🚀 Advanced Concepts

### Q1: What is the difference between `WHERE` and `HAVING`?
**Answer:** `WHERE` is used to filter rows **before** any groupings are made. `HAVING` is used to filter groups created by the `GROUP BY` clause. You cannot use aggregate functions (like `SUM` or `COUNT`) in a `WHERE` clause, but you can in `HAVING`.

### Q2: What is "Database Normalization" and why is it important?
**Answer:** Normalization is the process of organizing data to minimize redundancy and dependency. It involves dividing large tables into smaller ones and relating them. Benefits include saving storage space and preventing data anomalies (Update, Delete, and Insert anomalies).

### Q3: Explain 1NF, 2NF, and 3NF.
- **1NF:** Each column must contain atomic (indivisible) values.
- **2NF:** Must be in 1NF and all non-key columns must depend on the entire primary key.
- **3NF:** Must be in 2NF and there should be no transitive dependencies (no non-key column depending on another non-key column).

### Q4: What is a "Self Join"?
**Answer:** A Self Join is a regular join but where a table is joined with itself. This is useful for hierarchical data, such as a `users` table where a `manager_id` refers back to the `id` of another user in the same table.

### Q5: What is the difference between `CHAR` and `VARCHAR`?
**Answer:** `CHAR` is fixed-length (it pads the string with spaces to reach the defined length), while `VARCHAR` is variable-length (it only uses as much space as the string needs plus a few bytes for length info). `CHAR` is slightly faster for fixed-size data like country codes.

---

**[← Back to Overview](../7.databases/1.intro.md)** | **[Back to Databases Roadmap](../7.databases/1.intro.md)**
