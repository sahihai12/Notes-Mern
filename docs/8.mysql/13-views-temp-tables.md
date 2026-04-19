---
id: views-temp-tables
title: Virtual Tables (Views & Temp)
---

# Virtual Tables (Views & Temp)

> Sometimes you need a shortcut to a complex query, or a middle-ground to store calculation results. 

## 1. Views: The "Saved Query"
A view is a virtual table. It doesn't store data itself; it just "saves" a SELECT query and gives it a name.

```sql
-- Creating a view for "Active Spenders"
CREATE VIEW active_spenders AS
SELECT u.name, SUM(o.amount) as total
FROM users u
JOIN orders o ON u.id = o.user_id
GROUP BY u.id
HAVING total > 1000;

-- Now you can query it like a real table!
SELECT * FROM active_spenders WHERE name LIKE 'A%';
```

## 2. CTAS (Create Table AS Select)
This creates a **real, physical table** and fills it with data from a query. 
- **Use Case:** Creating a backup or a summary table for static reports.

```sql
CREATE TABLE high_value_customers_2023 AS
SELECT * FROM customers WHERE total_spend > 5000;
```

## 3. Temporary Tables
Temporary tables only exist during your **current database session**. Once you disconnect, they are deleted automatically.
- **Use Case:** Complex multi-step calculations where you need to store midway results without cluttering the DB.

```sql
CREATE TEMPORARY TABLE temp_top_products AS
SELECT id, sales_count FROM products ORDER BY sales_count DESC LIMIT 10;
```

## 4. Comparison Table (Critical)

| Feature | **CTE** | **View** | **Temp Table** | **CTAS** |
| :--- | :--- | :--- | :--- | :--- |
| **Duration** | Single Query | Permanent | Session Only | Permanent |
| **Storage** | Memory only | Definition only | Disk/Memory | Full Disk |
| **Indexing** | No | No (usually) | **Yes** | **Yes** |

---

## 💡 Topic-Wise Interview Prep

### Q1: When would you use a View instead of a CTE?
**Answer:** Use a **View** when you have a complex query that many different users or apps need to run frequently. Use a **CTE** for one-off complex logic that is only needed for a single script.

### Q2: Can you index a Temporary Table?
**Answer:** Yes! This is a major advantage of Temporary Tables over CTEs. If you have a huge amount of intermediate data, you can create a Temp Table, index it, and then join against it for massive speed gains.

---

**Next Step:** [Indexing Deep Dive](./14-indexing-deep-dive.md)
