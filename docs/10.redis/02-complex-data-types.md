---
id: redis-data-types
title: Complex Data Types
---

# Complex Data Types

> Unlike a simple key-value store, Redis allows values to be complex data structures, each optimized for specific performance needs.

## 1. Strings (The Basic)
Can store text, numbers, or even binary data (like images) up to 512MB.
```bash
APPEND mykey " world"
```

## 2. Lists (Queue/Stack)
A collection of strings sorted by insertion order. Perfect for **Message Queues**.
```bash
LPUSH tasks "send_email"
RPOP tasks
```

## 3. Hashes (Object Store)
Maps between string fields and string values. Perfect for **User Objects**.
```bash
HMSET user:1 name "Arjun" age 24
HGET user:1 name
```

## 4. Sets (Unordered Collection)
Unordered collection of unique strings. Perfect for **Tagging** or **Tracking**.
```bash
SADD tags "database" "nosql"
SISMEMBER tags "redis" # Check if member
```

## 5. Sorted Sets (ZSet)
Items are sorted by a floating-point number called a **Score**. Perfect for **Leaderboards**.
```bash
ZADD leaderboard 100 "user_1"
ZADD leaderboard 120 "user_2"
ZRANGE leaderboard 0 -1 WITHSCORES # Get all sorted
```

---

## 💡 Topic-Wise Interview Prep

### Q1: Which data structure would you use to build a real-time leaderboard?
**Answer:** **Sorted Sets (ZSet)**. They maintain items in a sorted order based on a score, and allow for very fast retrieval of ranges (e.g., getting the Top 10 users).

### Q2: What is the benefit of using a Hash over a String for storing a user object?
**Answer:** A Hash allows you to update or retrieve individual fields (like just the `email`) without having to fetch, parse, and re-save the entire object string (which you would have to do with a JSON string). This saves bandwidth and CPU.

---

**Next Step:** [Persistence & Durability](./03-persistence-durability.md)
