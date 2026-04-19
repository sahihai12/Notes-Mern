---
id: design-scenarios
title: Real-World Design Scenarios
---

# System Design Scenarios (Payments vs. Logs)

> Designing a Kafka system is not "one size fits all." You must choose between **Speed** and **Safety** depending on your business. Here are two classic interview scenarios.

## 📉 Scenario A: The Massive Logging Pipeline
**Goal:** You need to collect logs from 5,000 servers and send them to ElasticSearch. 1% data loss is okay.
- **Priority:** High Throughput.
- **Config:**
    - `acks = 1`: Fast but safe enough.
    - `compression.type = lz4`: Fast compression.
    - `batch.size = 128KB`: Large batches for efficiency.
    - `linger.ms = 20ms`: Wait longer to fill those giant batches.
    - `retries = 3`: Don't retry forever; just drop it if the server is down.

---

## 💰 Scenario B: The Financial Payment System
**Goal:** You are moving money between users. 0% data loss is required. Duplicates are forbidden.
- **Priority:** 100% Data Integrity.
- **Config:**
    - `acks = all`: Wait for every safe copy (ISR).
    - `enable.idempotence = true`: Prevent duplicates.
    - `transactional.id = 'TXN_01'`: Coordinate multiple writes.
    - `retries = MAX`: Don't stop trying until the bank acknowledges!
    - `min.insync.replicas = 2`: Always keep at least 2 brokers alive.

---

## Comparison Table

| Feature | **Logging (Scenario A)** | **Payments (Scenario B)** |
| :--- | :--- | :--- |
| **acks** | 1 (Leader Only) | all (Full Cluster) |
| **Throughput** | Extremely High | Low to Medium |
| **Data Loss** | Acceptable (Minor) | Not Tolerated (0) |
| **Compression** | Essential (LZ4) | Optional |
| **Idempotence** | Not required | **MANDATORY** |

```mermaid
graph LR
    subgraph "Design Strategy"
    A[Logs] -- Focus --> B[Speed/Throughput]
    C[Money] -- Focus --> D[Consistency/Safety]
    end
```

---

## 💡 Topic-Wise Interview Prep

### Q1: If you choose "Speed," what is the first config you change?
**Answer:** I would increase `linger.ms` and `batch.size`. This allows more messages to be "packed" into a single request, which is much more efficient for the disk and network.

### Q2: Why set `min.insync.replicas` for Payments?
**Answer:** It acts as a safety barrier. Even if `acks=all`, you might only have 1 broker in the ISR. By setting `min.insync.replicas=2`, you FORCE Kafka to have at least 2 healthy servers before it accepts any money. It prevents a "Single Point of Failure."

---

**Next Step:** [Final Kafka Interview & Optimization Masterclass](./10-interview-masterclass.md)
