---
id: consumer-mastery
title: Consumer Mastery
---

# Consumer Groups & Rebalancing

> Imagine you have a giant pizza (A Topic with 4 slices/partitions). If you are alone, you must eat all 4 slices. If you bring 3 friends (A **Consumer Group**), each of you eats 1 slice. Much faster!

## 1. Consumer Groups (The Team)
A **Consumer Group** is a set of consumers that work together to process data from a topic.
- **Rule 1:** Each partition can only be read by **ONE** consumer in a group.
- **Rule 2:** If you have more consumers than partitions, the extra consumers will sit idle.

```mermaid
graph TD
    subgraph "Consumer Group A"
    C1[Consumer 1]
    C2[Consumer 2]
    end
    subgraph "Topic: Orders"
    P0[Partition 0]
    P1[Partition 1]
    P2[Partition 2]
    P3[Partition 3]
    end
    C1 --> P0
    C1 --> P1
    C2 --> P2
    C2 --> P3
```

---

## 2. Rebalancing (The "Stop Everything" Moment)
When a consumer joins or leaves a group, Kafka performs a **Rebalance**. It stops all consumers, calculates who should read what, and re-assigns the partitions.

**The Problem:** In the old days, this would freeze the entire system for a few seconds. This is called "Stop-the-world" rebalancing.

---

## 3. Advanced: Static Membership
In modern containerized apps (like Docker/Kubernetes), pods restart frequently. By giving every consumer a `group.instance.id`, you make it a **Static Member**. 

**The Benefit:** If the pod restarts within a few minutes, Kafka says: "Oh, it's just Consumer #5 coming back online. No need to rebalance everything!" This keeps your pipeline smooth.

---

## 💡 Topic-Wise Interview Prep

### Q1: What happens if a consumer in a group crashes?
**Answer:** Kafka will detect the crash (via missing heartbeats), trigger a **Rebalance**, and assign that consumer's partitions to the remaining healthy members of the group.

### Q2: Why would you have more partitions than consumers?
**Answer:** To allow for future scaling. If you have 10 partitions and 2 consumers today, you can easily add 8 more consumers tomorrow to handle a spike in traffic without changing the topic structure!

---

**Next Step:** [Speed Optimization: Linger.ms & Batching](./06-speed-optimization.md)
