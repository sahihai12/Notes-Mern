---
slug: basic-commands
title: "Redis Basics: Basic Commands"
---

# 🛠️ Basic Redis Commands

> **Teacher's Secret:** Every advanced Redis user started by playing with three buttons: **SET**, **GET**, and **DEL**. It's like a digital Post-it note. You write on it, you read it, and you throw it away.

## 1. Writing Data (SET)
The command `SET` creates or updates a value.
```bash
SET username "sahil"
```
- **Analogy:** Labeling a box "username" and putting the paper "sahil" inside.

---

## 2. Reading Data (GET)
The command `GET` retrieves the value of a key.
```bash
GET username 
# Output: "sahil"
```
- **Wait!** If the key doesn't exist, Redis returns `(nil)` (basically `null`).

---

## 3. Checking & Deleting (EXISTS & DEL)
- **`EXISTS username`**: Returns `1` if it exists, `0` if not.
- **`DEL username`**: Deletes the key immediately.

---

## 4. Special Commands for Numbers (INCR)
Redis is smart. If the value is a number, you can do math without even reading it!
- **`SET counter 10`**
- **`INCR counter`**: Now it's 11.
- **`DECR counter`**: Now it's 10 again.
- **Why?** This is much faster than `GET counter` ➡ `counter + 1` ➡ `SET counter`. (It's also safe for high-traffic websites).

---

## 💡 Interview Prep: The Layman Summary
| Topic | Layman Way (The Analogy) | Technical Component |
| :--- | :--- | :--- |
| **`SET`** | Like writing a name on a whiteboard. | Assigns a string value to a key in memory. |
| **`INCR`** | Like a person with a "Tally Counter" clicking a button. | Atomic increment of a value. It prevents "Race Conditions" where two people try to update the counter at the same time. |

---

**Next Step:** [Controlling Data: Command Options (EX, PX, NX, XX)](./04-command-options.md)
