---
id: speed-optimization
title: Speed Optimization
---

# Speed Optimization (Tuning for Performance)

> Imagine you are shipping boxes. Do you send a truck for every single box? No! You wait for the truck to be full (Batching) or wait for a certain time (Linger).

## 1. The Producer's Trade-off
There is a constant battle between **Latency** (Speed of one message) and **Throughput** (Total messages per second).

- **Throughput Strategy:** Send big batches. This is more efficient but takes longer to "fill" the batch.
- **Latency Strategy:** Send every message immediately. This is fast for one message but uses more CPU and network overhead.

---

## 2. Key Tuning Parameters
### batch.size (The Truck Size)
- Default: `16KB`.
- **Optimization:** For high-volume apps, increase this to `64KB` or even `128KB`. It allows Kafka to write more data in a single disk operation.

### linger.ms (The Waiting Time)
- Default: `0ms` (Send immediately).
- **Optimization:** Set this to `5ms` or `10ms`. This tells the producer: "Wait just a few milliseconds to see if more messages arrive so we can send them all together." 

---

## 3. Compression (Making it Small)
Sending raw JSON is slow. By enabling **Compression**, you reduce network traffic and disk space.

| Type | Best For |
| :--- | :--- |
| **LZ4** | High-performance, low CPU usage. (Most common) |
| **Snappy** | Good balance of speed and size. |
| **Zstd** | Highest compression, but uses more CPU. |

```mermaid
graph LR
    A[100 Small Msgs] -- linger.ms=10ms --> B[1 Big Batch]
    B -- LZ4 Compression --> C[Fast Network Transfer]
    C --> D[(Kafka Broker)]
```

---

## 💡 Topic-Wise Interview Prep

### Q1: Does compression happen on the Producer or the Broker?
**Answer:** It happens on the **Producer**. This is important because it saves network bandwidth. The Broker just stores the compressed data as-is.

### Q2: Why would you set `linger.ms` to 10ms instead of 0ms?
**Answer:** To improve **Throughput**. Even a small wait of 10ms can allow the producer to group hundreds of messages into one batch, which is 10x more efficient for the disk and network than sending them one by one.

---

**Next Step:** [Exactly-Once Semantics (EOS) & Transactions](./07-transactions-eos.md)
