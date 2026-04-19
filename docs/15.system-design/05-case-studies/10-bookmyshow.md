---
id: bookmyshow
title: Design BookMyShow LLD
---

# 🎟️ Design BookMyShow (Concurrency Mastery)

> **Teacher's Secret:** Two people clicking "Book Seat A1" at the exact same millisecond is the #1 problem. In the MERN stack, we use **Redis Distributed Locking** to solve this.

## 1. The Challenge: Seat Clash
If we use a simple `await db.find(seat)` followed by `await db.update(seat)`, two different requests might both find the seat as "Available" before either one updates it.

### Solution: Redis Locks (SETNX)
We use Redis to "Lock" the seat for 5 minutes.
1.  **Try Lock:** `SET seat:A1:lock 1 NX EX 300` (Set if Not Exists, Expire in 300s).
2.  **If Success:** Proceed to payment.
3.  **If Fail:** Tell the user the seat is already being booked.

---

## 2. Visually Explained (Booking Flow)

```mermaid
sequenceDiagram
    participant U as User
    participant S as Server (Node.js)
    participant R as Redis (Distributed Lock)
    participant D as DB (MongoDB)
    
    U->>S: Book Seat A1
    S->>R: SETNX seat:A1:lock (TTL 5m)
    R-->>S: Success
    S->>D: Update Seat Status: PENDING
    S-->>U: Proceed to Payment!
```

---

## 3. The Code (TypeScript / Node.js)

```typescript
class BookingService {
    async reserveSeat(seatId: string, userId: string): Promise<boolean> {
        // 1. Try to acquire a lock in Redis
        const lockKey = `lock:seat:${seatId}`;
        const acquired = await redis.set(lockKey, userId, 'NX', 'EX', 300);

        if (acquired === 'OK') {
            // 2. Mark in DB as PENDING
            await db.seats.updateOne({ _id: seatId }, { $set: { status: 'PENDING', lockedBy: userId } });
            return true;
        }
        return false;
    }
}
```

---

## 💡 Interview Prep: The Layman Summary
**Question: Why did my seat become available again after 5 minutes?**
**Answer:** "We put the seat in a 'Time-out' room. If you don't pay in 5 minutes, we open the door and let it back into the crowd. This is **Lock Expiry**, and it prevents one person from blocking a seat forever."

---

**Next Step:** [Design Splitwise](./5-splitwise-vending.md)
