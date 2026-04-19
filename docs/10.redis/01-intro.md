---
slug: intro
title: "What is Redis? (The Speed Demon)"
---

# ⚡ What is Redis?

> **Teacher's Secret:** Imagine you are in a library. If you want a book, you have to find the shelf, find the row, and then find the book (That's **SQL**). But if you have the book right on your desk, reachable in one second, that's **Redis**.

## 1. The Core Concept (Speed)
Redis stands for **Remote Dictionary Server**. It is an **In-Memory** Database.
- **Traditional DB (MySQL/Mongo):** Stores data on a **Disk** (Hard drive). It's like writing on a piece of paper and putting it in a drawer.
- **Redis:** Stores data in **RAM**. It's like keeping the information in your brain. Accessing RAM is **1000x faster** than accessing a disk!

---

## 2. Why use it? (The Use Cases)
Since it's so fast, we use Redis for:
1. **Caching:** Storing the results of expensive queries so you don't have to ask the main DB again.
2. **Leaderboards:** Real-time scores for games.
3. **Session Management:** Storing login tokens for 1 million users simultaneously.
4. **Pub/Sub:** Real-time chat apps.

---

## 3. The Data Model
Redis is a **Key-Value** store. 
- **Key:** `user:101`
- **Value:** `{"name": "Sahil", "isPro": true}`
It's basically a giant JavaScript Object `{}` but living in your server's RAM and shared across all your services.

---

## 💡 Interview Prep: The Layman Summary
| Topic | Layman Way (The Analogy) | Technical Way (The Dev) |
| :--- | :--- | :--- |
| **In-Memory** | Like keeping a phone number in your head vs. writing it in a notebook. | Data is stored in volatile RAM for sub-millisecond latency. |
| **Persistence** | Like taking a photo of your whiteboard before you leave the office. | Redis can periodically save snapshots of RAM to a disk so data isn't lost if power goes out. |

---

**Next Step:** [Creating a Redis Database (Redis Cloud)](./02-cloud-setup.md)
