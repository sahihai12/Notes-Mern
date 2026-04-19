---
id: redis-interview
title: Redis Interview Masterclass
---

# Redis Interview Masterclass

> This module covers advanced real-world scenarios and high-frequency interview questions for Redis in a MERN stack environment.

## 🚀 Architectural Scenarios

### Q1: How do you prevent "Cache Avalanche"?
**Answer:** A cache avalanche occurs when a large number of keys expire at the same time, causing a massive spike in database load.
- **Solution:** Add a random jitter (variance) to the TTL of keys so they don't expire simultaneously.

### Q2: What is "Cache Penetration" and how do you stop it?
**Answer:** This happens when requests are made for keys that don't exist in the cache OR the database (e.g., malicious user trying random IDs). The requests always hit the database.
- **Solution 1:** Cache the "null" result with a short TTL.
- **Solution 2:** Use **Bloom Filters** to quickly check if a key might exist.

### Q3: Explain "Cache Sideline Strategy" (Lazy Loading).
**Answer:**
1. App checks Redis first.
2. If Miss: App fetches from DB.
3. App writes the data back to Redis for next time.
4. If Hit: Return data immediately.

### Q4: When would you NOT use Redis?
**Answer:** When data consistency is more important than speed (e.g., monetary transactions that must be durable immediately) or when the data is too large to fit in memory and doesn't benefit significantly from caching.

---

**[← Back to Start](../7.databases/1.intro.md)** | **[Back to Databases List](../7.databases/1.intro.md)**
