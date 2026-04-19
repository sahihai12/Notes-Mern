---
id: capped-collections-20
title: Capped Collections
---

# Capped Collections

> Capped collections are fixed-size collections that support high-throughput operations. Once the size limit is reached, they automatically overwrite the oldest documents.

## High-Performance Features
These collections work like a "Circular Buffer" at the storage engine level.

    a. Pre-allocated Space
        - You must specify the maximum size in bytes upfront.
        - **Advantage:** Prevents disk fragmentation as space is "reserved."
        ```javascript
        db.createCollection("logs", { capped: true, size: 1000000, max: 1000 })
        ```

    b. Guaranteed Order
        - Documents are stored in the exact order of insertion.
        - **Internals:** Documents cannot move or grow, ensuring the disk pointer always moves forward.

    c. Tailable Cursors
        - Similar to the `tail -f` command in Linux.
        - **Use Case:** "Listening" for new log entries as they arrive in real-time.

## When to Use?
| Use Case | Why Capped? |
| :--- | :--- |
| **System Logging** | FIFO log rotation without maintenance scripts. |
| **Caching** | Automated removal of oldest items. |
| **OPLOG** | MongoDB's internal synchronization uses capped collections. |

---

## Interview Prep
**Q1: What are the main limitations of Capped Collections?**
**Answer:** You cannot delete individual documents (only the entire collection), and you cannot update documents if the update increases their size.

**Q2: Why are capped collections faster for "Natural Sort" queries?**
**Answer:** Because documents are physically stored in insertion order on the disk, MongoDB can perform a sequential scan to find the latest data without needing an index on a timestamp field.
---

**[← Previous Step](./19-geospatial-mastery.md)** | **[Next Step: (Continues)](./21-backup-restore.md) →**
