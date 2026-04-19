---
id: indexing-deep-dive
title: Indexing Deep Dive
---

# Indexing Deep Dive

> If your database is a library, an Index is the catalog at the front. Without it, you have to read every book to find one piece of info.

## 1. How a B-Tree Index Works (Visual)
MySQL uses a structure called a **B-Tree** to store indexes. It allows the database to find any value in just a few "jumps."

```mermaid
graph TD
    Root[Root: 100-500] --> L1[Branch: 100-300]
    Root --> L2[Branch: 301-500]
    L1 --> Leaf1[Leaf: 101, 150, 201]
    L1 --> Leaf2[Leaf: 250, 280, 400]
```

## 2. Clustered vs Non-Clustered Index
| Type | Analogy | Storage |
| :--- | :--- | :--- |
| **Clustered Index** | A Dictionary (The data *is* in alphabetical order). | The actual data is stored in the leaf nodes. |
| **Non-Clustered Index** | Book Index (A separate list pointing to a page). | Stores a "pointer" to the actual data location. |

- **Clustered:** You can only have **one** per table (Primary Key).
- **Non-Clustered:** You can have **many** (e.g., Email index, Name index).

## 3. Index Types in MySQL
- **PRIMARY KEY:** A unique, clustered index that identifies every row.
- **UNIQUE INDEX:** Prevents duplicate values but allows for multiple unique indexes per table.
- **INDEX (Normal):** Just for performance, doesn't enforce uniqueness.

```sql
-- Adding a normal index for search speed
CREATE INDEX idx_user_email ON users(email);
```

---

## 💡 Topic-Wise Interview Prep

### Q1: Why can you only have one Clustered Index per table?
**Answer:** Because a Clustered Index defines how the **physical** data is sorted on the disk. You cannot physically sort the same set of rows in two different orders (e.g., you can't have a phone book sorted by both Name AND Phone Number simultaneously).

### Q2: Is the Primary Key always a Clustered Index in MySQL (InnoDB)?
**Answer:** Yes. In the InnoDB engine, the Primary Key is always the Clustered Index. If you don't define one, MySQL will create a hidden one for you.

---

**Next Step:** [Indexing Strategy & Maintenance](./15-indexing-strategy-maintenance.md)
