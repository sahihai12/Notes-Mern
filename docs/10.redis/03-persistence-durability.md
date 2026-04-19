---
id: redis-persistence
title: Persistence & Durability
---

# Persistence & Durability

> By default, Redis is ephemeral (data is lost if power goes out). To make it a "real" database, we use Persistence.

## 1. RDB (Redis Database)
RDB performs **point-in-time snapshots** of your dataset at specified intervals (e.g., every 5 minutes if 100 keys changed).
- **Pros:** Great for backups, faster restarts.
- **Cons:** You might lose data from the last snapshot if a crash occurs.

## 2. AOF (Append Only File)
AOF logs **every write operation** received by the server. These operations can then be replayed on startup.
- **Pros:** Very durable (nearly zero data loss).
- **Cons:** Larger file sizes and slightly slower than RDB because it logs every command.

## 3. Hybrid (Best of Both Worlds)
Most production environments use both. AOF ensures durability, while RDB allows for quick disaster recovery and backups to the cloud.

---

## 💡 Topic-Wise Interview Prep

### Q1: What is the difference between RDB and AOF?
**Answer:** RDB is a compact, binary snapshot of the dataset at a specific point in time. AOF is a log of every write command executed. RDB is better for fast restarts and backups, while AOF is better for data durability (minimal loss during a crash).

### Q2: What happens if the AOF file gets too large?
**Answer:** Redis has a process called **AOF Rewrite**. It recreates the AOF file by analyzing the current state of the database and writing the minimum set of commands needed to reach that state, significantly reducing the file size.

---

**Next Step:** [Scaling Redis](./04-scaling-redis.md)
