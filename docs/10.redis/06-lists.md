---
slug: lists
title: "Redis Data Structures: Lists (Queues & Stacks)"
---

# 📜 Redis Lists

> **Teacher's Secret:** A **Set** is for unique items. A **List** is for **Order**. Think of a List as a "Pipe" of data. You can push things in from the left or right, and pop them out from either end.

## 1. Queues vs Stacks (The Plumbing)
- **Queue (FIFO):** Like a line at a grocery store. First person in is the first person served. (`LPUSH` and `RPOP`).
- **Stack (LIFO):** Like a stack of plates. The last one you put on top is the first one you take off. (`LPUSH` and `LPOP`).

---

## 2. Essential List Commands
- **`LPUSH tasks "Email Sahil"`**: Adds to the **Left** (Starting at the head).
- **`RPUSH tasks "Deploy App"`**: Adds to the **Right** (Adding to the end).
- **`LPOP tasks`**: Takes the first item out from the left.
- **`RPOP tasks`**: Takes the last item out from the right.
- **`LRANGE tasks 0 -1`**: Show **ALL** items in the list (0 to -1 means "Start to End").

---

## 3. Real-World Case: The "Recent Search" Feature
When a user searches for something, you `LPUSH user:101:recent "Shoes"`. 
- If the list gets too long (e.g., more than 10 items), you use **`LTRIM user:101:recent 0 9`**. 
- This command "cuts" the list so only the top 10 most recent searches remain!

---

## 💡 Interview Prep: The Layman Summary
| Topic | Layman Way (The Analogy) | Technical Component |
| :--- | :--- | :--- |
| **`LPUSH` / `RPOP`** | Like a **Tunnel**. Cars enter on one side and come out the other. | Implements a standard First-In-First-Out (FIFO) queue. |
| **`LTRIM`** | Like a **Limiter**. You only keep the 10 most recent photos in your album and delete the rest. | Keeps a list within a specific size, preventing infinite memory growth. |

---

**Next Step:** [Redis Data Structures: Hashes (Objects/Dictionaries)](./07-hashes.md)
