---
id: amazon-locker
title: Design Amazon Locker System
---

# 📦 Design Amazon Locker System (LLD)

> **Teacher's Secret:** Think of an Amazon Locker like a **Digital Post Box**. The hard part is managing the "Temporary Access" (The OTP) and the physical sizes of the boxes.

## 1. Flow
1.  **Delivery:** Agent scans package -> Selects size -> Placing -> System generates a **6-digit OTP**.
2.  **Pickup:** Customer enters OTP -> Correct locker pops open -> Marked as **Available**.

---

## 2. Visually Explained (The Flow)

```mermaid
sequenceDiagram
    participant D as Delivery Agent
    participant S as Locker System
    participant C as Customer
    
    D->>S: Scan Package
    S-->>D: Open Locker #102
    D->>S: Close Locker
    S-->>C: SMS: Your OTP is 556677
    C->>S: Enter OTP 556677
    S-->>C: Open Locker #102
```

---

## 3. The Code (TypeScript / Node.js)

```typescript
enum LockerState { AVAILABLE, BOOKED, OCCUPIED }

class Locker {
    constructor(
        public id: string,
        public size: string,
        private state: LockerState = LockerState.AVAILABLE,
        private currentOtp?: string,
        private expiry?: Date
    ) {}

    public open(otp: string): boolean {
        if (this.state === LockerState.OCCUPIED && this.currentOtp === otp) {
            if (new Date() < this.expiry!) {
                this.state = LockerState.AVAILABLE;
                this.currentOtp = undefined;
                return true; // Success!
            }
        }
        return false;
    }
}
```

---

## 💡 Interview Prep: The Layman Summary
**Question: What happens if I don't pick up my package in 3 days?**
**Answer:** "The locker is like a hotel room. If you don't check out on time, the 'Hotel' (Amazon) will send a staff member to take your stuff back to the warehouse so they can rent the room to someone else. We use a **CRON job** in Node.js to check for expired lockers every night."

---

**Next Step:** [Design Uber LLD](./9-uber-booking.md)
