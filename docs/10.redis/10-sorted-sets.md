---
slug: sorted-sets
title: "Redis Data Structures: Sorted Sets (Leaderboards)"
---

# 🏆 Sorted Sets (Zsets)

> **Teacher's Secret:** A **Set** is for unique items. A **Sorted Set** is for unique items with a **Score**. It's the most powerful feature in Redis for things like gaming leaderboards, trending hashtags, or high-priority queues.

## 1. What makes it "Sorted"?
Every item in a Sorted Set has two parts:
1. **Member:** The unique name (e.g., "Sahil").
2. **Score:** A number used for ranking (e.g., 500 points).

Redis automatically keeps everyone in order from Lowest to Highest score.

---

## 2. Essential Zset Commands
- **`ZADD leaderboard 500 "sahil" 400 "alice"`**: Adds users with their scores.
- **`ZRANGE leaderboard 0 -1 WITHSCORES`**: Show everyone from lowest score to highest.
- **`ZREVRANGE leaderboard 0 2 WITHSCORES`**: Show the **Top 3** players (Reverse order).
- **`ZINCRBY leaderboard 50 "sahil"`**: Adds 50 points to Sahil's current score.
- **`ZRANK leaderboard "sahil"`**: Tells Sahil his "Position" in the list (Starts at 0).

---

## 3. Real-World Case: Gaming Leaderboard
Imagine you have 1 million players.
- In **SQL**, getting the "Top 10 players" involves a slow `ORDER BY score DESC` and `LIMIT 10`. 
- In **Redis**, it is almost instant because the list is **always sorted** as you add data. It doesn't have to "Search"; it already knows who is #1.

---

## 💡 Interview Prep: The Layman Summary
| Topic | Layman Way (The Analogy) | Technical Way (The Dev) |
| :--- | :--- | :--- |
| **Sorted Set** | Like a **Classroom Leaderboard**. Whenever a student gets a grade, they move up or down the chart automatically. | A collection of unique members, each associated with a float score. |
| **Why not just Sort a List?** | Sorting a list is like shaking a box and rearranging everything every time you add a new item. Sorted Sets are always in order. | Maintains a data structure (Skiplist + Hash Table) that allows for fast insertion and retrieval. |

---

**Next Step:** [Performance Boost: Redis Pipelines](./11-pipelines.md)
