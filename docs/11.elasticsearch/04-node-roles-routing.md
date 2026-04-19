---
id: node-roles-routing
title: Node Roles & Routing
---

# Node Roles & Routing

> In a big company, everyone has a job. In an ElasticSearch cluster, every server (Node) has a **Role**.

## 1. Node Roles (The Job Descriptions)
You can tell each server in your cluster exactly what it should focus on:

- **Master Node:** The "Manager." It handles cluster-wide actions like creating/deleting indexes and tracking which nodes are online.
- **Data Node:** The "Warehouse." It holds the shards and does the heavy lifting of searching and indexing data.
- **Ingest Node:** The "Pre-Processor." It transforms data (like Logstash) *before* it gets stored in a Data node.
- **Coordinating Node:** The "Receptionist." Every node can act as this. It takes your request, sends it to the right data nodes, and bundles the answers back to you.

---

## 2. How to set up Multi-Node? (Single System)
For testing, you can run multiple nodes on **one system** by giving each node a different `node.name` and the same `cluster.name`. ElasticSearch will automatically form a cluster.

---

## 3. Shard Routing (How ES finds data)
When you ask for Document `ID: 123`, how does ES know which shard it's in? It uses a simple math formula:

```text
shard = hash(routing_id) % number_of_primary_shards
```

### Why does this matter?
Because this formula depends on the **Number of Primary Shards**, you cannot change that number later. If you did, existing data wouldn't be found because the math would point to a different shard!

```mermaid
graph LR
    A[Search ID: 123] --> B{Routing Formula}
    B -- "Result: Shard 2" --> C[Go to Shard 2]
```

---

## 💡 Topic-Wise Interview Prep

### Q1: What happens if the Master node goes down?
**Answer:** The cluster will hold an "Election." Other master-eligible nodes will vote, and a new Master will be chosen automatically. The cluster will be temporarily in a "Red" or "Yellow" state during this process.

### Q2: Why would you use a dedicated Ingest Node?
**Answer:** If you are doing heavy data transformation (like complex regex or script-based cleaning), it can slow down your searches. By using a dedicated Ingest node, you keep the "search" power of your Data nodes fast and separate from the "cleaning" work.

---

**Next Step:** [Internal Ops: Read/Write Paths & Concurrency](./05-internal-ops-concurrency.md)
