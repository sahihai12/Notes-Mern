---
slug: hashes
title: "Redis Data Structures: Hashes (The Data Locker)"
---

# 🗄️ Redis Hashes

> **Teacher's Secret:** A standard `SET` is like a single box. A **Hash** is like a **"Dresser with Drawers."** The dresser has one main name (The Key), but inside it, there are many drawers (Fields) with their own values. This is how we store complex "Objects" in Redis.

## 1. Why not just JSON?
You might think: *"I can just stringify my JavaScript object and use a normal `SET`."* 
- **The Problem:** If you only want to change the user's `email`, you have to `GET` the whole JSON, parse it, change it, stringify it, and `SET` it back. That's slow!
- **The Solution:** A Hash allows you to change **one single field** without touching the others.

---

## 2. Essential Hash Commands
- **`HSET user:101 name "Sahil" age 25`**: Creates the object.
- **`HGET user:101 name`**: Returns "Sahil".
- **`HGETALL user:101`**: Returns everything (Name and Age).
- **`HDEL user:101 age`**: Deletes just the age field.
- **`HINCRBY user:101 age 1`**: Increments the age by 1 directly.

---

## 3. Real-World Case: Session Data
When a user logs in, we store their session in a Hash.
- **Key:** `session:abc-123`
- **Fields:** `userid: 10, ip: 1.2.3.4, device: mobile`
If the user switches from Wi-Fi to Data, we only update the `ip` field using `HSET`. Efficient and fast!

---

## 💡 Interview Prep: The Layman Summary
| Topic | Layman Way (The Analogy) | Technical Way (The Dev) |
| :--- | :--- | :--- |
| **Hash** | Like a **Profile Page**. Each page has a Name, Photo, and Bio. You can rewrite the Bio without erasing the whole page. | A map between string fields and string values. |
| **Why use Hashes?** | Memory efficiency. Redis is specially optimized to store small hashes in a way that uses almost no space. | Optimized for storing multiple small fields within a single bucket. |

---

**Next Step:** [Connect to Code: Using Redis with Node.js (ioredis)](./08-node-client.md)
