---
slug: sets
title: "Redis Data Structures: Sets (Unique Collections)"
---

# 🍱 Redis Sets

> **Teacher's Secret:** A basic `SET` (from Module 3) is for one piece of data. A **Set** (with an 's') is like a "Bucket" of data. But it's a special bucket: it **refuses** to take duplicates. It's the perfect way to track unique items.

## 1. The Core Rule: No Duplicates
Imagine you are tracking everyone who visited your website today. If "Sahil" visits 10 times, you only want him in your list **once**.
- **Sets** handle this automatically. You don't have to write any `if` statements!

---

## 2. Essential Set Commands
- **`SADD users:online "sahil"`**: Adds "sahil" to the set.
- **`SADD users:online "sahil"`**: (Again) ➡ Redis returns `0` (Already exists).
- **`SMEMBERS users:online`**: Shows everyone in the bucket.
- **`SISMEMBER users:online "alice"`**: Returns `1` if Alice is there, `0` if not.
- **`SCARD users:online`**: Returns the "Card"inality (The total count of unique users).

---

## 3. Real-World Case: Social Media Likes
When a user likes a post, you use `SADD post:101:likes user:55`. 
- If they click "Like" again by mistake, your database stays clean because Sets ignore duplicates.
- To get the like count? Just use `SCARD`.

---

## 💡 Interview Prep: The Layman Summary
| Topic | Layman Way (The Analogy) | Technical Component |
| :--- | :--- | :--- |
| **Set** | Like a **Guest List** at a wedding. Even if someone tells you their name twice, you only write it down once. | An unordered collection of unique strings. |
| **Performance** | Like having a magic list where finding a name takes the same time whether you have 10 names or 10 million names. | Adding, removing, and checking membership is **O(1)** (constant time). |

---

**Next Step:** [Redis Data Structures: Lists (Queues & Stacks)](./06-lists.md)
