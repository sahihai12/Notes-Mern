---
id: rate-limiter
title: Design Rate Limiter (LLD)
---

# 🛡️ Design Rate Limiter (LLD)

> **Teacher's Secret:** A Rate Limiter is like a **Bouncer** at a club. In the MERN stack, this is usually a middleware that sits in front of your routes to prevent spam.

## 1. Algorithm: Token Bucket
**The Concept:** You have a bucket that can hold `N` tokens. Every second, `R` tokens are added to the bucket. Every request takes 1 token. Empty bucket? Request rejected (429 Too Many Requests).

```mermaid
flowchart TD
    Gen([Token Generator]) -->|Refill R/sec| Bucket[(Token Bucket: N tokens)]
    Request[Incoming Request] -->|check| Valid{Tokens > 0?}
    Valid -->|Yes| Allow[Allow & Consume 1]
    Valid -->|No| Reject([Reject 429])
    Allow -->|process| Logic([API Logic])
```

---

## 2. In the Node.js World (TypeScript)

In Node.js, we don't worry about "Threads" like in Java, but we do worry about **Cluster-wide state**. If you have 5 instances of your server, they all need to share the same bucket. That's why we use **Redis**.

```typescript
class RedisRateLimiter {
    private capacity: number = 10;
    private refillRate: number = 1; // 1 token per sec

    async allowRequest(userId: string): Promise<boolean> {
        // 1. Get current tokens from Redis
        const bucket = await redis.get(`rate:${userId}`);
        const data = bucket ? JSON.parse(bucket) : { tokens: this.capacity, lastRefill: Date.now() };

        // 2. Refill based on time passed
        const now = Date.now();
        const timePassed = (now - data.lastRefill) / 1000;
        data.tokens = Math.min(this.capacity, data.tokens + timePassed * this.refillRate);
        data.lastRefill = now;

        // 3. Consume
        if (data.tokens >= 1) {
            data.tokens -= 1;
            await redis.set(`rate:${userId}`, JSON.stringify(data));
            return true;
        }
        return false;
    }
}
```

---

## 💡 Interview Prep: The Layman Summary
**Question: Why is 'Token Bucket' better than just a counter?**
**Answer:** "A simple counter resets every minute. A Token Bucket is smarter—it allows 'Bursts'. If you haven't used your API for an hour, your bucket is full, and you can send 50 requests instantly! It’s like saving up your pocket money to buy a big toy at once."

---

**Next Step:** [Design Parking Lot](./7-parking-lot.md)
