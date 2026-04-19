---
id: troubleshooting
title: Troubleshooting Mastery
---

# Troubleshooting & Rebalancing Storms

> Running Kafka is easy. Fixing it when the website is down is the hard part. Let's learn to spot the "Red Flags" before they become disasters.

## 1. Consumer Lag (The #1 Problem)
**What is it?** Your producer is sending 1,000 messages per second, but your consumer can only process 500 per second. You are falling behind.
**The Fix:**
- **Short Term:** Add more consumers to your group (up to the number of partitions).
- **Long Term:** Optimize the consumer code (Use multi-threading or speed up DB writes).

```mermaid
graph LR
    P[Producer] -- 1000/sec --> K[(Kafka)]
    K -- 500/sec --> C[Slow Consumer]
    K -.-> L[Lag: 500/sec]
    style L fill:#f66
```

---

## 2. Partition Skew (The "Hot Partition")
**What is it?** You have 10 partitions, but 90% of your data is going to Partition 0. This happens if you use a "bad" partition key (e.g., grouping by "Country" and most traffic is from "USA").
**The Fix:** Use a more random key or "Salt" the key to distribute data more evenly.

---

## 3. Rebalance Storms
**What is it?** A consumer keeps joining and leaving the group, causing the whole group to stop and start every 30 seconds.
**The Fix:** Check the `session.timeout.ms`. If your consumer takes too long to process a single message, Kafka thinks it died! Increase `max.poll.interval.ms` to give the consumer more time.

---

## 💡 Topic-Wise Interview Prep

### Q1: How do you identify "Consumer Lag"?
**Answer:** Most engineers use a tool like **Burrow** or Prometheus to monitor the "Offset" difference. If the `Log End Offset` is much higher than the `Current Consumer Offset`, you have lag.

### Q2: Why is "Static Membership" good for Kubernetes?
**Answer:** In Kubernetes, pods restart frequently. Without static membership, every pod restart causes a **Rebalance**, which pauses the whole pipeline. Static membership tells Kafka to wait for a specific consumer ID to return before rebalancing.

---

**Next Step:** [System Design Scenarios: Payments vs Logging](./09-design-scenarios.md)
