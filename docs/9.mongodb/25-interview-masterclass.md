---
slug: interview-masterclass
title: "MongoDB Interview Masterclass"
sidebar_position: 99
---

# 🍃 MongoDB Interview Masterclass

> **Teacher's Secret:** MongoDB interviews are not just about "What is NoSQL?" They are about **Performance** and **Architecture**. If you can explain why `skip()` is slow for 1 million records, you are already ahead of 90% of candidates.

## 1. Pagination: Cursor-based vs Offset
This is the #1 Performance question in MongoDB.

### Offset Pagination (`skip` & `limit`)
- **How it works:** `db.users.find().skip(1000).limit(10)`
- **The Problem:** MongoDB has to read **all 1,010 records**, discard the first 1,000, and show you the 10. For large datasets, this is extremely slow.
- **Analogy:** Like trying to read page 50 of a book by starting from page 1 and flipping every single page until you reach 50.

### Cursor-based Pagination (The Winner)
- **How it works:** `db.users.find({ _id: { $gt: last_seen_id } }).limit(10)`
- **The Advantage:** It uses an index to jump **directly** to the next record. It is lightning fast regardless of whether you are on page 5 or page 5,000.
- **Analogy:** Like using a Bookmark to jump directly to where you left off.

---

## 2. Capped Collections & Size Limits
- **Document Limit:** Every single document in MongoDB has a hard limit of **16MB**. If you need more, you must use **GridFS**.
- **Capped Collections:** Fixed-size collections that work like a **Ring Buffer**. Once the "Bucket" is full, the oldest data is automatically deleted to make room for the new. 
- **Use Case:** Perfect for storing Logs or recent Notifications.

---

## 3. Indexing Strategies
- **TTL Index (Time-To-Live):** Data that deletes itself! 
  - **Interview Example:** Use this for **OTP (One-Time Passwords)** that should expire in 5 minutes.
- **Partial Index:** Only index documents that match a filter.
  - **Interview Example:** Only index users who have `isVerified: true`. This saves disk space and speeds up writes.

---

## 4. Aggregation Pipeline vs MapReduce
- **Aggregation Pipeline:** The modern standard. It's like a **Factory Conveyor Belt**. Data goes in, gets filtered, transformed, and aggregated in stages.
- **MapReduce:** The "Old Way." It uses JavaScript and is much slower because it can't be optimized by the MongoDB engine like the Pipeline can.

---

## 💡 Final Checklist
| Topic | Layman Way (The Analogy) | Technical Key |
| :--- | :--- | :--- |
| **BSON** | A "Compressed JSON" that allows for faster scanning. | Binary JSON (includes types like Date and Binary). |
| **Write Concerns** | Like asking for a "Delivery Receipt" (w: 1) or waiting for "Full Confirmation" (w: majority). | Determines the level of acknowledgment from the database. |
| **Sharding** | Like splitting a giant library into 3 smaller buildings so people don't crowd the entrance. | Horizontal scaling by distributing data across multiple servers. |

---

**Next Track:** [Redis Mastery](../10.redis/redis-basics.md)
