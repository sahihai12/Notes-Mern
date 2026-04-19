---
id: indexing-strategy
title: Indexing Strategy & Maintenance
---

# Indexing Strategy & Maintenance

> Creating indexes is easy. Creating the **right** index and keeping it healthy is the engineering challenge.

## 1. High-Performance Indexing Strategies
- **Cardinality:** This is the ratio of unique values to total rows. 
    - **High Cardinality:** `user_id`, `email` (Good for indexing).
    - **Low Cardinality:** `gender`, `is_active` (Bad for indexing, MySQL will likely scan the whole table anyway).
- **Prefix Indexing:** For long strings (like `address`), index only the first 10-20 characters to save space.
- **Composite Index (Order Matters):** If you index `(last_name, first_name)`, searching for `last_name` is fast, but searching only for `first_name` will be slow!

## 2. Rowstore vs Columnstore
| Index Type | Storage | Best Case |
| :--- | :--- | :--- |
| **Rowstore (B-Tree)** | Stores all columns of a row together. | Quick single-row lookups (OLTP). |
| **Columnstore** | Stores each column separately. | Aggregations over millions of rows (OLAP/Analytics). |

## 3. Maintenance: Keeping it Fast
As rows are updated and deleted, your index can become "fragmented" (full of holes). 
- **The fix:** `OPTIMIZE TABLE my_table;`
This shrinks the file and reorganizes the index for better speed.

---

## 💡 Topic-Wise Interview Prep

### Q1: What is a "Covering Index"?
**Answer:** A covering index is an index that contains all the fields required by a query. If you `SELECT name FROM users WHERE id = 1` and you have an index on both `id` and `name`, MySQL doesn't even need to look at the actual table—it gets everything from the index itself. This is extremely fast!

### Q2: Why is the order of columns in a Composite Index important?
**Answer:** Because an index on `(A, B)` can be used to search for `A` or `A and B`, but it **cannot** be used to search for `B` alone. This is known as the **Leftmost Prefix Rule**.

---

**Next Step:** [Execution Plans & Optimizer](./16-performance-execution-plans.md)
