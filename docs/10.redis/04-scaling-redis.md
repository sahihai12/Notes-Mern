---
id: scaling-redis
title: Scaling Redis
---

# Scaling Redis (Sentinels & Clusters)

> When your application grows from millions of users to billions, a single Redis instance isn't enough. You need High Availability and Horizontal Scaling.

## 1. Replication (Leader/Follower)
One "Master" node handles all writes, and multiple "Followers" replicate the master. Reads can be spread across followers to increase performance.

## 2. Redis Sentinel (High Availability)
Sentinel is a monitoring system. If the Master node crashes, Sentinel automatically promotes a Follower to be the new Master. This provides **Automatic Failover**.

## 3. Redis Cluster (Horizontal Scaling)
A cluster distributes data across multiple master nodes using **Shards**. This allows Redis to handle data larger than the memory of a single server.
- **Hash Slots:** There are 16,384 slots. Keys are hashed and mapped to these slots across nodes.

---

## 💡 Topic-Wise Interview Prep

### Q1: What is the difference between Redis Sentinel and Redis Cluster?
**Answer:** Sentinel is for **High Availability** (failover for a single dataset). Cluster is for **Scalability** (splitting a huge dataset across multiple nodes). Sentinel makes sure your DB stays up; Cluster makes sure your DB can grow.

### Q2: What is "Sharding" in Redis?
**Answer:** Sharding is the process of partitioning data across multiple Redis nodes. Each node stores a subset of the total keys, which allows the cluster to handle more memory and higher throughput than a single instance.

---

**Next Step:** [Real World MERN](./05-real-world-mern.md)
