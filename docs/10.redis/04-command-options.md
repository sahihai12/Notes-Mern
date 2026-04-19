---
slug: command-options
title: "Advanced SET: Command Options (EX, NX, XX)"
---

# ⚙️ SET Command Options

> **Teacher's Secret:** A basic `SET` is like permanent ink. But in DevOps, we often want things to disappear or only happen under special rules. This is where **Options** come in.

## 1. Expiration (EX & PX)
Sometimes you want a piece of data to "Self-Destruct" after some time.
- **`EX <seconds>`**: Set the key to expire in seconds.
- **`PX <milliseconds>`**: Set the key to expire in milliseconds.

```bash
SET otp_code "1234" EX 300 # This code will disappear in 5 minutes!
```
- **Real-World Case:** Use this for OTPs, Session tokens, or temporary Caching (so your data doesn't get stale).

---

## 2. Conditional Sets (NX & XX)
These are used for logic without writing an `if` statement.

### NX (Not eXists)
Only set the key **IF it does not already exist**.
```bash
SET username "sahil" NX
```
- **Analogy:** Like trying to claim a username in a game. If someone else already has it, Redis says "No."

### XX (eXists)
Only set the key **IF it ALREADY exists**.
```bash
SET username "sahil" XX
```
- **Analogy:** Like updating your biography. You can't update a bio for a user who doesn't exist.

---

## 3. TTL (Time To Live)
You can check how much time is left before a key "Dies."
- **`TTL otp_code`**: Returns the seconds left.
- **`-1`**: Means the key will live forever.
- **`-2`**: Means the key is already dead/gone.

---

## 💡 Interview Prep: The Layman Summary
| Topic | Layman Way (The Analogy) | Technical Component |
| :--- | :--- | :--- |
| **EX (Expiry)** | Like a **Snapchat Message**. It's visible for a while, then it's gone forever. | Implements automatic memory cleanup (eviction). |
| **NX (Distributed Lock)** | Like a "Bathroom Occupied" sign. You only turn the sign to 'Occupied' if it was Empty. | Crucial for building **Distributed Locks**, preventing two servers from doing the same job at once. |

---

**Next Step:** [Data Structures: Sets (Unique Collections)](./05-sets.md)
