---
id: internal-ops-concurrency
title: Internal Ops & Concurrency
---

# Internal Ops & Concurrency

> Have you ever wondered what *exactly* happens inside ElasticSearch when you click "Save"? Let’s take a look under the hood.

## 1. The Write Path (Visually Explained)
When you save a document, ElasticSearch ensures it's safe before telling you "Done."

1.  **Incoming:** Request hits a Coordinating Node.
2.  **Route:** Formula finds the Correct **Primary Shard**.
3.  **Validate:** Primary Shard writes to its own disk.
4.  **Replicate:** Primary sends the data to all **Replica Shards** simultaneously.
5.  **Confirm:** Once replicas say "Got it!", the Primary tells you the write was successful.

```mermaid
sequenceDiagram
    participant U as User
    participant C as Coord Node
    participant P as Primary Shard
    participant R as Replica Shards
    U->>C: Write Request
    C->>P: Route to Primary
    P->>P: Locally Write
    P->>R: Send to Replicas
    R-->>P: Ack
    P-->>C: Success
    C-->>U: Done!
```

---

## 2. seq_no and primary_term
These are "Hidden Fields" in every document used for data integrity.
- **_seq_no (Sequence Number):** A counter that increases with every operation on a shard. It helps replicas stay in sync.
- **_primary_term:** Increases every time a new Primary Shard is elected. It prevents an old, "ghost" primary from causing damage.

---

## 3. Optimistic Concurrency Control
Imagine two users update the same "Product Inventory" at the exact same millisecond. 
In order to prevent one user from accidentally erasing the other's changes, ElasticSearch uses `if_seq_no` and `if_primary_term`. 

**The Rule:** If the sequence number on the server has changed since you last checked, ES will throw a **409 Conflict** error. You must then refresh and try again.

---

## 💡 Topic-Wise Interview Prep

### Q1: Why does ElasticSearch write to the Primary shard first?
**Answer:** To ensure consistency. The Primary acts as the "Single Source of Truth." If everyone wrote to different replicas at once, the data would become messy and out of sync.

### Q2: What is the benefit of "Optimistic" concurrency over "Pessimistic" locking?
**Answer:** Pessimistic locking (locking a row) slows down the database for everyone else. Optimistic concurrency allows everyone to work fast and only stops the process if a real conflict actually happens at the very last step. It is much better for high-performance search engines.

---

**Next Step:** [Advanced Document Ops: Bulk, Update, & Delete by Query](./06-document-mastery.md)
