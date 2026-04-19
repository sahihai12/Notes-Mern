---
id: write-concerns-atomicity-15
title: "Write Internals: Concerns & Atomicity"
---

# Write Internals: Concerns & Atomicity

> Understanding how MongoDB handles data persistence and concurrent writes is essential for building mission-critical applications.

## 1. Write Concern (w)
Write concern describes the level of acknowledgment requested from MongoDB for write operations.

    a. w: 1 (Default)
        - Acknowledgment from the primary node only.
    b. w: 0 (Unacknowledged)
        - The client doesn't wait for any acknowledgment (Fastest, but risky).
    c. w: "majority"
        - Acknowledgment from a majority of the replica set nodes (Safest).

## 2. Journaling (j)
- **Concept:** The journal is a sequential log on disk that records all data changes.
- **Why it matters:** In the event of a crash, MongoDB uses the journal to recover unsaved data to the data files.
- **Safety:** Use `{ j: true }` to ensure the write is written to the on-disk journal before returning.

## 3. Atomicity in MongoDB
- **Document-Level Atomicity:** A write operation is atomic at the single document level. If you update 5 fields in one document, either all succeed or none do.
- **Multi-Document Transactions:** For operations across multiple documents (like a bank transfer), MongoDB supports **Multi-Document ACID Transactions** (v4.0+).

---

## Technical Summary
| Feature | Role | Implementation |
| :--- | :--- | :--- |
| **Write Concern** | Data durability. | `{ w: "majority" }` |
| **Journaling** | Crash recovery. | `{ j: true }` |
| **Atomicity** | Operation integrity. | Single Doc or session-based Transactions. |

---

## Interview Prep
**Q1: What is the "Journal" in MongoDB and why is it important?**
**Answer:** The journal is a record of all data modifications. It is critical for durability because it allows MongoDB to recover to a consistent state after a sudden crash or power failure.

**Q2: Does MongoDB support Transactions?**
**Answer:** Yes. Since version 4.0, MongoDB supports multi-document transactions using a similar syntax to relational databases (start\_session, start\_transaction, commit\_transaction).
---

**[← Previous Step](./14-update-operations-depth.md)** | **[Next Step: (Continues)](./16-data-modeling-relationships.md) →**
