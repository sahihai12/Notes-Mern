---
id: table-partitioning
title: Scaling (Table Partitioning)
---

# Scaling (Table Partitioning)

> What happen when you have a 500GB table with 1 billion rows? Any single query—even with an index—becomes slow. Partitioning is the solution.

## 1. What is Table Partitioning? (Visual)
Partitioning splits a large table into smaller, physical pieces called **Partitions**, while keeping it as a **single table** from your app's perspective.

```mermaid
graph TD
    A[Huge Order Table] --> B[Partition 2022]
    A --> C[Partition 2023]
    A --> D[Partition 2024]
    B -- Logically --> E[One Table]
    C -- Logically --> E
    D -- Logically --> E
```

## 2. Types of Partitioning
- **RANGE Partitioning:** Dates or IDs (e.g., Orders from 2023, 2024).
- **LIST Partitioning:** Specific values (e.g., Partition by `Country`: India, USA, UK).
- **HASH Partitioning:** Distributes rows based on a formula (Useful for even distribution).

### Case Example: Range by Year
```sql
CREATE TABLE orders (
    id INT,
    order_date DATE,
    amount DECIMAL(10,2)
)
PARTITION BY RANGE (YEAR(order_date)) (
    PARTITION p2022 VALUES LESS THAN (2023),
    PARTITION p2023 VALUES LESS THAN (2024),
    PARTITION p2024 VALUES LESS THAN (2025)
);
```

## 3. Why Partition?
1. **Performance:** When you search for orders in 2024, MySQL **ignores** the 2022 and 2023 partitions. This is called **Partition Pruning**.
2. **Maintenance:** You can delete old data (e.g., from 2010) instantly by dropping its partition instead of running a slow `DELETE` query.

---

## 💡 Topic-Wise Interview Prep

### Q1: What is "Partition Pruning"?
**Answer:** It is an optimization where the MySQL query optimizer only scans the specific partitions that contain the relevant data, skipping the rest. This drastically reduces Disk I/O.

### Q2: Does partitioning replace Indexing?
**Answer:** No. They work together. Partitioning handles the **global** organization of huge amounts of data, while Indexing handles the **local** search speed within those partitions.

---

**Next Step:** [ETL & Data Warehousing](./19-data-engineer-intro.md)
