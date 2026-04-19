---
id: mysql-foundations
title: Foundations & Selection
---

# SQL Foundations & Selection

> Welcome to the MySQL Mastery Series. We will use a **Global E-commerce Store** as our consistent real-world example throughout this course.

## 1. What is SQL? (Visually Explained)
SQL (Structured Query Language) is the language used to talk to Relational Databases. Imagine a spreadsheet where everything is strictly organized.

```mermaid
graph LR
    A[User Request] --> B{SQL Query}
    B --> C[(MySQL Database)]
    C --> D[Excel-like Table]
    D --> E[Record/Row]
```

## 2. SQL vs NoSQL: When to choose what?
In our E-commerce app:
- **Use MySQL (SQL)** for **Orders and Payments** (Where money is involved, accuracy is 100% required).
- **Use MongoDB (NoSQL)** for **Product Reviews** (Where data can be messy and changes often).

## 3. The First Query: `SELECT`
The `SELECT` statement is how we "read" data.

```sql
-- "Hey MySQL, show me the names and prices of all products"
SELECT name, price 
FROM products;

-- "Now only show me products cheaper than $50"
SELECT * 
FROM products 
WHERE price < 50;
```

---

## 💡 Topic-Wise Interview Prep

### Q1: Is SQL a database?
**Answer:** No. SQL is the **language**. MySQL, PostgreSQL, and SQL Server are the **Database Management Systems (DBMS)** that understand and execute SQL.

### Q2: What is a "Relational" database?
**Answer:** It is a database that organizes data into tables which can be linked (related) to each other based on data common to each.

---

**Next Step:** [DDL & DML Mastery](./02-ddl-dml.md)

