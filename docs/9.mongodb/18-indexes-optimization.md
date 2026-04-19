---
id: indexes-optimization-18
title: Indexes & Optimization
---

# Indexes & Optimization

> Indexes are the most powerful tool for query performance. They allow MongoDB to locate documents without scanning the entire collection.

## 1. Primary Index Types

    a. Single vs Compound
        - **Single:** On a single field `{ email: 1 }`.
        - **Compound:** On multiple fields `{ last_name: 1, first_name: 1 }`. The order of fields is critical.

    b. Multikey Index
        - Created automatically when indexing an **Array**.
        ```javascript
        db.users.createIndex({ tags: 1 })
        ```

    c. Text Index
        - Supports keyword searching in strings.
        ```javascript
        db.products.createIndex({ description: "text" })
        ```

## 2. Advanced Indexing Features

    a. TTL (Time To Live)
        - Automatically deletes documents after a certain time.
        ```javascript
        db.sessions.createIndex({ "createdAt": 1 }, { expireAfterSeconds: 3600 })
        ```

    b. Partial & Sparse
        - **Partial:** Indexes only documents matching a filter (saves space).
        - **Sparse:** Indexes only documents where the field exists.

## 3. The ESR Rule (For Compound Indexes)
To get the best performance from a compound index, follow the **ESR** rule:
1.  **E**quality: Exact matches first (`status: "A"`).
2.  **S**ort: Fields used for sorting come next (`date: -1`).
3.  **R**ange: Range filters come last (`price: { $gt: 100 }`).

---

## Interview Prep
**Q1: What is a "Covered Query" in MongoDB?**
**Answer:** A covered query is a query where all the requested fields (the query filters and the projection) are part of the same index. MongoDB can return the results directly from the index without even looking at the actual documents, which is extremely fast.

**Q2: How do you identify a slow query in MongoDB?**
**Answer:** You can use `.explain("executionStats")` to see if a query is performing a `COLLSCAN` (Collection Scan) instead of an `IXSCAN` (Index Scan). You can also use the **Database Profiler** to log queries that take longer than a certain threshold (e.g., 100ms).
---

**[← Previous Step](./17-cursor-mastery.md)** | **[Next Step: (Continues)](./19-geospatial-mastery.md) →**
