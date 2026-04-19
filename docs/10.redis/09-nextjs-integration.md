---
slug: nextjs-integration
title: "Redis & Next.js: Scaling with Cache"
---

# 🏎️ Redis in Next.js

> **Teacher's Secret:** Next.js is fast by default, but if you have a database with 1 million products and every user clicks "Search," your main database will catch fire. **Redis** acts as a "Buffer" or "Shield" that protects your database and makes pages load instantly.

## 1. The Strategy: Cache-Aside
Instead of asking MySQL for the same product 1,000 times, we follow this logic:
1.  **Check Redis:** "Do you have the data for Product ID 123?"
2.  **Hit:** If yes, return it immediately. (Fast!)
3.  **Miss:** If no, fetch it from the main Database, store it in Redis for next time, and then return it.

---

## 2. Implementation in a Server Action
Next.js Server components and actions are perfect for Redis.

```javascript
// app/actions/getProduct.js
import { redis } from "@/lib/redis"; // Your ioredis config

export async function getProduct(id) {
  const cacheKey = `product:${id}`;

  // 1. Try to get from Redis
  const cachedProduct = await redis.get(cacheKey);
  if (cachedProduct) {
    console.log("Serving from Cache! ⚡");
    return JSON.parse(cachedProduct);
  }

  // 2. Not in cache? Fetch from DB (Slow)
  const product = await db.product.findUnique({ where: { id } });

  // 3. Save to Redis for 1 hour (3600 seconds)
  await redis.set(cacheKey, JSON.stringify(product), "EX", 3600);

  return product;
}
```

---

## 3. Why Redis over Next.js internal cache?
- **Shared Cache:** If you have 10 servers running your Next.js app, they all talk to the **same** Redis. 
- **Persistence:** Even if you redeploy your site, the cache stays alive.

---

## 💡 Interview Prep: The Layman Summary
| Topic | Layman Way (The Analogy) | Technical Way (The Dev) |
| :--- | :--- | :--- |
| **Cache Miss** | Like going to a restaurant and they have to cook the meal from scratch. | When the requested data is not found in the cache and must be fetched from the source. |
| **Cache Hit** | Like going to a fast-food place and they have the burger ready in the warmer. | When the requested data is found in the cache and returned instantly. |

---

**Next Step:** [Sorted Sets: Building Leaderboards](./10-sorted-sets.md)
