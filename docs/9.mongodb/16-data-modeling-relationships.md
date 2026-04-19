---
id: data-modeling-relationships-16
title: Data Modeling & Relationships
---

# Data Modeling & Relationships

> Unlike relational databases, MongoDB allows you to store related data together (Embedding) or separately (Referencing). The choice depends on your data access patterns.

## 1. Relationship Types

    a. One-to-One (1:1)
        - Example: A User and their Profile.
        - **Strategy:** Usually **Embedding** is best for performance.
    b. One-to-Many (1:N)
        - Example: A Blog Post and its many Comments.
        - **Strategy:** **Referencing** is best if the "Many" side can grow indefinitely (thousands of comments).
    c. Many-to-Many (N:N)
        - Example: Students and Courses.
        - **Strategy:** **Referencing** with arrays of IDs in both collections.

## 2. Modeling Strategies

    a. Embedding (Denormalization)
        - Storing related data within a single document.
        - **Pros:** Fast reads (one query); atomic updates.
        - **Cons:** 16MB document size limit; data duplication.

    b. Referencing (Normalization)
        - Storing data in separate collections and joining via `_id`.
        - **Pros:** Better for large datasets; avoids duplication.
        - **Cons:** Requires `$lookup` (Join) which is slower than a direct read.

## Summary Table
| Pattern | Real-World Example | Preferred Method |
| :--- | :--- | :--- |
| **User Profile** | Full Name, Bio. | Embedding. |
| **E-commerce** | Order and 50 Items. | Embedding (within reason). |
| **Social Media** | User and 1 Million Followers. | Referencing. |

---

## Interview Prep
**Q1: What is the "16MB Limit" and how does it affect data modeling?**
**Answer:** A single BSON document cannot exceed 16MB. This means you should **not** embed data that can grow infinitely (like every single log entry for a user) inside one document.

**Q2: When should you choose Referencing over Embedding?**
**Answer:** Choose referencing when: (1) the related data is large and could hit the 16MB limit, (2) the data is frequently updated in multiple places, or (3) you need to access the related data independently.
---

**[← Previous Step](./15-write-concerns-atomicity.md)** | **[Next Step: (Continues)](./17-cursor-mastery.md) →**
