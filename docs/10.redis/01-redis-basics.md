---
id: redis-basics
title: Redis Basics
---

# Redis Basics & Key-Value Concepts

> Redis is an open-source, in-memory data structure store used as a database, cache, message broker, and streaming engine. Its speed comes from the fact that it stores data in RAM.

## 1. Why use Redis?
In a typical MERN application, the database (MongoDB) is on the disk. Accessing disk is slow ($ms$). Redis lives in memory ($ns$), making it perfect for:
- **Session Caching:** Storing user login sessions.
- **Rate Limiting:** Ensuring an API isn't abused.
- **Real-time Leaderboards:** Frequent updates and fast reads.

## 2. Basic Commands
Redis is based on Key-Value pairs. Keys are usually strings, and values can be many things.

```bash
# Setting a value
SET user:1 "Sahil"

# Getting a value
GET user:1

# Expiring a key (TTL - Time to Live)
SETEX session:abc 3600 "active" # Expires in 1 hour

# Incrementing
INCR page_views
```

## 3. The Single-Threaded Mystery
Redis is single-threaded for its core operations. This simplifies the architecture (no locks needed) and avoids the overhead of context switching. Its speed comes from being in-memory and having highly optimized data structures.

---

## 💡 Topic-Wise Interview Prep

### Q1: Why is Redis single-threaded?
**Answer:** Memory access is so fast that the bottleneck is usually network I/O, not CPU. Being single-threaded avoids the complexity of thread management (locks, deadlocks) and makes the source code easier to maintain while remaining incredibly fast.

### Q2: What is "TTL" and why is it important in caching?
**Answer:** TTL stands for Time-To-Live. It allows you to specify when a key should be automatically deleted. This is critical for preventing "Cache Pollution" and ensuring that stale data isn't served indefinitely (e.g., expiring a temporary OTP).

---

**Next Step:** [Complex Data Types](./02-complex-data-types.md)
