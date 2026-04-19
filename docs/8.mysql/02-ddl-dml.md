---
id: ddl-dml
title: DDL & DML Mastery
---

# DDL & DML Mastery

> In this module, we will learn how to build the "Blueprints" (DDL) and how to move "Furniture" (DML) in our database.

## 1. DDL: Data Definition Language
DDL is used to define the **structure** of your database. Think of it as building the rooms in a house.

```mermaid
graph TD
    A[DDL Commands] --> B[CREATE: Build a table]
    A --> C[ALTER: Change a table]
    A --> D[DROP: Delete a table]
    A --> E[TRUNCATE: Empty a table]
```

### Example: Building the "Users" table
```sql
-- Creating the structure
CREATE TABLE users (
    user_id INT PRIMARY KEY AUTO_INCREMENT,
    full_name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Adding a new column (Age)
ALTER TABLE users ADD COLUMN age INT;
```

## 2. DML: Data Manipulation Language
DML is used to work with the **actual data** inside the rooms. 

| Command | Action | Real-world Case |
| :--- | :--- | :--- |
| **INSERT** | Add data | New user signs up. |
| **UPDATE** | Change data | User changes their password. |
| **DELETE** | Remove data | User deletes their account. |

### Example: Managing Data
```sql
-- Adding a user
INSERT INTO users (full_name, age) VALUES ('Arjun Singh', 25);

-- Updating a user's age
UPDATE users SET age = 26 WHERE user_id = 1;

-- Deleting a specific user
DELETE FROM users WHERE user_id = 1;
```

---

## 💡 Topic-Wise Interview Prep

### Q1: What is the difference between `DROP` and `TRUNCATE`?
**Answer:** `DROP` deletes the **entire table** (the structure and the data). `TRUNCATE` only deletes the **data** inside the table but keeps the room (structure) for future data.

### Q2: Why is the `WHERE` clause critical in `UPDATE` and `DELETE`?
**Answer:** Without a `WHERE` clause, an `UPDATE` or `DELETE` command will affect **every single row** in the table. For example, `DELETE FROM users` will clear your entire user database!

---

**Next Step:** [Advanced Filtering & Logic](./03-filtering-logic.md)
