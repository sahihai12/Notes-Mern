---
id: sharding-replication
title: Sharding & Replication
---

# Sharding & Replication (Distributed Magic)

> How does ElasticSearch handle 100 Terabytes of data without crashing? It uses a strategy called **Sharding**.

## 1. What is a Shard? (Level 1: Horizontal Scaling)
Imagine you have a giant library (Your Index). If the library is too big for one building, you split the books into 5 smaller buildings. 
- Each smaller building is a **Shard**.
- Together, they form your **Index**.

**The Benefit:** If you search for a book, all 5 buildings can search their shelves at the **same time**. This is why ElasticSearch is so fast.

```mermaid
graph TD
    subgraph "Index: Products"
    S1[Shard 1]
    S2[Shard 2]
    S3[Shard 3]
    end
```

---

## 2. Primary vs. Replica Shards (Level 2: Safety)
What happens if one building (Shard) catches fire? You lose your data. To prevent this, ElasticSearch uses **Replicas**.

- **Primary Shard:** The "Original" copy. All write operations (Insert/Update) go here first.
- **Replica Shard:** A "Backup" copy. If the primary dies, the replica takes over. 

**Pro Tip:** Replicas also make searching faster because they can handle "Read" requests while the Primary is busy.

---

## 3. Distributed Setup (Visual)
ElasticSearch automatically moves these shards across different "Nodes" (Servers) so that a Primary and its Replica are **never** on the same server.

```mermaid
graph TD
    subgraph "Node A (Server 1)"
    P0[Primary Shard 0]
    R1[Replica Shard 1]
    end
    subgraph "Node B (Server 2)"
    P1[Primary Shard 1]
    R0[Replica Shard 0]
    end
```

---

## 💡 Topic-Wise Interview Prep

### Q1: Can you change the number of Primary Shards after an index is created?
**Answer:** **No.** You must decide the number of Primary Shards at the time of index creation. If you want to change it later, you have to use the **Reindex API** to move data to a new index. (Note: You *can* change the number of Replicas anytime).

### Q2: What is "Split-Brain" in a cluster?
**Answer:** It’s a dangerous situation where a cluster loses connection between nodes, and two different nodes both think they are the "Master." They start managing data separately, leading to data corruption. Modern ElasticSearch prevents this using a voting system.

---

**Next Step:** [Cluster Mechanics: Node Roles & Routing](./04-node-roles-routing.md)
