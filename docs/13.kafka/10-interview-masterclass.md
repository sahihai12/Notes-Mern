---
id: interview-masterclass
title: Final Kafka Masterclass
---

# Kafka Masterclass (Final Review)

> Congratulations! You've successfully navigated the complex world of Apache Kafka. From Commit Logs to Transactions, you now have the tools of a professional Data Engineer.

## 🌉 The Ultimate Concept Review

### Q1: What is "Zero-Copy" and why does it make Kafka fast?
**Answer:** Zero-copy is a performance feature. Instead of the CPU copying data from the disk to the application memory and then to the network, Kafka tells the OS to copy data **directly from the disk cache to the network card**. This saves massive amounts of CPU and memory bandwidth.

### Q2: What is "At-Least-Once" vs "Exactly-Once"?
**Answer:** "At-least-once" is the default; it ensures No Data Loss, but repeats can happen. "Exactly-once" uses **Transactions** to ensure that data is only written once, even if the producer crashes and retries.

### Q3: Why is "Consumer Lag" the first thing you monitor?
**Answer:** Because it is the "Pulse" of your application. If lag is high, it means your system is not "Real-Time" anymore, and you are building up a debt of unprocessed data that might crash your storage later.

### Q4: When would you use KRaft instead of ZooKeeper?
**Answer:** **Always for new clusters in 2025!** ZooKeeper is being phased out. KRaft is faster, supports millions of partitions, and makes the architecture "Standard Profile" (one software, one config).

### Q5: Explain the significance of the "In-Sync Replica" (ISR) list.
**Answer:** The ISR is the "Safe List." It contains only those followers that are fully caught up with the leader. Kafka will never pick a new leader from outside the ISR because that would lead to "Data Truncation" (losing the messages that only the old leader had).

## 🚀 Final Optimization Checklist
- [x] **Acks:** Set to `1` for speed, `all` for money.
- [x] **Batching:** Tune `batch.size` and `linger.ms` for throughput.
- [x] **Compression:** Use `LZ4` for high-speed logs.
- [x] **Idempotence:** Always `true` for financial/critical apps.
- [x] **Partitions:** Have enough partitions for future scaling.

---

**[← Back to Overview](../7.databases/1.intro.md)** | **[Mastery Home](../../)**
