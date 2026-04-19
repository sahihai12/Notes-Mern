---
id: zookeeper-kraft
title: ZooKeeper vs KRaft
---

# ZooKeeper vs KRaft (The Architecture Evolution)

> In the old days, Kafka was like a computer that needed an external battery (ZooKeeper) to stay on. Now, Kafka is "Self-Powered" using **KRaft**.

## 1. What was ZooKeeper? (The External Brain)
For 10 years, Kafka used an external service called **ZooKeeper** to:
- Elect the Controller (The Boss broker).
- Store metadata (Who are the brokers? What are the topics?).
- Handle ACLs (Permissions).

**The Problem:** Running ZooKeeper was difficult. It was "another thing to manage," and it limited Kafka’s scale because syncing metadata between two different systems was slow.

---

## 2. What is KRaft? (The Internal Brain)
**KRaft** (Kafka Raft) is the new architecture that removes the need for ZooKeeper. Kafka now stores its own metadata internally in a special topic called `__cluster_metadata`.

```mermaid
graph TD
    subgraph "Old Architecture (ZooKeeper)"
    ZK[ZooKeeper Cluster] -- Manages --> B1[Broker]
    ZK -- Manages --> B2[Broker]
    end
    subgraph "Modern Architecture (KRaft)"
    K1[Broker / Controller Node] -- Internal Raft --> K2[Broker / Data Node]
    end
```

### Why the switch?
1.  **Speed:** Failover is almost instant.
2.  **Scalability:** You can now have millions of partitions in one cluster.
3.  **Simplicity:** You only have to install and monitor **one** piece of software (Kafka).

---

## 💡 Topic-Wise Interview Prep

### Q1: Can you move a Kafka cluster from ZooKeeper to KRaft without losing data?
**Answer:** **Yes.** Kafka provides a "Migration Mode" where you run both simultaneously, sync the metadata, and then gracefully turn off ZooKeeper.

### Q2: Why is the "Controller" so important in a cluster?
**Answer:** The Controller is the "Brains of the Operation." Whenever a broker crashes, the Controller is the one that says: "Broker 5 is dead! Partition 0, we need a new Leader from the ISR! Go!" Without a controller, the cluster becomes paralyzed.

---

**Next Step:** [Producer Mastery: Acks, Retries, & Idempotence](./04-producer-mastery.md)
