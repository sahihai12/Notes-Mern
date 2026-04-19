---
slug: pipelines
title: "Advanced Redis: Pipelines (Batching)"
---

# 🚀 Redis Pipelines

> **Teacher's Secret:** Usually, talking to Redis is like a **Walkie-Talkie**. You say "Set name sahil" ➡ You WAIT for the reply ➡ Then you say "Set age 25". This "Waiting" (Latency) adds up! **Pipelines** are like a **Letter**. You write all your requests on one piece of paper, send it once, and get all the answers back at the same time.

## 1. The Latency Problem (RTT)
If your Redis server is in Mumbai and your Node.js app is in Singapore, every command takes 100ms just to travel back and forth (Round Trip Time). 
- 10 commands = **1 second** of waiting.
- With Pipelines, 10 commands = **100ms** total.

---

## 2. Implementation with `ioredis`
It is incredibly simple to use a pipeline in your code.

```javascript
const pipeline = redis.pipeline();

// Add as many commands as you want (they don't run yet!)
pipeline.set('site:name', 'My App');
pipeline.incr('site:visits');
pipeline.sadd('site:tags', 'devops', 'mastery');

// Run them ALL at once
const results = await pipeline.exec();

// 'results' is an array of responses for each command
console.log(results);
```

---

## 3. When to use it?
- **Bulk Imports:** When you are loading 1,000 users into Redis at startup.
- **Atomic Operations:** When you have 5 commands that **must** happen together to keep your data consistent.

---

## 💡 Interview Prep: The Layman Summary
| Topic | Layman Way (The Analogy) | Technical Component |
| :--- | :--- | :--- |
| **Pipelining** | Like going to the supermarket with a **full list** once a week, instead of driving there every time you need a single egg. | Batching multiple commands into a single network request to reduce Round-Trip Time (RTT). |
| **Performance** | It's not about making Redis faster (it's already fast). It's about reducing the **"Travel Time"** on the internet cable. | Optimization of the client-server communication protocol. |

---

**Next Step:** [The Future: Redis Stack (Search, JSON, Bloom Filters)](./12-redis-stack.md)
